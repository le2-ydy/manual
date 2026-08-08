import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import test from 'node:test';

import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';

const root = new URL('..', import.meta.url).pathname;
const docsRoot = join(root, 'docs');
const markdown = new MarkdownIt({ html: true });
const adminContract = JSON.parse(
    readFileSync(join(docsRoot, '.vitepress', 'data', 'admin-contract.json'), 'utf8'),
);

const allowedKinds = new Set(['overview', 'task', 'reference']);
const allowedRoles = new Set(['headquarters', 'store']);
const allowedRisks = new Set(['normal', 'caution', 'critical']);
const allowedPermissions = new Set(adminContract.permissions);
const allowedEntries = new Set(adminContract.entries.map((entry) => entry.key));
const entriesByKey = new Map(adminContract.entries.map((entry) => [entry.key, entry]));

// 递归读取正文，避免把主题组件和构建产物当作文档页面。
function collectMarkdownFiles(directory) {
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
        if (entry.name.startsWith('.')) {
            return [];
        }

        const path = join(directory, entry.name);
        return entry.isDirectory() ? collectMarkdownFiles(path) : extname(path) === '.md' ? [path] : [];
    });
}

const files = collectMarkdownFiles(docsRoot);

// 遍历 Markdown token，提取正文中的内部链接。
function collectTokenLinks(tokens) {
    const links = [];

    for (const token of tokens) {
        if (token.type === 'link_open') {
            const href = token.attrGet('href');
            if (href) links.push(href);
        }
        if (token.children) links.push(...collectTokenLinks(token.children));
    }

    return links;
}

// 将 VitePress 路由映射回 Markdown 源文件。
function routeExists(href) {
    const route = href.split('#')[0].split('?')[0];
    if (!route.startsWith('/')) return true;
    if (route === '/') return existsSync(join(docsRoot, 'index.md'));

    const normalized = route.replace(/^\/+|\/+$/g, '');
    return existsSync(join(docsRoot, `${normalized}.md`)) || existsSync(join(docsRoot, normalized, 'index.md'));
}

// 与 VitePress 2 的默认 slugify 保持一致，确保中文标题和混合字符锚点可验证。
function slugifyHeading(value) {
    return value
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[\u0000-\u001f]/g, '')
        .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
        .replace(/-{2,}/g, '-')
        .replace(/^-+|-+$/g, '')
        .replace(/^(\d)/, '_$1')
        .toLowerCase();
}

function headingIds(file) {
    const { content } = matter(readFileSync(file, 'utf8'));
    const tokens = markdown.parse(content, {});
    const ids = new Set();
    const occurrences = new Map();

    for (let index = 0; index < tokens.length; index += 1) {
        if (tokens[index].type !== 'heading_open') continue;
        const text = tokens[index + 1]?.content ?? '';
        const base = slugifyHeading(text);
        const count = occurrences.get(base) ?? 0;
        ids.add(count === 0 ? base : `${base}-${count}`);
        occurrences.set(base, count + 1);
    }

    return ids;
}

function routeFile(href, sourceFile) {
    const route = href.split('#')[0].split('?')[0];
    if (route === '') return sourceFile;
    if (!route.startsWith('/')) return join(dirname(sourceFile), route);
    if (route === '/') return join(docsRoot, 'index.md');

    const normalized = route.replace(/^\/+|\/+$/g, '');
    const direct = join(docsRoot, `${normalized}.md`);
    return existsSync(direct) ? direct : join(docsRoot, normalized, 'index.md');
}

// 从 JPEG 的 SOF 段读取尺寸，避免依赖操作系统图像工具。
function readJpegDimensions(buffer) {
    const sofMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
    let offset = 2;

    while (offset < buffer.length) {
        while (offset < buffer.length && buffer[offset] !== 0xff) offset += 1;
        while (offset < buffer.length && buffer[offset] === 0xff) offset += 1;

        const marker = buffer[offset];
        offset += 1;
        if (marker === 0xd9 || marker === undefined) break;
        if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) continue;

        const segmentLength = buffer.readUInt16BE(offset);
        if (sofMarkers.has(marker)) {
            return {
                height: buffer.readUInt16BE(offset + 3),
                width: buffer.readUInt16BE(offset + 5),
            };
        }
        offset += segmentLength;
    }

    throw new Error('无法读取 JPEG 尺寸');
}

test('正文页面具有完整且有效的元数据', () => {
    assert.ok(files.length >= 24, `预计至少 24 个页面，实际 ${files.length} 个`);

    const titles = new Set();
    for (const file of files) {
        const { data } = matter(readFileSync(file, 'utf8'));
        const label = relative(root, file);

        assert.equal(typeof data.title, 'string', `${label} 缺少 title`);
        assert.equal(typeof data.description, 'string', `${label} 缺少 description`);
        assert.ok(data.description.length >= 12, `${label} 的 description 过短`);
        assert.ok(!titles.has(data.title), `${label} 的 title 与其他页面重复`);
        titles.add(data.title);

        assert.ok(data.manual && typeof data.manual === 'object', `${label} 缺少 manual 元数据`);
        assert.ok(allowedKinds.has(data.manual.kind), `${label} 的 manual.kind 无效`);
        assert.ok(Array.isArray(data.manual.roles) && data.manual.roles.length > 0, `${label} 缺少适用岗位`);
        assert.ok(data.manual.roles.every((role) => allowedRoles.has(role)), `${label} 包含未知岗位`);

        if (data.manual.kind === 'task') {
            assert.ok(Array.isArray(data.manual.permissions), `${label} 缺少权限声明`);
            assert.ok(Array.isArray(data.manual.entries) && data.manual.entries.length > 0, `${label} 缺少后台入口声明`);
            assert.ok(Number.isInteger(data.manual.duration) && data.manual.duration > 0, `${label} 缺少预计用时`);
            assert.equal(typeof data.manual.result, 'string', `${label} 缺少完成结果`);
            assert.ok(allowedRisks.has(data.manual.risk), `${label} 的风险级别无效`);

            const declaredPermissions = new Set(data.manual.permissions);
            for (const entryKey of data.manual.entries) {
                for (const permission of entriesByKey.get(entryKey)?.permissions ?? []) {
                    assert.ok(
                        declaredPermissions.has(permission),
                        `${label} 未声明入口 ${entryKey} 涉及的权限 ${permission}`,
                    );
                }
            }
        }

        for (const permission of data.manual.permissions ?? []) {
            assert.ok(allowedPermissions.has(permission), `${label} 包含未知权限 ${permission}`);
        }
        for (const entry of data.manual.entries ?? []) {
            assert.ok(allowedEntries.has(entry), `${label} 包含未知后台入口 ${entry}`);
        }
    }
});

