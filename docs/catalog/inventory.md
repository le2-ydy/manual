---
title: 商品库存管理
description: 查询库存流水并按真实业务凭据执行入库、扣减或盘点调整。
manual:
  kind: task
  roles: [headquarters]
  permissions: [products.read, products.manage]
  entries: [catalog.products.inventory]
  duration: 6
  result: SKU 库存变化与业务凭据一致，变动前后数量和原因可追溯。
  risk: critical
---

# 商品库存管理

<TaskMeta />

## 调整前确认

- 确认目标商品、SKU 和所属库存范围；
- 准备采购、盘点、报损或其他真实业务凭据；
- 检查是否存在待支付订单、在途履约或售后占用。

## 查询库存流水

1. 进入“商品与服务 > 商品管理 > 库存”。
2. 按商品、SKU、订单、售后、流水类型或日期查询。
3. 核对每笔变动的变动前、变动数量、变动后和关联业务。
4. 发现差异时先沿关联订单或售后追溯。

<ManualFigure src="/screenshots/catalog/inventory.jpg" alt="商品库存流水页面" caption="库存流水记录 SKU 的每次增减、变动前后数量和关联业务。" />

## 手动调整库存

1. 选择“调整库存”，搜索并确认准确 SKU。
2. 填写增加或扣减数量，避免把目标余额误填为变动数量。
3. 填写凭据编号和可复核原因。
4. 提交后回到流水，确认变动前后数量符合预期。

::: danger 不用反向调整试错
错误调整会形成真实流水。发现填错时保留原记录，按库存纠错流程新增有明确原因的更正记录。
:::

## 不能继续时

库存不足时先检查未完成订单和售后，不要临时增加库存绕过履约校验。

下一步：[商品目录配置](/catalog/products) · [商品订单履约](/catalog/product-orders)
