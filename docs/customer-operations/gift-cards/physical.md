---
title: 实体礼卡管理
description: 配置实体礼卡模板，管理制卡批次、卡片、订单、物流与敏感卡密。
manual:
  kind: task
  roles: [headquarters]
  permissions: [physical-gift-cards.read, physical-gift-cards.write, physical-gift-cards.manage, physical-gift-cards.sensitive]
  entries: [customer-operations.gift-cards.physical-gift-card]
  duration: 10
  result: 实体礼卡批次、库存、销售订单、卡片状态和物流记录一致。
  risk: critical
---

# 实体礼卡管理

<TaskMeta />

## 制卡与销售前

- 确认模板面额、有效期和售卖状态；
- 明确制卡数量、批次用途和保管责任人；
- 卡密只在授权页面查看，不进入聊天、备注或普通截图。

## 配置模板与制卡批次

1. 进入“客户经营 > 礼品卡 > 实体礼卡”。
2. 维护模板后，进入制卡批次创建页面。
3. 核对模板、数量和批次说明，生成前再次确认。
4. 返回批次或卡片列表，检查生成数量和初始状态。

<ManualFigure src="/screenshots/customer/gift-card-physical.jpg" alt="实体礼卡批次与卡片管理页面" caption="实体礼卡还需管理制卡批次、卡片库存、销售订单和物流状态。" />

## 处理订单与物流

1. 按订单号核对购买人、卡片数量、支付和收货信息。
2. 确认付款后再分配卡片和创建发货记录。
3. 录入物流公司与单号，按真实结果更新签收或异常状态。
4. 退卡或补发前核对原卡是否激活、绑定、核销或已作废。

| 操作 | 权限 |
| --- | --- |
| 查询模板、订单、卡片和物流 | `physical-gift-cards.read` |
| 新建模板和销售订单 | `physical-gift-cards.write` |
| 状态、物流、退款和异常处理 | `physical-gift-cards.manage` |
| 生成或查看敏感卡密 | `physical-gift-cards.sensitive` |

::: danger 卡密安全
截图、导出和工单中不得包含完整卡密。怀疑泄露时立即停止发放并按安全流程处理对应批次。
:::

下一步：[支付与退款](/finance/refunds) · [操作日志](/organization/roles-and-audit#查询操作日志)
