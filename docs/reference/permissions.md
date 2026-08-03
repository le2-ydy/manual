---
title: 权限矩阵
description: 后台权限代码、业务范围和典型操作的完整速查。
manual:
  kind: reference
  roles: [headquarters]
---

# 权限矩阵

权限通常按 `read`、`write`、`manage` 逐级增加。另有 `export`、`impersonate` 和 `sensitive` 等专项权限。

| 模块 | 查看 | 编辑 | 管理或专项 |
| --- | --- | --- | --- |
| 门店 | `stores.read` | `stores.write` | — |
| 员工 | `employees.read` | `employees.write` | `employees.manage` |
| 技师 | `technicians.read` | `technicians.write` | `technicians.manage`、`technicians.impersonate` |
| 服务 | `services.read` | `services.write` | `services.manage` |
| 排班 | `schedules.read` | `schedules.write` | `schedules.manage` |
| 预约 | `bookings.read` | `bookings.write` | `bookings.manage` |
| 支付 | `payments.read` | — | `payments.manage`、`payments.export` |
| 退款 | — | `refunds.write` | `refunds.manage` |
| 钱包 | `wallets.read` | — | `wallets.manage` |
| 会员 | `member-center.read` | `member-center.manage-profile` | `member-center.manage-benefits`、`member-center.manage-templates` |
| 次卡 | `service-item-gift-cards.read` | `service-item-gift-cards.write` | `service-item-gift-cards.manage` |
| 电子礼卡 | `electronic-gift-cards.read` | `electronic-gift-cards.write` | `electronic-gift-cards.manage` |
| 实体礼卡 | `physical-gift-cards.read` | `physical-gift-cards.write` | `physical-gift-cards.manage`、`physical-gift-cards.sensitive` |
| 商品 | `products.read` | `products.write` | `products.manage` |
| 商品订单 | `product-orders.read` | `product-orders.write` | `product-orders.manage` |
| 商品售后 | — | `product-after-sales.write` | `product-after-sales.manage` |
| 角色 | `roles.read` | `roles.write` | — |
| 审计 | `logs.read` | — | `logs.export` |

## 分配原则

1. 先确定岗位必须完成的任务，再授予对应权限。
2. `read` 只负责查看；需要修改资料时再增加 `write`。
3. 审批、状态切换、代操作等使用 `manage`，只给明确负责人。
4. 导出、代技师操作和查看实体卡密单独授权。
5. 权限之外还受门店范围限制，两者必须同时正确。

::: warning 菜单可见不等于可以操作
账号可能能进入列表，但因为缺少写入、管理权限或门店范围而看不到按钮。排障时同时检查角色权限和数据范围。
:::
