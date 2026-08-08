import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const manualRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const adminRoot = resolve(process.env.ADMIN_APP_ROOT ?? resolve(manualRoot, '../../tenants/demo0/web-laravel'));
const navigationPath = resolve(adminRoot, 'resources/js/lib/admin-navigation.js');
const outputPath = resolve(manualRoot, 'docs/.vitepress/data/admin-contract.json');
const checking = process.argv.includes('--check');

if (!existsSync(navigationPath)) {
    if (checking) {
        console.log(`后台源码不存在，使用已提交契约：${outputPath}`);
        process.exit(0);
    }

    throw new Error(`找不到后台导航定义：${navigationPath}`);
}

const { adminNavigationDefinition } = await import(`${pathToFileURL(navigationPath).href}?contract`);

function unique(values) {
    return [...new Set(values.filter(Boolean))].sort();
}

function flattenEntries(definition) {
    const entries = [];

    for (const group of definition) {
        for (const item of group.items ?? []) {
            for (const child of item.children ?? []) {
                const permissions = unique([...(child.permissions ?? []), child.readPermission]);
                const baseKey = `${group.key}.${item.key}.${child.key}`;
                entries.push({
                    key: baseKey,
                    path: [group.label, item.label, child.label],
                    permissions,
                });

                for (const view of child.views ?? []) {
                    entries.push({
                        key: `${baseKey}.${view.key}`,
                        path: [group.label, item.label, child.label, view.label],
                        permissions,
                    });
                }
            }
        }
    }

    return entries;
}

const permissionCode = String.raw`
require 'vendor/autoload.php';
$app = require 'bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
echo json_encode(App\Support\OrganizationPermissions::names(), JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
`;
const permissionOutput = execFileSync('php', ['-r', permissionCode], {
    cwd: adminRoot,
    encoding: 'utf8',
    env: { ...process.env, XDEBUG_MODE: 'off' },
}).trim();

const contract = {
    version: 1,
    entries: flattenEntries(adminNavigationDefinition),
    permissions: JSON.parse(permissionOutput).sort(),
};
const serialized = `${JSON.stringify(contract, null, 2)}\n`;

if (checking) {
    if (!existsSync(outputPath) || readFileSync(outputPath, 'utf8') !== serialized) {
        console.error('后台导航或权限已变化，请运行 npm run sync:admin-contract 并提交契约更新。');
        process.exit(1);
    }

    console.log('后台导航与权限契约已同步。');
    process.exit(0);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, serialized);
console.log(`已更新后台契约：${outputPath}`);
