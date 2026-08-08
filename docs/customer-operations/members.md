---
title: 会员查询与档案
description: 查找会员、核对身份并维护允许修改的会员资料。
manual:
  kind: task
  roles: [headquarters]
  permissions: [member-center.read, member-center.manage-profile]
  entries: [customer-operations.members.member-list]
  duration: 3
  result: 定位到正确会员，资料变更记录在该会员档案下。
  risk: caution
---

# 会员查询与档案

<TaskMeta />

## 查找并确认会员

1. 进入“客户经营 > 会员管理 > 会员列表”。
2. 优先使用完整手机号查找；也可以按姓名、等级或状态缩小范围。
3. 打开会员详情，同时核对手机号尾号、姓名、所属门店和最近记录。
4. 确认无误后再处理资料或权益。

<ManualFigure src="/screenshots/customer/member-detail.jpg" alt="会员档案详情页面" caption="处理资产前，应以手机号和近期业务记录共同确认会员身份。" />

## 修改会员资料

1. 在详情页选择资料编辑。
2. 只修改顾客已确认的信息。
3. 保存后重新检查姓名、手机号、状态与备注。

::: danger 匿名会员
匿名会员不应由运营人员猜测并补录可识别信息。顾客完成身份确认后，应按正式的合并或建档流程处理，避免把交易归到错误的人。
:::

## 调整等级前

等级可能影响折扣、权益与活动资格。先查看当前等级、变更依据和有效期，再执行调整。批量活动应通过规则或模板处理，不要逐人手工制造不一致结果。

## 常见问题

| 现象 | 处理方式 |
| --- | --- |
| 同一个手机号出现相似记录 | 停止资产操作，先核对注册来源与最近订单 |
| 看得到会员但不能编辑 | 账号只有 `member-center.read`，联系角色管理员 |
| 搜索不到会员 | 使用完整手机号，清除等级和状态筛选后重试 |
| 状态异常 | 先检查停用或匿名标记，不要通过改姓名绕过限制 |

下一步：[会员权益与资产](/customer-operations/member-assets)
