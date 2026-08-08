---
title: 资金工作台
description: 支付交易、退款、支付配置和会员钱包的总部管理入口。
manual:
  kind: overview
  roles: [headquarters]
  entries: [finance.payments.payment-overview, finance.wallets.wallet-overview]
---

# 资金工作台

资金管理把业务订单、渠道交易和会员账户分开记录。处理问题时不要只看订单状态，应同时核对支付交易、退款单和资金账本。

## 每日关注

1. 待审核退款：确认订单、可退金额和申请原因。
2. 处理中退款：跟进渠道结果，不重复创建退款。
3. 失败退款：判断是否可重试，保留失败原因。
4. 支付配置：只在商户配置变更时维护，并先检查配置健康。
5. 钱包退款：区分储值本金、赠送余额和其他账户。

<ManualFigure src="/screenshots/finance/payments.jpg" alt="支付与退款概览页面" caption="支付工作台按退款状态聚合待办，并提供交易和配置入口。" />

## 基本边界

- 预约履约状态和订单资金状态相互独立；
- 审核退款不是退款成功，渠道结果需要继续确认；
- 账本用于追溯，不应被直接修改；
- 导出包含当前筛选的数据，操作前再次核对范围。

## 任务入口

- [查询支付与处理退款](/finance/refunds)
- [维护支付配置](/finance/payment-configs)
- [查询和处理会员钱包](/finance/wallets)
