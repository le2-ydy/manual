---
title: 项目礼卡管理
description: 配置项目礼卡模板，处理订单、项目卡、分享领取和异常状态。
manual:
  kind: task
  roles: [headquarters]
  permissions: [service-item-gift-cards.read, service-item-gift-cards.write, service-item-gift-cards.manage]
  entries: [customer-operations.gift-cards.service-item-gift-card]
  duration: 8
  result: 项目礼卡模板、订单、卡片和分享记录保持一致，异常操作可追溯。
  risk: critical
---

# 项目礼卡管理

<TaskMeta />

## 处理前确认

项目礼卡绑定具体服务项目或次数。先区分模板、购买订单、实际项目卡和分享记录，避免在错误层级修改状态。

## 配置模板

1. 进入“客户经营 > 礼品卡 > 项目礼卡”。
2. 设置适用服务、次数、售价、有效期和展示资料。
3. 检查服务项目是否启用，适用门店和使用限制是否一致。
4. 保存后在模板列表核对状态，再验证购买入口。

<ManualFigure src="/screenshots/customer/gift-card-service-item.jpg" alt="项目礼卡模板与订单页面" caption="项目礼卡按模板、订单、实际卡片和分享记录分层管理。" />

## 查询订单与卡片

1. 优先用订单号查询支付和退款状态。
2. 再进入项目卡，核对持有人、剩余次数、有效期和状态。
3. 分享问题需继续核对分享人、领取人、分享状态和时间。
4. 作废、撤销分享或退款前，确认不存在正在使用的权益。

| 操作 | 权限 |
| --- | --- |
| 查询模板、订单和卡片 | `service-item-gift-cards.read` |
| 新建或修改模板、创建订单 | `service-item-gift-cards.write` |
| 作废、分享异常和退款状态处理 | `service-item-gift-cards.manage` |

## 不能继续时

订单已支付但卡片未生成时不要重复建单。保留订单号和支付流水，检查原订单详情并升级处理。

下一步：[电子礼卡](/customer-operations/gift-cards/electronic) · [支付与退款](/finance/refunds)
