---
title: 会员钱包
description: 查询钱包账户、充值、退款、冻结和余额流水。
manual:
  kind: task
  roles: [headquarters]
  permissions: [wallets.read, wallets.manage]
  entries: [finance.wallets.wallet-overview, finance.wallets.wallet-accounts, finance.wallets.wallet-refunds, finance.wallets.wallet-holds, finance.wallets.wallet-ledger]
  duration: 5
  result: 钱包余额变化与充值、退款、冻结或解冻记录一致。
  risk: critical
---

# 会员钱包

<TaskMeta />

## 查询账户

1. 进入“资金管理 > 会员钱包 > 账户与充值”。
2. 使用完整手机号或会员标识查找。
3. 核对会员身份、可用余额、冻结余额和账户状态。
4. 打开余额流水，按时间检查每次变动的业务来源。

<ManualFigure src="/screenshots/finance/wallets.jpg" alt="会员钱包工作台页面" caption="钱包工作台集中提供账户、退款、冻结和账本入口。" />

## 处理充值

充值前确认支付已成功且未重复入账。通过充值记录进入处理，提交后核对钱包流水和支付流水是否各有一条对应记录。

## 处理钱包退款

1. 找到原充值或原消费记录。
2. 核对已退金额、可退余额和当前账户状态。
3. 填写金额和原因后提交。
4. 跟进退款状态，并检查可用余额是否按规则变化。

## 冻结与解冻

冻结用于限制争议或风险资金继续使用，不等同于扣款。解冻会恢复可用余额；处理前必须核对原冻结记录和解除依据。

::: danger 钱包金额不能用两次调整抵消
错误入账、重复充值或冻结异常应沿原业务记录处理。不要先手工加款再扣款，这会产生两条真实流水并掩盖原问题。
:::

## 核对公式

在没有其他在途变更时，应满足：**总余额 = 可用余额 + 冻结余额**。如页面不一致，先检查正在处理的充值、退款和冻结记录，再联系技术支持。
