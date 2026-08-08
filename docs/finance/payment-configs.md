---
title: 支付配置管理
description: 新建和维护微信支付商户配置，并检查启用状态和证书信息。
manual:
  kind: task
  roles: [headquarters]
  permissions: [payments.read, payments.manage]
  entries: [finance.payments.payment-config]
  duration: 10
  result: 支付商户配置准确保存，状态和证书信息满足当前收款环境要求。
  risk: critical
---

# 支付配置管理

<TaskMeta />

## 修改前准备

- 确认目标商户号、AppID、证书序列号和配置用途；
- 密钥与证书只通过批准的安全渠道取得；
- 生产配置变更必须有审批和回退安排。

## 新建或编辑配置

1. 进入“资金管理 > 支付与退款 > 支付配置”。
2. 选择新增配置，或打开目标配置的编辑页。
3. 填写页面要求的商户、应用、证书和通知相关字段。
4. 核对状态与适用范围，保存前再次确认环境和商户号。
5. 返回列表，检查配置状态、AppID 和证书序列号。

<ManualFigure src="/screenshots/finance/payment-configs.jpg" alt="微信支付配置列表与状态页面" caption="支付配置按商户号、AppID、证书和状态区分，变更前必须确认目标环境。" />

::: danger 不传播支付密钥
不要把 API 密钥、私钥、证书正文或完整敏感配置放入截图、聊天、普通工单和代码仓库。
:::

## 变更后验证

使用批准的测试流程验证创建订单、发起支付和回调结果。不要直接用真实顾客订单试错；验证失败时恢复原配置并保留错误信息。

## 不能继续时

| 现象 | 检查内容 |
| --- | --- |
| 没有新增或编辑按钮 | 是否具有 `payments.manage` |
| 保存失败 | 商户号、AppID、证书序列号和必填密钥格式 |
| 支付失败 | 配置状态、目标环境、回调地址和渠道返回信息 |
| 多个配置难以区分 | 停止修改，先确认各配置用途和适用范围 |

下一步：[支付与退款](/finance/refunds) · [操作日志](/organization/roles-and-audit#查询操作日志)
