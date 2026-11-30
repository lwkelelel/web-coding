<script setup>
import CourseCard from './CourseCard.vue';
defineProps({
  items: { type: Array, required: true },
  favorites: { type: Array, default: () => [] }
});
defineEmits(['toggle-favorite', 'enroll-course', 'reset']);
const images = import.meta.glob('../../images/*', { eager: true, query: '?url', import: 'default' });
</script>
<template>
  <div v-if="items.length > 0" class="course-catalog__grid">
    <CourseCard v-for="item in items" :key="item.id" :id="String(item.id)" :title="item.title"
      :instructor="item.teacher" :duration-hours="item.hours" :level="item.level" :price="item.price"
      :has-certificate="item.hasCertificate ?? false" :image-url="images['../../' + item.image] || ''"
      :is-new="item.isNew" :favorite="favorites.includes(String(item.id))"
      @toggle-favorite="$emit('toggle-favorite', $event)" @enroll-course="$emit('enroll-course', $event)" />
  </div>
  <div v-else class="catalog-empty">
    <p role="status">По вашему запросу ничего не найдено</p>
    <button class="button button_primary" type="button" @click="$emit('reset')">Сбросить фильтры</button>
  </div>
</template>

<style scoped>
.catalog-empty { display:grid; justify-items:center; gap:.7rem; padding:2rem 1rem; border:1px dashed #aeb8e3; border-radius:1rem; background:#f7f8ff; text-align:center; }
.catalog-empty p { color:#28315a; font-weight:700; }
</style>
