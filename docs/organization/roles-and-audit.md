---
title: 角色权限与操作日志
description: 按岗位配置最小权限，并通过操作日志查询关键变更和责任人。
manual:
  kind: task
  roles: [headquarters]
  permissions: [roles.read, roles.write, logs.read]
  entries: [organization-settings.permissions-audit.roles, organization-settings.permissions-audit.audit-events]
  duration: 10
  result: 角色只包含岗位所需权限，关键配置和业务变更能够通过日志追溯。
  risk: critical
---

# 角色权限与操作日志

<TaskMeta />

## 创建或修改角色

1. 进入“组织设置 > 权限与审计 > 角色权限”。
2. 写清角色职责和适用岗位，再选择查看、写入、管理或专项权限。
3. 保存后检查角色成员，确认没有扩大无关业务范围。
4. 使用代表性账号重新登录，验证菜单、按钮和门店数据范围。

<ManualFigure src="/screenshots/organization/roles.jpg" alt="角色权限配置页面" caption="角色应按岗位职责配置最小权限，并使用代表性账号验证实际结果。" />

::: danger `manage` 不是普通编辑
`manage` 通常包含审批、状态切换、密码、库存或其他高影响动作。只需维护基础资料时不要直接授予管理权限。
:::

## 查询操作日志

1. 进入“组织设置 > 权限与审计 > 操作日志”。
2. 使用动作、对象、事件、请求号或操作人关键词查询。
3. 按门店、操作者类型、来源、结果和日期继续缩小范围。
4. 展开变更前、变更后、上下文和数据库变更，核对同一事务。

<ManualFigure src="/screenshots/organization/audit.jpg" alt="操作日志查询与变更详情页面" caption="操作日志可按操作者、门店、来源、结果和日期查询，并展示关键变更前后值。" />

当前后台操作日志页面只提供查询和详情查看；`logs.export` 尚无可执行页面入口，不应把复制页面内容当作正式导出。

## 不能继续时

| 现象 | 检查内容 |
| --- | --- |
| 看不到角色编辑按钮 | 是否具有 `roles.write` |
| 账号权限未变化 | 是否重新登录，以及角色成员和门店范围是否正确 |
| 找不到日志 | 清除筛选，核对发生时间、门店和关键词 |
| 详情字段较多 | 先按事件和事务定位，再展开数据库变更 |

下一步：[权限矩阵](/reference/permissions) · [员工与技师管理](/organization/people)
