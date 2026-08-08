---
title: 员工与技师管理
description: 维护员工账号、门店范围、角色，以及技师服务能力、状态和登录安全。
manual:
  kind: task
  roles: [headquarters]
  permissions: [employees.read, employees.write, employees.manage, technicians.read, technicians.write, technicians.manage, technicians.impersonate]
  entries: [organization-settings.organization.employees, organization-settings.organization.technicians]
  duration: 10
  result: 员工登录权限和技师业务资料准确，门店范围与岗位职责一致。
  risk: critical
---

# 员工与技师管理

<TaskMeta />

## 先区分两类记录

员工账号负责后台登录、角色和门店范围；技师资料负责服务能力、排班和预约。两者可以关联，但不能互相替代。

## 新增或调整员工

1. 进入“组织设置 > 组织管理 > 员工”。
2. 填写姓名、手机号、岗位、角色和状态。
3. 设置允许访问的门店范围，只授予岗位所需范围。
4. 保存后使用代表性账号验证菜单、按钮和门店切换器。

## 维护技师

1. 进入“组织设置 > 组织管理 > 技师”。
2. 核对关联员工、所属门店和可提供的技法或服务能力。
3. 确认状态启用，再发布对应周排班。
4. 在预约创建页验证技师是否出现在正确项目和门店下。

<ManualFigure src="/screenshots/organization/people.jpg" alt="员工与技师管理页面" caption="员工控制登录权限和门店范围，技师资料控制服务能力、排班与预约分配。" />

| 操作 | 权限 |
| --- | --- |
| 维护员工资料、角色和范围 | `employees.write` |
| 重置员工密码 | `employees.manage` |
| 维护技师资料和能力 | `technicians.write` |
| 调整技师状态或密码 | `technicians.manage` |
| 登录技师端排查问题 | `technicians.impersonate` |

::: danger 代登录只用于授权排查
代登录会以目标技师身份进入技师端。操作前必须有明确依据，完成后退出并在操作日志核对记录。
:::

## 离职处理

先停用员工登录，再处理技师状态、未来排班和未完成审批。不要删除或覆盖历史业务记录中的人员信息。

下一步：[角色权限与操作日志](/organization/roles-and-audit) · [排班与人员审批](/store-operations/scheduling)