test('内部链接均指向现有页面', () => {
    for (const file of files) {
        const source = readFileSync(file, 'utf8');
        const { content } = matter(source);
        const links = collectTokenLinks(markdown.parse(content, {}));
        const componentLinks = [...content.matchAll(/<ManualLink\b[^>]*\bto="([^"]+)"/g)].map((match) => match[1]);

        for (const href of [...links, ...componentLinks]) {
            assert.ok(routeExists(href), `${relative(root, file)} 包含失效链接 ${href}`);

            const hash = href.includes('#') ? decodeURIComponent(href.split('#')[1].split('?')[0]) : '';
            if (hash) {
                const target = routeFile(href, file);
                assert.ok(
                    headingIds(target).has(hash),
                    `${relative(root, file)} 包含失效锚点 ${href}`,
                );
            }
        }
    }
});

test('后台导航入口均被手册页面覆盖', () => {
    const coveredEntries = new Set();

    for (const file of files) {
        const { data } = matter(readFileSync(file, 'utf8'));
        for (const entry of data.manual?.entries ?? []) coveredEntries.add(entry);
    }

    const missing = adminContract.entries
        .map((entry) => entry.key)
        .filter((entry) => !coveredEntries.has(entry));
    assert.deepEqual(missing, [], `以下后台入口尚无手册覆盖：${missing.join(', ')}`);
});

test('自定义组件调用提供完整的可访问属性', () => {
    for (const file of files) {
        const content = matter(readFileSync(file, 'utf8')).content;
        const stateFlows = [...content.matchAll(/<StateFlow\b([^>]*)\/>/g)];

        for (const [, attributes] of stateFlows) {
            const label = attributes.match(/\blabel="([^"]+)"/)?.[1];
            assert.ok(label && label.length >= 4, `${relative(root, file)} 的 StateFlow 缺少有效 label`);
        }
    }
});

test('截图引用完整且文件格式正确', () => {
    let figureCount = 0;
    const referencedImages = new Set();

    for (const file of files) {
        const content = matter(readFileSync(file, 'utf8')).content;
        const figures = [...content.matchAll(/<ManualFigure\b([^>]*)\/>/g)];
        figureCount += figures.length;

        for (const [, attributes] of figures) {
            const src = attributes.match(/\bsrc="([^"]+)"/)?.[1];
            const alt = attributes.match(/\balt="([^"]+)"/)?.[1];
            const caption = attributes.match(/\bcaption="([^"]+)"/)?.[1];
            const label = relative(root, file);

            assert.ok(src?.startsWith('/screenshots/'), `${label} 的截图路径无效`);
            assert.ok(alt && alt.length >= 6, `${label} 的截图缺少有效 alt`);
            assert.ok(caption && caption.length >= 10, `${label} 的截图缺少有效 caption`);

            const imagePath = join(docsRoot, 'public', src.slice(1));
            referencedImages.add(imagePath);
            assert.ok(existsSync(imagePath), `${label} 引用的截图不存在：${src}`);
            const image = readFileSync(imagePath);
            assert.deepEqual([...image.subarray(0, 3)], [0xff, 0xd8, 0xff], `${src} 不是 JPEG`);

            const dimensions = readJpegDimensions(image);
            assert.ok(
                dimensions.width >= 1200 && dimensions.width <= 1280,
                `${src} 宽度为 ${dimensions.width}px，不符合 1280px 视口截图标准`,
            );
        }
    }

    assert.ok(figureCount >= 32, `预计至少 32 个截图引用，实际 ${figureCount} 个`);

    const screenshotRoot = join(docsRoot, 'public', 'screenshots');
    const screenshotFiles = readdirSync(screenshotRoot, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && extname(entry.name) === '.jpg')
        .map((entry) => join(entry.parentPath, entry.name));
    const unused = screenshotFiles.filter((image) => !referencedImages.has(image));
    assert.deepEqual(unused, [], `存在未被正文引用的截图：${unused.map((image) => relative(root, image)).join(', ')}`);
});

test('正文不包含常见会话信息或生产地址', () => {
    const forbidden = [
        /laravel_session/i,
        /xsrf-token/i,
        /set-cookie:/i,
        /BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/,
        /https?:\/\/(?!localhost|127\.0\.0\.1)[^\s)]+/i,
    ];

    for (const file of files) {
        const source = readFileSync(file, 'utf8');
        for (const pattern of forbidden) {
            assert.ok(!pattern.test(source), `${relative(root, file)} 命中敏感内容规则 ${pattern}`);
        }
    }
});
