<script setup>
import LevelBadge from './LevelBadge.vue';
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  instructor: { type: String, required: true },
  durationHours: { type: Number, required: true },
  level: { type: String, required: true },
  price: { type: Number, required: true },
  hasCertificate: { type: Boolean, required: true },
  imageUrl: { type: String, required: true },
  isNew: { type: Boolean, default: false },
  favorite: { type: Boolean, default: false }
});
defineEmits(['toggle-favorite', 'enroll-course']);
</script>
<template>
  <article class="course-catalog__item course-card" :class="{ 'course-card_new': isNew }" :data-id="id">
    <div class="course-card__image-wrapper">
      <img class="course-card__image" :src="imageUrl" :alt="'Иллюстрация курса ' + title" loading="lazy">
      <span v-if="isNew" class="course-card__badge">Новинка</span>
    </div>
    <div class="course-card__content">
      <h3 class="course-card__title">{{ title }}</h3>
      <p class="course-card__teacher">Преподаватель: {{ instructor }}</p>
      <p class="course-card__level"><LevelBadge :level="level" /></p>
      <p class="course-card__hours">Продолжительность: {{ durationHours }} ч.</p>
      <p class="course-card__price">Стоимость: {{ price.toLocaleString('ru-RU') }} ₽</p>
      <p v-if="hasCertificate" class="course-card__description course-card__certificate">Сертификат по окончании</p>
      <div class="course-card__actions">
      <RouterLink class="course-card__button button course-card__details" :to="{ name: 'detail', params: { id } }">Подробнее о курсе</RouterLink>
      <button type="button" class="course-card__button button button_primary" @click="$emit('enroll-course', id)">Записаться</button>
      <button type="button" class="course-card__button button course-card__favorite"
              :aria-pressed="favorite" @click="$emit('toggle-favorite', id)">
        {{ favorite ? 'В избранном' : 'В избранное' }}
      </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.course-card__actions { display:grid; gap:.45rem; margin-top:auto; padding-top:.55rem; }
.course-card__actions .button { display:block; width:100%; text-align:center; }
.course-card__actions .course-card__details { border:1px solid #d5dcf4; background:white; color:#393e84; }
.course-card__actions .course-card__favorite { background:#ecedff; color:#38367c; }
.course-card__actions .course-card__favorite[aria-pressed=true] { background:#e1e6ff; color:#282965; box-shadow:inset 0 0 0 1px #a7afe9; }
.course-card__certificate { color:#225546; font-weight:600; }
.course-card__content { display:flex; flex-direction:column; flex:1; }
.course-card { display:flex; flex-direction:column; }
</style>
