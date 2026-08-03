---
title: 商品、库存与履约
description: 维护商品目录和库存，并推进商品订单及售后流程。
manual:
  kind: task
  roles: [headquarters]
  permissions: [products.read, products.write, products.manage, product-orders.read]
  duration: 7
  result: 商品资料、库存和订单履约状态保持一致，异常售后可追溯。
  risk: caution
---

# 商品、库存与履约

<TaskMeta />

## 商品目录

1. 进入“商品与服务 > 商品管理 > 商品目录”。
2. 查找或新建商品，填写名称、规格、售价和展示资料。
3. 核对售卖状态与适用门店。
4. 保存后检查列表展示和实际可售状态。

<ManualFigure src="/screenshots/catalog/products.jpg" alt="商品目录与库存概览页面" caption="商品可售状态与实际库存要同时核对，只有一个条件满足时仍可能无法下单。" />

## 库存处理

- 入库、出库和调整都必须对应真实业务凭据；
- 门店库存应在正确门店下操作；
- 盘点差异要填写原因，不能通过重复入库抵消；
- 库存为零或被占用时，先检查未完成订单和售后记录。

## 推进商品订单

<StateFlow :stages="['待支付', '已支付', '待出库', '已发货', '已签收']" />

1. 进入“商品订单”，按订单号或顾客信息查找。
2. 同时核对支付状态、履约状态、收货方式和商品明细。
3. 线下确认收款时记录实际支付渠道。
4. 出库前复核数量和批次；配送订单填写物流信息后发货。
5. 根据真实交付结果更新签收状态。

<ManualFigure src="/screenshots/catalog/product-order.jpg" alt="商品订单详情与履约操作页面" caption="订单详情中应分别核对支付、库存和履约状态。" />

## 处理售后

1. 从原订单进入售后，核对商品、数量和申请原因。
2. 确认是退款、退货还是换货，避免用备注代替状态流转。
3. 收到退货后检查商品状态，再决定是否回补可售库存。
4. 涉及退款时在资金模块跟进渠道结果。

::: danger 不要提前回补库存
顾客发起退货不代表门店已经收到完好商品。实物验收完成后再按售后结果处理库存。
:::

## 相关权限

订单处理需要 `product-orders.write` 或 `product-orders.manage`；售后处理需要 `product-after-sales.write` 或 `product-after-sales.manage`。权限不足时不要让他人代用账号。
