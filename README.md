# 门店经营后台使用手册

面向总部管理员和门店运营人员的任务导向使用手册。站点使用 VitePress 2，作为独立 Git 仓库维护。

## 本地运行

要求 Node.js 22.12 或更高版本。

```bash
npm ci
npm run dev
```

开发地址默认是 `http://localhost:5174/`。

## 检查与构建

```bash
npm run check
```

后台导航或权限变化后，在包含业务后台的工作区中同步契约：

```bash
npm run sync:admin-contract
```

默认后台目录为 `../../tenants/demo0/web-laravel`，也可以通过 `ADMIN_APP_ROOT` 指定。独立检出 Manual 仓库时，检查使用已提交的契约快照。

构建产物位于 `docs/.vitepress/dist/`。部署在子路径时通过 `MANUAL_BASE` 指定基础路径：

```bash
MANUAL_BASE=/manual/ npm run build
```

## 容器镜像

生产镜像使用多阶段构建，并由 Nginx 提供静态页面：

```bash
docker build --target production -t zuyu-admin-manual .
docker run --rm -p 8080:80 zuyu-admin-manual
```

根路径部署时保持 `MANUAL_BASE=/`，Manual 镜像不接收完整域名，也不在构建阶段写入域名。镜像由
`.github/workflows/docker-buildx-registry.yml` 构建并推送多架构版本；工作流只负责构建和推送，
域名与运行位置由外部部署系统提供。当前 Manual 固定部署在域名根路径。

## 内容约定

- `docs/`：手册正文，按业务域划分；
- `docs/public/screenshots/`：来自本地演示环境的管理画面截图；
- `manual.kind`：`overview`、`task` 或 `reference`；
- `manual.roles`：`headquarters`、`store`；
- 任务页必须提供权限、预计用时、操作结果和风险级别；
- `manual.entries` 必须引用后台契约中的稳定入口键；
- 截图必须通过 `ManualFigure` 引用，并填写替代文本和图注；
- 截图以 `1280×720` 浏览器视口采集，只保留后台主内容区，不包含左侧菜单，并使用完整页面高度；
- 不在正文或截图中放入真实顾客资料、密码、卡密、会话信息或生产地址。

## 更新截图

1. 使用本地演示数据库登录管理画面。
2. 进入与任务对应的稳定页面，避免提交表单或改变业务状态。
3. 固定浏览器视口为 `1280×720`，采集不含左侧菜单的主内容区 JPEG；长页面按滚动位置分段截取后拼接，覆盖同名文件。
4. 运行 `npm run check`，再检查桌面和移动端页面。

升级 VitePress 2 预发布版本时执行：

```bash
npm install --save-dev --save-exact vitepress@next
npm run check
```
