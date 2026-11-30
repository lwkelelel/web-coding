<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useCatalogStore } from '../stores/catalog.js';
import { useScheduleStore } from '../stores/collection.js';
import ItemList from '../components/ItemList.vue';
import PageSection from '../components/PageSection.vue';
import FilterBar from '../components/FilterBar.vue';
const router = useRouter();
const catalog = useCatalogStore();
const schedule = useScheduleStore();
const { items, isLoading, error } = storeToRefs(catalog);
const { favorites, selectedCourses: selectedItems, count: totalCount, totalHours, totalPrice, storageError } = storeToRefs(schedule);
const status = computed(() => isLoading.value ? 'Загружаем каталог…' : storageError.value || error.value);
const collectionOpen = ref(false);
const initialFilters = { query: '', level: '', sort: '', certificate: false };
const filters = reactive({ ...initialFilters });
const levels = computed(() => [...new Set(items.value.map(item => item.level))]);

const filteredAndSortedItems = computed(() => {
  const query = filters.query.toLocaleLowerCase('ru-RU');
  const matching = items.value.filter(item =>
    (!query || [item.title, item.teacher].some(text => text.toLocaleLowerCase('ru-RU').includes(query))) &&
    (!filters.level || item.level === filters.level) &&
    (!filters.certificate || item.hasCertificate)
  );
  if (!filters.sort) return matching;
  const [field, direction] = filters.sort.split('-');
  return [...matching].sort((a, b) => (a[field] - b[field]) * (direction === 'desc' ? -1 : 1));
});

onMounted(() => catalog.load());
function resetFilters() { Object.assign(filters, initialFilters); }
function toggleFavorite(id) { schedule.toggleFavorite(id); }
function enrollCourse(id) {
  schedule.selectCourse(id);
  router.push({ name: 'checkout', query: { course: id } });
}
</script>
<template>
<main class="page__main content">

        <h1 class="content__title">
            Каталог курсов
        </h1>

        <p class="content__text">
            Выбирайте интересное направление
            обучения. Все курсы доступны
            в онлайн-формате.
        </p>


        <!-- Общий контейнер каталога -->
        <PageSection>
  <template #header><h2 class="content__subtitle">Все курсы EduPlatform</h2></template>
  <p class="content__text">Ознакомьтесь с доступными программами и выберите курс.</p>
  <FilterBar v-model:query="filters.query" v-model:level="filters.level" v-model:sort="filters.sort"
    v-model:certificate="filters.certificate" :levels="levels" @reset="resetFilters" />
  <button class="button collection-toggle" type="button" :aria-expanded="collectionOpen" aria-controls="favorite-courses"
          @click="collectionOpen = !collectionOpen">{{ collectionOpen ? 'Скрыть избранное' : 'Показать избранное' }}</button>
  <section v-show="collectionOpen" id="favorite-courses" class="favorites-panel">
    <h3>Избранные курсы</h3>
    <dl id="favorite-totals" class="favorites-panel__stats" aria-live="polite">
      <div><dt>Курсов</dt><dd>{{ totalCount }}</dd></div>
      <div><dt>Стоимость</dt><dd>{{ totalPrice.toLocaleString('ru-RU') }} ₽</dd></div>
      <div><dt>Учебных часов</dt><dd>{{ totalHours }} ч.</dd></div>
    </dl>
    <ul v-if="selectedItems.length">
      <li v-for="item in selectedItems" :key="item.id">
        {{ item.title }}
        <button class="button" type="button" @click="toggleFavorite(String(item.id))">Убрать</button>
      </li>
    </ul>
    <p v-else>В избранном пока нет курсов.</p>
  </section>
  <ItemList :items="filteredAndSortedItems" :favorites="favorites" @toggle-favorite="toggleFavorite"
            @enroll-course="enrollCourse" @reset="resetFilters" />
  <template #footer><p v-if="status" role="status">{{ status }}</p></template>
</PageSection>

    </main>

    <!-- Боковая панель -->
    <aside class="page__sidebar sidebar"
           aria-label="Дополнительная информация о курсах">

        <section class="sidebar__section">

            <h2 class="sidebar__title">
                Направления обучения
            </h2>

            <ul class="sidebar__list">
                <li class="sidebar__item">
                    Программирование
                </li>

                <li class="sidebar__item">
                    Веб-разработка
                </li>

                <li class="sidebar__item">
                    Аналитика данных
                </li>
            </ul>

        </section>

        <section class="sidebar__section">

            <h2 class="sidebar__title">
                Почему EduPlatform?
            </h2>

            <p class="sidebar__text">
                Онлайн-занятия, практические
                задания и поддержка преподавателей.
            </p>

            <p class="sidebar__text">
                Выбирайте удобное расписание
                и учитесь в собственном темпе.
            </p>

        </section>

        <section class="sidebar__section">

            <h2 class="sidebar__title">
                Начните обучение
            </h2>

            <p class="sidebar__text">
                Оставьте заявку на выбранный курс.
            </p>

            <RouterLink class="sidebar__button button button_secondary"
               to="/checkout">
                Записаться на курс
            </RouterLink>

        </section>

    </aside>
</template>

<style scoped>
.collection-toggle { margin:.2rem 0 1rem; border:1px solid #d5daf4; background:#eef0ff; color:#343884; }
.favorites-panel { margin:0 0 1.15rem; padding:1rem; border:1px solid #dbe1fb; border-radius:1rem; background:#f5f6ff; }
.favorites-panel h3 { margin:0 0 .65rem; color:#292f60; }
.favorites-panel__stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(7.5rem,1fr)); gap:.5rem; margin:0 0 .65rem; }
.favorites-panel__stats div { padding:.55rem .65rem; border-radius:.65rem; background:white; border:1px solid #e1e6f8; }
.favorites-panel__stats dt { font-size:.8rem; color:#515d79; }
.favorites-panel__stats dd { margin:.2rem 0 0; font-weight:700; color:#303777; }
.favorites-panel ul { display:grid; gap:.35rem; padding:0; list-style:none; }
.favorites-panel li { display:flex; align-items:center; justify-content:space-between; gap:.5rem; padding:.25rem 0; }
.favorites-panel li button { background:white; border:1px solid #d5daf4; color:#413789; }
</style>
