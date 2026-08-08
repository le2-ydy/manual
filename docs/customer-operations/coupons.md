---
title: 优惠券模板与发放
description: 配置优惠券模板，查询已发优惠券并执行授权范围内的发放或作废。
manual:
  kind: task
  roles: [headquarters]
  permissions: [member-center.read, member-center.manage-templates, member-center.manage-benefits]
  entries: [customer-operations.coupons.coupon-templates, customer-operations.coupons.issued-coupons]
  duration: 7
  result: 优惠券规则和单券状态准确，发放与作废记录可追溯到会员和业务依据。
  risk: critical
---

# 优惠券模板与发放

<TaskMeta />

## 配置模板前

确认券类型、优惠值、最低消费、适用范围、领取规则和有效期。固定日期与领取后有效天数不能混淆。

## 新建或调整模板

1. 进入“客户经营 > 优惠券管理 > 优惠券模板”。
2. 填写模板名称、优惠规则、有效期和适用门店或业务范围。
3. 检查领取限制和展示说明，保存为正确状态。
4. 上线后使用测试会员核对实际可领取和可使用条件。

<ManualFigure src="/screenshots/customer/coupons.jpg" alt="优惠券模板与已发优惠券页面" caption="模板规则与已发单券状态分开管理，停用模板不会自动作废所有已发券。" />

## 查询、发放或作废

1. 进入“已发优惠券”，按手机号、券码、模板或状态查找。
2. 发放前核对会员、模板、有效期和发放依据。
3. 作废前确认单券尚未使用，并填写关联工单或业务原因。
4. 提交后重新查询该券，确认状态和操作记录。

| 操作 | 权限 |
| --- | --- |
| 查看模板和单券 | `member-center.read` |
| 新建、修改或停用模板 | `member-center.manage-templates` |
| 发放或作废单券 | `member-center.manage-benefits` |

## 不能继续时

不要通过新发一张券抵消错误券。先确认原券是否已使用、过期或被订单占用，再沿原记录处理。

下一步：[会员查询与档案](/customer-operations/members) · [会员卡包](/customer-operations/card-packages)
