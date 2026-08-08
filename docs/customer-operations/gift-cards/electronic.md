---
title: 电子礼卡管理
description: 配置电子礼卡模板，处理订单、电子卡、分享领取和异常退款。
manual:
  kind: task
  roles: [headquarters]
  permissions: [electronic-gift-cards.read, electronic-gift-cards.write, electronic-gift-cards.manage]
  entries: [customer-operations.gift-cards.electronic-gift-card]
  duration: 8
  result: 电子礼卡订单、卡片余额、领取关系和退款状态一致。
  risk: critical
---

# 电子礼卡管理

<TaskMeta />

## 配置模板

1. 进入“客户经营 > 礼品卡 > 电子礼卡”。
2. 设置面额、售价、有效期、展示信息和售卖状态。
3. 核对购买、分享、领取和使用规则。
4. 保存后检查模板状态，并使用演示账号验证展示。

<ManualFigure src="/screenshots/customer/gift-card-electronic.jpg" alt="电子礼卡模板与电子卡页面" caption="电子礼卡的模板、购买订单、实际卡片和分享领取记录需要分别核对。" />

## 查询订单、卡片与分享

1. 按订单号确认购买人、支付状态、金额和退款记录。
2. 打开电子卡，核对持有人、余额、有效期和状态。
3. 分享未领取时查看分享记录；已领取后核对领取会员。
4. 撤销分享、作废卡片或处理退款前，确认当前状态允许该动作。

| 操作 | 权限 |
| --- | --- |
| 查询模板、订单和卡片 | `electronic-gift-cards.read` |
| 新建或修改模板、创建订单 | `electronic-gift-cards.write` |
| 分享异常、作废和退款状态处理 | `electronic-gift-cards.manage` |

## 异常处理

页面超时或渠道处理中时，先按原订单号查询。重复创建订单或重复推进退款都可能产生真实资金变化。

下一步：[项目礼卡](/customer-operations/gift-cards/service-item) · [实体礼卡](/customer-operations/gift-cards/physical)
