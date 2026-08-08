---
title: 排班与人员审批
description: 编辑并发布周排班，处理请假和调班申请。
manual:
  kind: task
  roles: [headquarters, store]
  permissions: [schedules.read, schedules.write, schedules.manage]
  entries: [daily-operations.scheduling.schedule-plan, daily-operations.scheduling.schedule-plan.week-schedule, daily-operations.scheduling.schedule-plan.shifts, daily-operations.scheduling.staff-approvals, daily-operations.scheduling.staff-approvals.leave, daily-operations.scheduling.staff-approvals.shift-swaps]
  duration: 8
  result: 本周排班正式发布，审批结果同步影响可预约时间。
  risk: caution
---

# 排班与人员审批

<TaskMeta />

## 发布周排班

1. 进入“日常运营 > 排班管理 > 排班计划 > 周排班”，选择门店和目标周。
2. 需要沿用计划时选择“复制上周”；否则直接勾选技师与日期单元格。
3. 选择班次后执行“批量设班”。休息日选择单元格后执行“设为休息”。
4. 检查每位技师每天的班次、跨天时间和休息日。
5. 确认页面的未保存变更数量，再选择“发布本周”。

<ManualFigure src="/screenshots/scheduling/week.jpg" alt="周排班批量编辑页面" caption="单元格选择和班次调整只是草稿，必须选择“发布本周”才会正式生效。" />

::: danger 离开页面前先发布
复制、批量设班和设为休息只修改当前草稿。未发布就切换周次或离开页面，变更不会写入正式排班。
:::

## 新增或调整班次

班次设置用于定义可重复使用的上班时间。调整已有班次前，先确认是否会影响多个门店或未来周排班。只为一次临时变化时，优先在周排班处理。

## 处理请假

1. 进入“人员审批 > 请假审批”，筛选待处理申请。
2. 核对申请人、日期、时段、原因和受影响排班。
3. 通过前确认是否需要补位；拒绝时填写可理解的说明。
4. 审批后返回周排班检查可预约时间。

## 处理调班

1. 进入“人员审批 > 调班审批”，核对双方员工和原、新班次。
2. 检查两人的门店范围、技能和已有预约。
3. 通过或拒绝；拒绝调班必须填写原因。
4. 审批完成后检查目标日期的排班结果。

## 发布前检查

- 目标门店和周次正确；
- 每位在岗技师都有明确班次或休息标记；
- 已通过请假、调班已反映在计划中；
- 有预约的技师没有被误设为休息；
- 页面不再显示未保存变更。

相关任务：[资源与预约占用](/store-operations/capacity)
