import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router/index.js';
import { useScheduleStore, persistSchedule } from './stores/collection.js';
import './assets/scss/style.scss';

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
persistSchedule(useScheduleStore(pinia));
app.use(router);
app.mount('#app');
