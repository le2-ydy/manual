<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next';
import { withBase } from 'vitepress';

defineProps<{
    to: string;
    title: string;
    description: string;
}>();
</script>

<template>
    <a :href="withBase(to)">
        <strong>{{ title }}</strong>
        <span>{{ description }}</span>
        <ArrowRight class="manual-link__icon" aria-hidden="true" />
    </a>
</template>
