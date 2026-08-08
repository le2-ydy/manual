---
title: 服务项目配置
description: 维护服务项目、技法和资源类型，并检查预约侧可用性。
manual:
  kind: task
  roles: [headquarters]
  permissions: [services.read, services.write, services.manage]
  entries: [catalog.services.service-overview, catalog.services.service-items, catalog.services.techniques, catalog.services.resource-types]
  duration: 8
  result: 服务项目按正确价格、时长、技师能力和资源要求开放预约。
  risk: caution
---

# 服务项目配置

<TaskMeta />

## 配置关系

<StateFlow label="服务项目可预约条件" :stages="['资源类型', '技法', '服务项目', '可服务技师', '预约时段']" />

服务项目不是孤立资料。价格、服务时长、缓冲时间、技师能力和资源需求都会参与预约可用时段计算。

## 新增或编辑服务项目

1. 进入“商品与服务 > 服务项目 > 服务项目”。
2. 填写名称、展示信息和运营状态。
3. 设置价格、服务时长和前后缓冲时间。
4. 关联正确技法和需要的资源类型、数量。
5. 设置适用范围并保存。
6. 进入预约创建页，验证门店、技师和可用时段。

<ManualFigure src="/screenshots/catalog/services.jpg" alt="服务项目配置页面" caption="服务时长、缓冲时间和资源数量共同影响可预约容量。" />

## 关联技师

技师只有在状态启用、门店范围正确、具备对应技法且已有发布排班时，才会出现在预约选择中。项目保存后看不到技师时，按这个顺序排查。

## 调整已有项目

- 调价前确认新价格从何时生效，以及历史订单是否保持原价；
- 调整时长或缓冲时间前检查未来预约，避免排班容量与现场服务不一致；
- 增加资源数量要求前确认各门店已有足够资源；
- 下架前确认未来预约和正在销售的礼卡、卡包是否仍引用项目。

::: warning 保存成功不代表可预约
项目还依赖技师技能、已发布排班、资源台账和门店范围。修改后至少创建一次测试查询，确认真实门店能返回时段。
:::

## 不能预约时的检查顺序

1. 项目是否启用并适用于目标门店；
2. 技师是否启用并关联对应技法；
3. 目标周排班是否已经发布；
4. 资源类型与具体资源是否完整；
5. 时段是否已有预约、资源不可用或人工占用。
