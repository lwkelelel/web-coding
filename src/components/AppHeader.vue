<script setup>
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import { useScheduleStore } from '../stores/collection.js';
const { count, totalPrice, totalHours } = storeToRefs(useScheduleStore());
const route = useRoute();
const links = [
  ['home', 'Главная'], ['catalog', 'Каталог курсов'],
  ['collection', 'Моё расписание'], ['checkout', 'Запись на курс']
];
</script>
<template>
  <header class="page__header site-header">
    <div class="site-header__inner">
      <RouterLink class="site-header__brand" to="/">EduPlatform</RouterLink>
      <nav class="site-header__nav site-nav" aria-label="Главная навигация">
        <ul class="site-nav__list">
          <li v-for="[name, label] in links" :key="name" class="site-nav__item">
            <RouterLink class="site-nav__link" active-class="" exact-active-class="" :class="{ 'site-nav__link_active': route.name === name }" :to="{ name }">{{ label }}</RouterLink>
          </li>
        </ul>
      </nav>
      <RouterLink class="site-header__profile" to="/checkout">Записаться</RouterLink>
    </div>
      <p class="site-header__totals" id="header-favorite-totals" aria-live="polite">
      <span>Избранное <strong>{{ count }}</strong></span>
      <span>{{ totalPrice.toLocaleString('ru-RU') }} ₽</span>
      <span>{{ totalHours }} ч.</span>
    </p>
  </header>
</template>
<style lang="scss" scoped>
@use "../assets/scss/variables" as *;
/* =====================================
   3. ШАПКА САЙТА
===================================== */

.site-header {
  padding: 30px 5%;
  background-color: #252a60;
  color: $surface-color;

  &__brand {
    margin: 0;
    font-size: 36px;
    font-weight: 700;
    line-height: 1.2;
  }

  &__tagline {
    margin: 10px 0 0;
    color: #dce0ff;
    font-size: 16px;
  }
}


.site-header__totals { display:flex; flex-wrap:wrap; justify-content:center; gap:.45rem; padding:0 .75rem .6rem; color:white; font-size:.86rem; }
.site-header__totals span { padding:.2rem .6rem; border-radius:2rem; background:#383d73; }
</style>
