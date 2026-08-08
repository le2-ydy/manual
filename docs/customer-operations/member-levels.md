---
title: 会员等级配置
description: 新建和调整会员等级、成长门槛、权益说明与启用状态。
manual:
  kind: task
  roles: [headquarters]
  permissions: [member-center.read, member-center.manage-templates]
  entries: [customer-operations.members.member-levels]
  duration: 6
  result: 会员等级规则准确保存，展示顺序、门槛和状态符合运营方案。
  risk: critical
---

# 会员等级配置

<TaskMeta />

## 修改前确认

- 明确等级名称、成长门槛、排序和权益说明；
- 确认调整是否影响已在该等级的会员；
- 同一成长值区间不能产生无法解释的等级重叠。

## 新建或编辑等级

1. 进入“客户经营 > 会员管理 > 会员等级”。
2. 选择新建，或打开目标等级的编辑页。
3. 填写名称、等级标识、成长门槛、排序和展示资料。
4. 核对折扣或权益说明与正式活动方案一致。
5. 保存后返回列表，检查状态、排序和适用范围。

<ManualFigure src="/screenshots/customer/member-levels.jpg" alt="会员等级配置页面" caption="会员等级的成长门槛、展示顺序和权益说明应与正式运营规则一致。" />

## 停用等级

停用前先确认当前会员数量和后续归属规则。停用不是删除历史记录，也不应通过修改名称来替代正式状态变更。

## 不能继续时

| 现象 | 检查内容 |
| --- | --- |
| 没有新建或编辑按钮 | 是否具有 `member-center.manage-templates` |
| 门槛无法保存 | 等级区间、排序或必填展示信息是否冲突 |
| 已有会员未立即变化 | 核对规则是否只对后续计算生效 |
| 停用失败 | 是否仍存在不允许迁移的会员或活动引用 |

下一步：[会员查询与档案](/customer-operations/members) · [会员权益与资产](/customer-operations/member-assets)
