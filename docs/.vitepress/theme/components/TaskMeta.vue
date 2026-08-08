<script setup lang="ts">
import { computed } from 'vue';
import { Clock3, Flag, KeyRound, MapPinned, ShieldCheck, TriangleAlert } from 'lucide-vue-next';
import { useData } from 'vitepress';
import adminContract from '../../data/admin-contract.json';

type ManualMeta = {
    roles?: string[];
    permissions?: string[];
    entries?: string[];
    kind?: 'task' | 'overview' | 'reference';
    duration?: number;
    result?: string;
    risk?: 'normal' | 'caution' | 'critical';
};

const { frontmatter } = useData();

const meta = computed<ManualMeta>(() => frontmatter.value.manual ?? {});

const roleLabels: Record<string, string> = {
    headquarters: '总部管理员',
    store: '门店运营',
};

const riskLabels: Record<string, string> = {
    normal: '常规操作',
    caution: '注意状态与范围',
    critical: '高风险操作',
};

const entryPaths = new Map(adminContract.entries.map((entry) => [entry.key, entry.path.join(' > ')]));
const navigationEntries = computed(() =>
    (meta.value.entries ?? []).map((entry) => entryPaths.get(entry) ?? entry),
);

// 将岗位代码转换成运营人员可识别的显示名称。
function roleLabel(role: string): string {
    return roleLabels[role] ?? role;
}
</script>

<template>
    <section v-if="meta.kind === 'task'" class="task-meta" :data-risk="meta.risk ?? 'normal'">
        <div class="task-meta__primary">
            <div class="task-meta__item">
                <ShieldCheck aria-hidden="true" />
                <div>
                    <span class="task-meta__label">适用岗位</span>
                    <span class="task-meta__value">
                        {{ (meta.roles ?? []).map(roleLabel).join('、') }}
                    </span>
                </div>
            </div>
            <div v-if="meta.duration" class="task-meta__item">
                <Clock3 aria-hidden="true" />
                <div>
                    <span class="task-meta__label">预计用时</span>
                    <span class="task-meta__value">约 {{ meta.duration }} 分钟</span>
                </div>
            </div>
            <div class="task-meta__item">
                <component
                    :is="meta.risk === 'critical' ? TriangleAlert : Flag"
                    aria-hidden="true"
                />
                <div>
                    <span class="task-meta__label">操作级别</span>
                    <span class="task-meta__value">{{ riskLabels[meta.risk ?? 'normal'] }}</span>
                </div>
            </div>
        </div>

        <div v-if="meta.permissions?.length" class="task-meta__permissions">
            <KeyRound aria-hidden="true" />
            <span>涉及权限</span>
            <code v-for="permission in meta.permissions" :key="permission">{{ permission }}</code>
        </div>

        <div v-if="navigationEntries.length" class="task-meta__permissions task-meta__entries">
            <MapPinned aria-hidden="true" />
            <span>规范入口</span>
            <code v-for="entry in navigationEntries" :key="entry">{{ entry }}</code>
        </div>

        <p v-if="meta.result" class="task-meta__result">
            <strong>完成后</strong>
            <span>{{ meta.result }}</span>
        </p>
    </section>
</template>
