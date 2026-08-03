<script setup lang="ts">
import { ref } from 'vue';
import { withBase } from 'vitepress';
import { Minus, Plus, Scan, X, ZoomIn } from 'lucide-vue-next';

const props = defineProps<{
    src: string;
    alt: string;
    caption: string;
}>();

const dialog = ref<HTMLDialogElement>();
const zoomPercent = ref(100);
const imageSrc = withBase(props.src);

// 通过原生模态框展示截图，并由浏览器管理焦点与 Escape 键。
function openFigure(): void {
    zoomPercent.value = 100;
    dialog.value?.showModal();
}

// 关闭截图预览并把焦点交回触发按钮。
function closeFigure(): void {
    dialog.value?.close();
}

// 在完整适配和细节查看之间切换，限制倍率以保持操作稳定。
function changeZoom(delta: number): void {
    zoomPercent.value = Math.min(200, Math.max(100, zoomPercent.value + delta));
}

// 恢复为完整宽度，确保截图左右边界同时可见。
function resetZoom(): void {
    zoomPercent.value = 100;
}

// 只在点击遮罩本身时关闭，避免点击图片误触。
function closeOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
        closeFigure();
    }
}
</script>

<template>
    <figure class="manual-figure">
        <button type="button" class="manual-figure__trigger" :aria-label="`放大查看：${alt}`" @click="openFigure">
            <img :src="imageSrc" :alt="alt" loading="lazy" />
            <span class="manual-figure__zoom" aria-hidden="true"><ZoomIn /></span>
        </button>
        <figcaption>{{ caption }}</figcaption>
    </figure>

    <dialog ref="dialog" class="manual-figure__dialog" :aria-label="alt" @click="closeOnBackdrop" @close="resetZoom">
        <div class="manual-figure__toolbar">
            <button
                type="button"
                class="manual-figure__tool"
                :disabled="zoomPercent === 100"
                aria-label="缩小截图"
                title="缩小"
                @click="changeZoom(-25)"
            >
                <Minus aria-hidden="true" />
            </button>
            <span class="manual-figure__scale" aria-live="polite">{{ zoomPercent }}%</span>
            <button
                type="button"
                class="manual-figure__tool"
                :disabled="zoomPercent === 200"
                aria-label="放大截图"
                title="放大"
                @click="changeZoom(25)"
            >
                <Plus aria-hidden="true" />
            </button>
            <button type="button" class="manual-figure__tool" aria-label="适配完整宽度" title="适配完整宽度" @click="resetZoom">
                <Scan aria-hidden="true" />
            </button>
            <button type="button" class="manual-figure__tool" aria-label="关闭截图预览" title="关闭" @click="closeFigure">
                <X aria-hidden="true" />
            </button>
        </div>
        <div class="manual-figure__viewport">
            <img class="manual-figure__image" :src="imageSrc" :alt="alt" :style="{ width: `${zoomPercent}%` }" />
        </div>
        <p class="manual-figure__caption">{{ caption }}</p>
    </dialog>
</template>
