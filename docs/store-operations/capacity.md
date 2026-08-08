---
title: 资源与预约占用
description: 登记门店资源不可用、创建人工占用并释放异常占用。
manual:
  kind: task
  roles: [headquarters, store]
  permissions: [schedules.read, schedules.write, schedules.manage]
  entries: [daily-operations.scheduling.resource-capacity, daily-operations.scheduling.resource-capacity.resources, daily-operations.scheduling.resource-capacity.unavailable, daily-operations.scheduling.capacity-holds]
  duration: 4
  result: 可预约容量按真实资源状态更新，人工占用和释放原因可追踪。
  risk: critical
---

# 资源与预约占用

<TaskMeta />

资源包括房间、床位和设备。这里的变更会直接改变顾客可预约的时间段。

## 登记资源不可用

1. 进入“日常运营 > 排班管理 > 资源容量 > 资源不可用”。
2. 选择资源类型和具体资源，核对所属门店。
3. 填写不可用开始、结束时间和原因。
4. 选择“保存并立即生效”。
5. 返回列表确认时间范围和状态。

<ManualFigure src="/screenshots/scheduling/resources.jpg" alt="资源不可用列表页面" caption="资源不可用记录显示资源、时段、原因和当前是否生效。" />

::: warning 与预约冲突
系统检测到正式预约时不会直接覆盖。先与门店确认如何调整已有预约，再重新登记资源不可用。
:::

## 创建人工占用

人工占用适用于培训、内部使用或线下已承诺但尚不能建单的短期场景。

1. 进入“日常运营 > 排班管理 > 预约占用”。
2. 选择门店、对象和准确时间范围。
3. 填写能让下一班员工理解的原因。
4. 保存后，到“今日预约”确认对应时段不再可约。

## 释放占用

释放前确认该占用确实不再需要，并检查是否有人正在为顾客保留此时间。选择“释放”后，时段会**立即重新开放**。

::: danger 释放会马上恢复可预约容量
不要用释放来“试试看”。错误释放后，其他渠道可能立刻售出该时段，重新创建占用也无法保证抢回容量。
:::

## 快速判断

| 情况 | 使用入口 |
| --- | --- |
| 房间维修、设备停用 | 资源不可用 |
| 培训或内部临时占用 | 预约占用 |
| 技师请假 | 请假审批，不用人工占用代替 |
| 顾客正式预约 | 创建预约，不用人工占用代替 |
