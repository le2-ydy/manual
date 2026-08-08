---
title: 会员权益与资产
description: 查询积分、优惠券和卡包，并在授权范围内执行资产调整。
manual:
  kind: task
  roles: [headquarters]
  permissions: [member-center.read, member-center.manage-benefits]
  entries: [customer-operations.members.benefits, customer-operations.members.points]
  duration: 5
  result: 会员资产余额与有效期更新，并保留可追溯的调整记录。
  risk: critical
---

# 会员权益与资产

<TaskMeta />

## 先从会员详情进入

不要只凭姓名操作。先按手机号定位会员，再进入相应的积分流水、优惠券或会员卡包。

## 查询积分

1. 打开会员详情，记录当前积分余额。
2. 进入积分流水，按发生时间核对增加、扣减和业务来源。
3. 对照订单、活动或客服工单确认差异。
4. 需要调整时填写明确数量和业务原因，提交后再次核对余额。

<ManualFigure src="/screenshots/customer/member-benefits.jpg" alt="会员权益与积分流水页面" caption="权益与积分调整前应核对会员、业务来源、当前余额和历史流水。" />

::: danger 资产调整原则
不要用“先调多、再调回”的方式试错。每一次增加和扣减都会留下独立记录，并可能影响顾客可立即使用的权益。
:::

## 查询权益流水

1. 进入“客户经营 > 会员管理 > 权益流水”。
2. 按会员、权益类型和发生时间筛选。
3. 打开记录核对变更前后数值、来源和操作人员。
4. 发现差异时沿原业务单追溯，不新增一笔反向调整掩盖问题。

## 必须记录的信息

资产调整原因应至少包含业务来源、关联单号或工单号、调整依据。避免只写“处理”“测试”或顾客姓名。

下一步：[优惠券管理](/customer-operations/coupons) · [会员卡包](/customer-operations/card-packages)
