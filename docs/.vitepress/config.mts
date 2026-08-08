import { defineConfig } from 'vitepress';

const configuredBase = process.env.MANUAL_BASE ?? '/';
const base = configuredBase.startsWith('/') && configuredBase.endsWith('/')
    ? configuredBase
    : `/${configuredBase.replace(/^\/+|\/+$/g, '')}/`;

export default defineConfig({
    title: '门店经营后台使用手册',
    description: '面向总部管理员与门店运营人员的任务导向使用手册',
    lang: 'zh-CN',
    base,
    lastUpdated: true,
    cleanUrls: true,
    head: [
        ['meta', { name: 'theme-color', content: '#176b5b' }],
        ['meta', { name: 'color-scheme', content: 'light dark' }],
    ],
    themeConfig: {
        nav: [
            { text: '快速开始', link: '/getting-started/' },
            { text: '门店运营', link: '/store-operations/' },
            { text: '总部管理', link: '/customer-operations/' },
            { text: '状态与权限', link: '/reference/statuses' },
        ],
        sidebar: [
            {
                text: '开始使用',
                collapsed: false,
                items: [
                    { text: '手册首页', link: '/' },
                    { text: '快速开始', link: '/getting-started/' },
                    { text: '岗位与权限', link: '/getting-started/roles' },
                    { text: '导航与查询', link: '/getting-started/navigation' },
                    { text: '经营看板与统一待办', link: '/getting-started/dashboards' },
                ],
            },
            {
                text: '门店运营',
                collapsed: false,
                items: [
                    { text: '门店工作台', link: '/store-operations/' },
                    { text: '创建与查找预约', link: '/store-operations/bookings' },
                    { text: '预约履约与收款', link: '/store-operations/fulfillment' },
                    { text: '排班与人员审批', link: '/store-operations/scheduling' },
                    { text: '资源与预约占用', link: '/store-operations/capacity' },
                ],
            },
            {
                text: '客户经营',
                collapsed: true,
                items: [
                    { text: '客户经营工作台', link: '/customer-operations/' },
                    { text: '会员查询与档案', link: '/customer-operations/members' },
                    { text: '会员等级配置', link: '/customer-operations/member-levels' },
                    { text: '会员权益与资产', link: '/customer-operations/member-assets' },
                    { text: '优惠券模板与发放', link: '/customer-operations/coupons' },
                    { text: '会员卡包管理', link: '/customer-operations/card-packages' },
                    { text: '礼品卡管理', link: '/customer-operations/gift-cards' },
                    { text: '项目礼卡', link: '/customer-operations/gift-cards/service-item' },
                    { text: '电子礼卡', link: '/customer-operations/gift-cards/electronic' },
                    { text: '实体礼卡', link: '/customer-operations/gift-cards/physical' },
                ],
            },
            {
                text: '商品与服务',
                collapsed: true,
                items: [
                    { text: '商品与服务工作台', link: '/catalog/' },
                    { text: '服务项目配置', link: '/catalog/services' },
                    { text: '商品目录配置', link: '/catalog/products' },
                    { text: '商品库存管理', link: '/catalog/inventory' },
                    { text: '商品订单履约', link: '/catalog/product-orders' },
                    { text: '商品售后处理', link: '/catalog/after-sales' },
                ],
            },
            {
                text: '资金管理',
                collapsed: true,
                items: [
                    { text: '资金工作台', link: '/finance/' },
                    { text: '支付与退款', link: '/finance/refunds' },
                    { text: '支付配置管理', link: '/finance/payment-configs' },
                    { text: '会员钱包', link: '/finance/wallets' },
                ],
            },
            {
                text: '组织设置',
                collapsed: true,
                items: [
                    { text: '组织工作台', link: '/organization/' },
                    { text: '门店、人员与权限', link: '/organization/people-and-permissions' },
                    { text: '门店资料与状态', link: '/organization/stores' },
                    { text: '员工与技师管理', link: '/organization/people' },
                    { text: '角色权限与日志', link: '/organization/roles-and-audit' },
                ],
            },
            {
                text: '速查',
                collapsed: true,
                items: [
                    { text: '业务状态', link: '/reference/statuses' },
                    { text: '权限矩阵', link: '/reference/permissions' },
                    { text: '常见问题', link: '/reference/faq' },
                ],
            },
        ],
        search: {
            provider: 'local',
            options: {
                translations: {
                    button: {
                        buttonText: '搜索',
                        buttonAriaLabel: '搜索手册',
                    },
                    modal: {
                        displayDetails: '显示详情',
                        resetButtonTitle: '清除查询',
                        backButtonTitle: '关闭搜索',
                        noResultsText: '没有找到相关内容',
                        footer: {
                            selectText: '选择',
                            selectKeyAriaLabel: '回车键',
                            navigateText: '切换',
                            navigateUpKeyAriaLabel: '向上箭头',
                            navigateDownKeyAriaLabel: '向下箭头',
                            closeText: '关闭',
                            closeKeyAriaLabel: 'Esc 键',
                        },
                    },
                },
            },
        },
        outline: {
            level: [2, 3],
            label: '本页内容',
        },
        docFooter: {
            prev: '上一页',
            next: '下一页',
        },
        lastUpdated: {
            text: '最后更新',
            formatOptions: {
                dateStyle: 'medium',
                timeStyle: 'short',
            },
        },
        sidebarMenuLabel: '目录',
        returnToTopLabel: '返回顶部',
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换浅色模式',
        darkModeSwitchTitle: '切换深色模式',
        skipToContentLabel: '跳到正文',
        externalLinkIcon: true,
    },
});
