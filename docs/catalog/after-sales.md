---
title: 商品售后处理
description: 登记商品售后，完成审核、退货质检、库存返还和资金跟进。
manual:
  kind: task
  roles: [headquarters]
  permissions: [product-orders.read, product-after-sales.write, product-after-sales.manage]
  entries: [catalog.products.after-sales]
  duration: 8
  result: 售后类型、审核结果、实物处理、库存和退款状态保持一致。
  risk: critical
---

# 商品售后处理

<TaskMeta />

## 登记前确认

- 从原订单确认商品、SKU、数量和可售后范围；
- 区分仅退款、退货退款、换货或补发；
- 保存顾客诉求和业务凭据，不用备注替代正式状态。

## 登记与审核

1. 进入“商品与服务 > 商品管理 > 售后处理”。
2. 从原订单创建售后，选择商品、数量、类型和原因。
3. 审核人员核对订单、支付、历史售后和凭据。
4. 选择审核通过或拒绝，并填写可复核说明。

<ManualFigure src="/screenshots/catalog/after-sales.jpg" alt="商品售后审核与处理页面" caption="商品售后按登记、审核、实物验收、库存和退款分别记录结果。" />

## 完成退货处理

1. 退货退款必须在商家实际收货后填写收货时间。
2. 记录质检结果，仅在商品可再次销售时选择返还库存。
3. 完成售后后检查库存流水是否生成正确关联记录。
4. 涉及资金时进入支付与退款页面继续确认渠道结果。

::: danger 不要提前回补库存
顾客发起退货不代表门店已经收到完好商品。实物验收完成后再按售后结果返还库存。
:::

## 不能继续时

| 现象 | 检查内容 |
| --- | --- |
| 无法登记 | 原订单状态、可售后数量和 `product-after-sales.write` |
| 无法审核或完成 | 是否具有 `product-after-sales.manage` |
| 库存未返还 | 是否完成收货质检并明确选择返还库存 |
| 退款仍处理中 | 到资金模块核对退款单和渠道状态 |

下一步：[支付与退款](/finance/refunds) · [商品库存管理](/catalog/inventory)
