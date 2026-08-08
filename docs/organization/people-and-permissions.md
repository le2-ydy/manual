---
title: 门店、人员与权限
description: 维护门店、员工、技师和角色，控制账号可见范围与可执行动作。
manual:
  kind: overview
  roles: [headquarters]
  entries: [organization-settings.organization.stores, organization-settings.organization.employees, organization-settings.organization.technicians, organization-settings.permissions-audit.roles, organization-settings.permissions-audit.audit-events]
---

# 门店、人员与权限

## 关系顺序

<StateFlow label="组织账号与权限配置顺序" :stages="['门店范围', '员工账号', '技师资料', '角色权限', '登录验证']" />

员工账号负责登录和权限，技师资料负责可服务项目、排班和预约。两者可能关联，但不能互相替代。

## 按任务进入

- [维护门店](/organization/stores)：营业资料、营业时间、状态和图片。
- [管理员工与技师](/organization/people)：账号、门店范围、角色、服务能力和状态。
- [角色权限与操作日志](/organization/roles-and-audit)：最小权限配置、验证与审计追溯。

<ManualFigure src="/screenshots/organization/roles.jpg" alt="角色权限配置页面" caption="角色应按岗位职责配置最小权限，并用代表性账号验证实际结果。" />

::: danger `manage` 不是普通编辑
`manage` 通常包含状态切换、审批、代操作或其他高影响动作。只需要维护基本资料时优先授予 `write`，不要因为“省事”直接授予全部权限。
:::

## 停用与离职顺序

- 先确认账号是否仍有未完成审批、排班或预约；
- 停用员工登录后，再处理技师状态和未来排班；
- 不删除或覆盖历史业务记录中的人员信息；
- 必要时重置密码或解除锁定，并在审计日志确认操作人。

## 统一验收清单

- 账号只能看到职责内的菜单；
- 门店切换器只显示授权门店；
- 查看权限不包含写入按钮；
- 敏感卡片、退款、导出和代操作只对指定角色开放；
- 审计日志能看到角色和账号变更。

完整权限见[权限矩阵](/reference/permissions)。
