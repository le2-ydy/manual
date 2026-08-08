---
title: 礼品卡管理
description: 区分项目礼卡、电子礼卡和实体礼卡，处理模板、卡片与订单。
manual:
  kind: overview
  roles: [headquarters]
  entries: [customer-operations.gift-cards.gift-card-overview]
---

# 礼品卡管理

## 先确认礼卡类型

| 类型 | 主要用途 | 常见对象 |
| --- | --- | --- |
| 项目礼卡 | 赠送指定服务项目或次数 | 项目、权益、领取记录 |
| 电子礼卡 | 在线购买、分享和领取 | 模板、订单、电子卡片 |
| 实体礼卡 | 实体卡制作、入库、销售和物流 | 批次、卡片、订单、物流 |

<ManualFigure src="/screenshots/customer/gift-cards.jpg" alt="礼品卡管理概览页面" caption="先按礼卡类型进入，再区分模板、订单、卡片和物流记录。" />

## 按类型进入

- [项目礼卡](/customer-operations/gift-cards/service-item)：模板、订单、项目卡和分享领取。
- [电子礼卡](/customer-operations/gift-cards/electronic)：面额模板、订单、电子卡和分享领取。
- [实体礼卡](/customer-operations/gift-cards/physical)：模板、制卡批次、卡片、订单和物流。

::: danger 卡密与敏感信息
只有具备 `physical-gift-cards.sensitive` 权限的人员才能查看或执行敏感卡片操作。不要在聊天、截图或普通备注中传播完整卡密。
:::

## 先查订单再查资产

收到顾客问题时，先确认礼卡类型和订单号，再查看具体卡片或分享记录。订单负责购买与支付，卡片负责余额、次数、领取和使用状态，两者不能互相替代。
