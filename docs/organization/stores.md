---
title: 门店资料与营业状态
description: 新建和维护门店资料、营业时间、展示图片与经营状态。
manual:
  kind: task
  roles: [headquarters]
  permissions: [stores.read, stores.write]
  entries: [organization-settings.organization.stores]
  duration: 8
  result: 门店资料、营业时间、展示信息和状态准确，并符合实际经营安排。
  risk: critical
---

# 门店资料与营业状态

<TaskMeta />

## 修改前确认

- 门店正式名称、联系方式、地址和营业时间已经确认；
- 状态变更对预约、排班和顾客展示的影响已经评估；
- 展示图片不含顾客、卡密或其他敏感信息。

## 新建或编辑门店

1. 进入“组织设置 > 组织管理 > 门店”。
2. 选择新建，或打开目标门店编辑页。
3. 填写基本资料、地址、联系方式、营业时间和展示图片。
4. 核对预约相关设置及页面提供的其他经营字段。
5. 保存后返回列表，确认名称、状态和关键资料。

<ManualFigure src="/screenshots/organization/stores.jpg" alt="门店列表与资料管理页面" caption="门店资料和营业状态会影响员工范围、排班、预约及顾客侧展示。" />

## 调整状态

停用或暂停门店前检查未来预约、已发布排班、未完成订单和员工范围。状态改变不会删除历史业务记录。

## 不能继续时

| 现象 | 检查内容 |
| --- | --- |
| 没有编辑按钮 | 是否具有 `stores.write` |
| 营业时间无法保存 | 时间段是否重叠、缺失或跨日设置不合法 |
| 图片无法显示 | 文件类型、大小和存储服务是否正常 |
| 状态变更被阻止 | 是否仍有不允许中断的未来业务记录 |

下一步：[员工与技师管理](/organization/people) · [排班与人员审批](/store-operations/scheduling)
