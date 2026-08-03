---
title: 礼品卡管理
description: 区分项目礼卡、电子礼卡和实体礼卡，处理模板、卡片与订单。
manual:
  kind: task
  roles: [headquarters]
  permissions: [service-item-gift-cards.read, electronic-gift-cards.read, physical-gift-cards.read]
  duration: 6
  result: 在正确的礼卡类型和业务层级完成查询或管理操作。
  risk: critical
---

# 礼品卡管理

<TaskMeta />

## 先确认礼卡类型

| 类型 | 主要用途 | 常见对象 |
| --- | --- | --- |
| 项目礼卡 | 赠送指定服务项目或次数 | 项目、权益、领取记录 |
| 电子礼卡 | 在线购买、分享和领取 | 模板、订单、电子卡片 |
| 实体礼卡 | 实体卡制作、入库、销售和物流 | 批次、卡片、订单、物流 |

<ManualFigure src="/screenshots/customer/gift-cards.jpg" alt="礼品卡管理概览页面" caption="先按礼卡类型进入，再区分模板、订单、卡片和物流记录。" />

## 查询一张礼卡

1. 向顾客确认礼卡类型、卡号或订单号。
2. 进入对应类型的管理入口。
3. 先查订单，再打开卡片或领取记录。
4. 核对购买人、领取人、状态、余额或次数、有效期。
5. 需要处理时记录关联客服工单和原因。

## 电子礼卡

- 模板控制面额、有效期、售卖状态和展示信息；
- 订单记录购买和支付；
- 卡片记录实际可分享、领取或使用的资产；
- 作废与撤销分享是不同动作，必须按当前状态选择。

## 实体礼卡

实体礼卡还包含制卡批次、库存和物流。先确认卡片是否已经售出、绑定或核销，再处理停用、补发或物流异常。

::: danger 卡密与敏感信息
只有具备 `physical-gift-cards.sensitive` 权限的人员才能查看或执行敏感卡片操作。不要在聊天、截图或普通备注中传播完整卡密。
:::

## 需要的管理权限

| 操作 | 典型权限 |
| --- | --- |
| 修改项目礼卡 | `service-item-gift-cards.write` |
| 上下架或管理项目礼卡 | `service-item-gift-cards.manage` |
| 修改电子礼卡 | `electronic-gift-cards.write` |
| 作废、分享等管理动作 | `electronic-gift-cards.manage` |
| 修改实体礼卡 | `physical-gift-cards.write` |
| 批次、状态等管理动作 | `physical-gift-cards.manage` |

完整权限见[权限矩阵](/reference/permissions)。
