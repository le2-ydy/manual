<script setup lang="ts">
import { ref } from 'vue';
import { withBase } from 'vitepress';
import { X, ZoomIn } from 'lucide-vue-next';

const props = defineProps<{
    src: string;
    alt: string;
    caption: string;
}>();

const dialog = ref<HTMLDialogElement>();
const imageSrc = withBase(props.src);

// 通过原生模态框展示原尺寸截图，并由浏览器管理焦点与 Escape 键。
function openFigure(): void {
    dialog.value?.showModal();
}

// 关闭截图预览并把焦点交回触发按钮。
function closeFigure(): void {
    dialog.value?.close();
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

    <dialog ref="dialog" class="manual-figure__dialog" :aria-label="alt" @click="closeOnBackdrop">
        <button type="button" class="manual-figure__close" aria-label="关闭截图预览" title="关闭" @click="closeFigure">
            <X aria-hidden="true" />
        </button>
        <img :src="imageSrc" :alt="alt" />
        <p>{{ caption }}</p>
    </dialog>
</template>
