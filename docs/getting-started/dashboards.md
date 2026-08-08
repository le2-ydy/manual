---
title: 经营看板与统一待办
description: 查看总部或门店经营读数，并从统一待办进入需要处理的业务记录。
manual:
  kind: task
  roles: [headquarters, store]
  permissions: [bookings.read, schedules.read, payments.read, wallets.read, products.read, product-orders.read, service-item-gift-cards.read, electronic-gift-cards.read, physical-gift-cards.read]
  entries: [business.business-overview.headquarters, business.business-overview.store, business.business-overview.tasks]
  duration: 4
  result: 在正确统计日期和门店范围内确认经营情况，并定位到需要处理的业务记录。
  risk: normal
---

# 经营看板与统一待办

<TaskMeta />

## 查看前确认

- 总部经营只对具有全局门店范围的账号开放；
- 门店经营必须先确认当前门店和统计日期；
- 看板指标按业务日期汇总，不等同于实时收银余额。

## 查看总部或门店经营

1. 进入“经营 > 经营总览”，选择总部经营或门店经营。
2. 设置统计日期；门店经营还要选择授权门店。
3. 先看收入、预约、履约和客户摘要，再查看经营关注事项。
4. 选择指标提供的业务入口，进入明细列表后再次核对筛选条件。

<ManualFigure src="/screenshots/dashboard/store.jpg" alt="门店经营看板页面" caption="门店经营按业务日期展示单店预约、履约、收入和经营关注摘要。" />

## 处理统一待办

1. 进入“经营 > 经营总览 > 统一待办”。
2. 选择门店范围，查看预约、排班、资金、商品和礼品卡待处理数量。
3. 先处理影响当天接待或资金安全的事项。
4. 打开具体记录后按所属业务流程处理，不直接把数量变化当作完成依据。

<ManualFigure src="/screenshots/dashboard/tasks.jpg" alt="统一待办聚合页面" caption="统一待办按账号权限聚合可处理事项，具体动作仍在对应业务页面完成。" />

## 不能继续时

| 现象 | 检查内容 |
| --- | --- |
| 看不到总部经营 | 账号是否具有全局门店访问范围 |
| 看不到某类待办 | 是否具有该模块的读取权限 |
| 数量与列表不同 | 明细页是否沿用了不同门店、日期或状态筛选 |
| 指标没有立即变化 | 确认统计日期和数据刷新时间，不重复提交业务操作 |

下一步：[导航与查询](/getting-started/navigation) · [门店工作台](/store-operations/)
