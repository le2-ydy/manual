<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next';

defineProps<{
    label: string;
    stages: string[];
}>();
</script>

<template>
    <div class="state-flow" role="group" :aria-label="label">
        <template v-for="(stage, index) in stages" :key="stage">
            <span class="state-flow__stage">{{ stage }}</span>
            <ArrowRight v-if="index < stages.length - 1" class="state-flow__arrow" aria-hidden="true" />
        </template>
    </div>
</template>
