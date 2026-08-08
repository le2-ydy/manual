---
title: 会员卡包管理
description: 配置卡包模板，查询会员卡包并调整授权范围内的剩余次数。
manual:
  kind: task
  roles: [headquarters]
  permissions: [member-center.read, member-center.manage-templates, member-center.manage-benefits]
  entries: [customer-operations.card-packages.card-templates, customer-operations.card-packages.member-cards]
  duration: 7
  result: 卡包模板规则和会员剩余次数准确，发放与调整均有业务依据。
  risk: critical
---

# 会员卡包管理

<TaskMeta />

## 配置卡包模板

1. 进入“客户经营 > 卡包管理 > 卡包模板”。
2. 设置名称、包含项目或权益、初始次数、有效期和适用范围。
3. 确认是否允许叠加、转赠或其他限制，以页面实际字段为准。
4. 保存后检查模板状态和顾客侧展示结果。

<ManualFigure src="/screenshots/customer/card-packages.jpg" alt="卡包模板与会员卡包管理页面" caption="卡包模板决定初始规则，会员卡包记录具体会员的剩余次数和有效期。" />

## 查询、发放与调整次数

1. 进入“会员卡包”，优先按完整手机号查找会员。
2. 核对模板、剩余次数、有效期、状态和最近使用流水。
3. 发放或调整前记录订单号、工单号和调整依据。
4. 填写准确数量和原因，提交后重新核对余额及流水。

| 操作 | 权限 |
| --- | --- |
| 查看模板和会员卡包 | `member-center.read` |
| 新建、修改或停用模板 | `member-center.manage-templates` |
| 发放或调整会员卡包 | `member-center.manage-benefits` |

## 异常处理

次数不一致时先检查核销、退款和历史人工调整。禁止先增加再扣减进行试错，两次操作都会成为真实资产流水。

下一步：[会员权益与资产](/customer-operations/member-assets) · [预约履约与收款](/store-operations/fulfillment)
