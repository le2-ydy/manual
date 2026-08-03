import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';

import ManualFigure from './components/ManualFigure.vue';
import ManualLink from './components/ManualLink.vue';
import StateFlow from './components/StateFlow.vue';
import TaskMeta from './components/TaskMeta.vue';
import './custom.css';

export default {
    extends: DefaultTheme,
    enhanceApp({ app }) {
        app.component('ManualFigure', ManualFigure);
        app.component('ManualLink', ManualLink);
        app.component('StateFlow', StateFlow);
        app.component('TaskMeta', TaskMeta);
    },
} satisfies Theme;
