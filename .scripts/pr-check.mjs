/**
 * 校验 PR 里改动的主题，生成评论用的报告。由 pr-check.yml 调用。
 *
 * 用法: node .scripts/pr-check.mjs <PR 文件所在目录> <报告输出路径>
 *
 * 当前目录是主分支，PR 目录只当数据读取，不执行里面的任何代码。
 */

import { execFileSync } from 'child_process';
import fs from 'fs/promises';
import path from 'path';
import { isDeepStrictEqual } from 'util';
import { validateThemes, SEMVER_REGEX } from './validate.mjs';

const COMMENT_MARKER = '<!-- theme-check -->';
const MAX_ERRORS_PER_THEME = 10;
const MAX_ERROR_LENGTH = 300;
const MAX_THEMES_IN_REPORT = 10;
const MAX_REPORT_LENGTH = 60000; // GitHub 评论最长 65536 字符

const [prDir, reportPath] = process.argv.slice(2);

function git(...args) {
    return execFileSync('git', args, { encoding: 'utf-8', maxBuffer: 64 * 1024 * 1024 });
}

/** PR 里的文字会以机器人身份发出去，转义掉 Markdown、HTML、@ 和链接 */
function escapeMarkdown(text) {
    const short = text.length > MAX_ERROR_LENGTH ? `${text.slice(0, MAX_ERROR_LENGTH)}…` : text;
    return short
        .replace(/\s+/g, ' ')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/[\\`*_{}[\]()#!|~>]/g, '\\$&')
        .replace(/@(?=\w)/g, '@\u200b')
        .replace(/:\/\//g, ':\u200b//')
        .replace(/www\./gi, 'www\u200b.');
}

/** PR 相对主分支改动到的 themes/ 下第一层名字 */
function getChangedNames(headSha) {
    const files = git('diff', '--name-only', '--no-renames', '-z', `HEAD...${headSha}`, '--', 'themes/');
    return [...new Set(files.split('\0').filter(Boolean).map(f => f.split('/')[1]))].sort();
}

function isNewerVersion(next, prev) {
    const a = next.split('.').map(Number);
    const b = prev.split('.').map(Number);
    const i = a.findIndex((n, index) => n !== b[index]);
    return i !== -1 && a[i] > b[i];
}

/** 更新已有主题时要升版本号；只改 i18n 翻译的不用 */
async function checkVersion(headSha, name) {
    let prev;
    let next;
    try {
        prev = JSON.parse(await fs.readFile(path.join('themes', name, 'config.json'), 'utf-8'));
        next = JSON.parse(await fs.readFile(path.join(prDir, 'themes', name, 'config.json'), 'utf-8'));
    } catch {
        return null; // 新主题没有旧版本；config.json 有问题时校验脚本会报
    }
    if (typeof next?.version !== 'string') return null; // 校验脚本会报
    if (!SEMVER_REGEX.test(prev?.version) || !SEMVER_REGEX.test(next.version) || isNewerVersion(next.version, prev.version)) return null;

    const files = git('diff', '--name-only', '--no-renames', '-z', `HEAD...${headSha}`, '--', `:(literal)themes/${name}`);
    const onlyConfig = files === `themes/${name}/config.json\0`;
    if (onlyConfig && isDeepStrictEqual({ ...prev, i18n: null }, { ...next, i18n: null })) return null;
    return `请将 config.json 中的 version 改为大于 ${prev.version} 的版本号（当前为 ${next.version}）`;
}

function checkSymlinks(headSha, name) {
    const entries = git('ls-tree', '-r', '-z', headSha, '--', `:(literal)themes/${name}`).split('\0');
    return entries
        .filter(e => e.startsWith('120000 '))
        .map(e => `不支持符号链接，请上传原文件: ${e.slice(e.indexOf('\t') + 1)}`);
}

async function check() {
    const headSha = git('-C', prDir, 'rev-parse', 'HEAD').trim();
    const folders = [];
    const results = [];

    for (const name of getChangedNames(headSha)) {
        const stat = await fs.stat(path.join(prDir, 'themes', name)).catch(() => null);
        if (!stat) continue; // 主题被删除
        if (stat.isDirectory()) {
            folders.push(name);
        } else {
            results.push({ name, errors: ['请把文件放在主题文件夹里: themes/主题文件夹名/'] });
        }
    }

    let validated = [];
    try {
        validated = await validateThemes(prDir, folders);
    } catch (e) {
        results.push({ name: 'tags.json', errors: [e.message] });
    }
    for (const result of validated) {
        for (const warning of result.warnings) console.log(escapeMarkdown(`⚠️ ${result.name}: ${warning}`));
        const versionError = await checkVersion(headSha, result.name);
        results.push({
            name: result.name,
            errors: [...checkSymlinks(headSha, result.name), ...result.errors, ...(versionError ? [versionError] : [])],
        });
    }
    return results;
}

function buildReport(results) {
    const failed = results.filter(r => r.errors.length);
    const lines = [COMMENT_MARKER];

    if (!failed.length) {
        lines.push(results.length ? `✅ ${results.length} 个主题全部通过检查。` : '✅ 这个 PR 没有需要检查的主题。');
        return lines.join('\n');
    }

    lines.push('主题检查未通过，请按以下提示修改：');
    for (const { name, errors } of failed.slice(0, MAX_THEMES_IN_REPORT)) {
        lines.push('', `**${escapeMarkdown(name)}**`, '');
        for (const error of errors.slice(0, MAX_ERRORS_PER_THEME)) lines.push(`- ${escapeMarkdown(error)}`);
        if (errors.length > MAX_ERRORS_PER_THEME) lines.push(`- 还有 ${errors.length - MAX_ERRORS_PER_THEME} 处问题未列出`);
    }
    if (failed.length > MAX_THEMES_IN_REPORT) lines.push('', `还有 ${failed.length - MAX_THEMES_IN_REPORT} 个主题未通过检查，未在这里列出。`);
    lines.push('', '改好后提交到这个 PR 即可。重新检查后，结果会更新在这条评论里。');
    return lines.join('\n');
}

const results = await check();
const report = buildReport(results).slice(0, MAX_REPORT_LENGTH);
await fs.writeFile(reportPath, report);
console.log(report);
if (results.some(r => r.errors.length)) process.exitCode = 1;
