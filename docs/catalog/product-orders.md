---
title: 商品订单履约
description: 创建或查询商品订单，并按真实支付、发货和收货结果推进履约。
manual:
  kind: task
  roles: [headquarters]
  permissions: [product-orders.read, product-orders.write, product-orders.manage, product-after-sales.write]
  entries: [catalog.products.product-orders]
  duration: 8
  result: 商品订单的支付、库存、包裹和收货状态与实际履约一致。
  risk: critical
---

# 商品订单履约

<TaskMeta />

## 履约前确认

核对订单号、顾客、收件信息、商品明细、支付状态和当前可操作状态。订单资金状态与配送状态分别推进。

<StateFlow label="商品订单履约流程" :stages="['待支付', '已支付', '待发货', '待收货', '已完成']" />

## 查询和确认支付

1. 进入“商品与服务 > 商品管理 > 订单履约”。
2. 按订单号、顾客或状态查询并打开详情。
3. 只有确认渠道已成功收款时才选择“确认支付”。
4. 待支付订单确需关闭时，核对库存恢复结果。

<ManualFigure src="/screenshots/catalog/product-order.jpg" alt="商品订单详情与履约操作页面" caption="商品订单详情分别展示支付、库存、包裹和履约状态。" />

## 发货和确认收货

1. 核对本次发货商品和数量；分批发货时只选择实际包裹内容。
2. 填写物流公司、单号和必要备注后提交。
3. 收到真实签收信息后更新包裹签收状态。
4. 全部商品交付完成后再确认订单收货。

| 操作 | 权限 |
| --- | --- |
| 查询订单 | `product-orders.read` |
| 创建商品订单 | `product-orders.write` |
| 确认支付、关闭、发货和收货 | `product-orders.manage` |
| 登记售后 | `product-after-sales.write` |

## 异常处理

页面超时后先按订单号查询，禁止重复确认支付或重复发货。库存、支付或物流不一致时保留相关流水号并升级处理。

下一步：[商品库存管理](/catalog/inventory) · [商品售后处理](/catalog/after-sales)
