<script setup>
import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoute, useRouter } from 'vue-router';
import { useCatalogStore } from '../stores/catalog.js';
import { useScheduleStore } from '../stores/collection.js';
import LevelBadge from '../components/LevelBadge.vue';
const route = useRoute();
const router = useRouter();
const catalog = useCatalogStore();
const schedule = useScheduleStore();
const { isLoading, error } = storeToRefs(catalog);
const { favorites } = storeToRefs(schedule);
const course = computed(() => catalog.getById(route.params.id));
const images = import.meta.glob('../../images/*', { eager: true, query: '?url', import: 'default' });
onMounted(() => catalog.load());
function enroll(id) {
  schedule.selectCourse(id);
  router.push({ name: 'checkout', query: { course: id } });
}
</script>
<template>
  <main class="page__main content">
    <p v-if="isLoading && !course" role="status">Загружаем курс…</p>
    <template v-else-if="course">
      <section class="content__section section course-overview">
        <img class="course-overview__image" :src="images['../../' + course.image]" :alt="course.title">
        <div>
          <h1 class="content__title">{{ course.title }}</h1>
          <p class="content__text">Преподаватель: {{ course.teacher }}</p>
          <LevelBadge :level="course.level" />
        </div>
      </section>
      <section class="content__section section">
        <h2 class="content__subtitle">Учебная программа</h2>
        <ol class="course-modules">
          <li v-for="(topic, index) in course.topics" :key="index">
            <span>Модуль {{ index + 1 }}</span>
            <strong>{{ topic }}</strong>
          </li>
        </ol>
      </section>
    </template>
    <section v-else class="content__section section">
      <h1 class="content__title">Курс не найден</h1>
      <p v-if="error">{{ error }}</p>
      <RouterLink to="/catalog" class="button button_primary">Вернуться в каталог</RouterLink>
    </section>
  </main>
  <aside v-if="course" class="page__sidebar sidebar" aria-label="Условия записи">
    <section class="sidebar__section">
      <h2 class="sidebar__title">Запись на курс</h2>
      <dl class="course-terms">
        <div><dt>Стоимость</dt><dd>{{ course.price.toLocaleString('ru-RU') }} ₽</dd></div>
        <div><dt>Длительность</dt><dd>{{ course.hours }} ч.</dd></div>
      </dl>
      <p class="sidebar__text">{{ course.hasCertificate ? 'С выдачей сертификата' : 'Без сертификата' }}</p>
      <div class="course-actions">
        <button type="button" class="button button_primary" @click="enroll(String(course.id))">Записаться</button>
        <button type="button" class="button course-actions__favorite" :aria-pressed="favorites.includes(String(course.id))"
                @click="schedule.toggleFavorite(course.id)">
          {{ favorites.includes(String(course.id)) ? 'В избранном' : 'В избранное' }}
        </button>
      </div>
    </section>
  </aside>
</template>

<style scoped>
.course-overview { display: grid; gap: 1.25rem; align-items: center; }
.course-overview__image { display: block; width: 100%; border-radius: .85rem; }
.course-modules { display: grid; gap: .6rem; list-style: none; padding: 0; }
.course-modules li { display: flex; flex-wrap: wrap; gap: .45rem .85rem; padding: .7rem .9rem; border: 1px solid #e1e6f8; border-radius: .65rem; background: #f5f6ff; }
.course-modules span, .course-terms dt { color: #515d79; }
.course-terms { display: grid; gap: .55rem; margin-block: .75rem; }
.course-terms div { display: flex; justify-content: space-between; gap: .75rem; }
.course-terms dd { margin: 0; color: #303777; font-weight: 700; }
.course-actions { display: grid; gap: .5rem; margin-top: 1rem; }
.course-actions__favorite { background: #ecedff; color: #38367c; }
.course-actions__favorite[aria-pressed=true] { box-shadow: inset 0 0 0 1px #a7afe9; }
@media (min-width: 768px) { .course-overview { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
</style>
