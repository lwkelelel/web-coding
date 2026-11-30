<script setup>
const query = defineModel('query', { type: String, required: true });
const level = defineModel('level', { type: String, required: true });
const sort = defineModel('sort', { type: String, required: true });
const certificate = defineModel('certificate', { type: Boolean, required: true });
defineProps({ levels: { type: Array, required: true } });
defineEmits(['reset']);
</script>

<template>
  <fieldset class="filter-bar">
    <legend>Фильтры каталога</legend>
    <label>Название или преподаватель
      <input v-model.trim="query" type="search" placeholder="Например, Python">
    </label>
    <label>Уровень
      <select v-model="level">
        <option value="">Все уровни</option>
        <option v-for="item in levels" :key="item">{{ item }}</option>
      </select>
    </label>
    <label>Сортировка
      <select v-model="sort">
        <option value="">По умолчанию</option>
        <option value="price-asc">Цена по возрастанию</option>
        <option value="price-desc">Цена по убыванию</option>
        <option value="hours-asc">Длительность по возрастанию</option>
        <option value="hours-desc">Длительность по убыванию</option>
      </select>
    </label>
    <label class="filter-bar__check"><input v-model="certificate" type="checkbox"> С выдачей сертификата</label>
    <button class="button" type="button" @click="$emit('reset')">Сбросить фильтры</button>
  </fieldset>
</template>

<style scoped>
.filter-bar { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,11rem),1fr)); gap: .85rem; min-width:0; padding:1.1rem; margin:1.35rem 0 1rem; border:1px solid #dbe1fb; border-radius:1.1rem; background:#f3f5ff; }
.filter-bar legend { padding:.3rem .75rem; border-radius:2rem; background:#e1e6ff; color:#343a83; font-weight:700; }
.filter-bar label { display:grid; gap:.4rem; color:#303956; font-size:.875rem; font-weight:600; }
.filter-bar input[type=search], .filter-bar select { box-sizing:border-box; width:100%; min-width:0; min-height:2.6rem; padding:.55rem .7rem; background:white; border:1px solid #cdd5ed; border-radius:.55rem; color:#252a43; font:inherit; }
.filter-bar input:focus-visible, .filter-bar select:focus-visible { outline:2px solid #514bd5; outline-offset:2px; }
.filter-bar .filter-bar__check { display:flex; align-items:center; gap:.5rem; }
.filter-bar__check input { inline-size:1.1rem; block-size:1.1rem; accent-color:#4f46cd; }
.filter-bar button { justify-self:start; background:white; color:#4338a4; border:1px solid #d5daf4; }
.filter-bar button:hover { background:#e9edff; }
</style>
