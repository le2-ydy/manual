---
title: 商品目录配置
description: 新建和维护商品、SKU、价格、展示资料与售卖状态。
manual:
  kind: task
  roles: [headquarters]
  permissions: [products.read, products.write]
  entries: [catalog.products.product-catalog]
  duration: 5
  result: 商品及 SKU 资料准确保存，并按预期展示为可售或停用状态。
  risk: caution
---

# 商品目录配置

<TaskMeta />

## 新建或编辑商品

1. 进入“商品与服务 > 商品管理 > 商品库”。
2. 查找或新建商品，填写名称、规格、售价和展示资料。
3. 核对售卖状态与适用门店。
4. 保存后检查列表展示和实际可售状态。

<ManualFigure src="/screenshots/catalog/products.jpg" alt="商品库与商品概览页面" caption="商品库用于维护商品、SKU、价格和售卖状态，库存由独立业务记录管理。" />

## 保存前检查

- 至少存在一个有效 SKU，规格名称和售价完整；
- 展示图、简介和详情不包含内部说明或测试文字；
- 售卖状态和适用门店符合当前经营安排；
- 修改已有 SKU 前确认历史订单仍会保留原商品快照。

## 上下架商品

商品上下架只影响新的销售入口，不会删除历史订单。下架前先检查未完成订单、售后和仍被占用的库存。

## 不能继续时

| 现象 | 检查内容 |
| --- | --- |
| 看不到新建按钮 | 是否具有 `products.write` |
| SKU 无法保存 | 规格名称、编码、价格和状态是否完整 |
| 商品已上架但不能购买 | 检查 SKU 状态、门店范围和实际库存 |
| 修改后订单内容未变化 | 历史订单保留创建时快照，属于正常结果 |

下一步：[处理库存](/catalog/inventory) · [商品订单履约](/catalog/product-orders) · [商品售后](/catalog/after-sales)
