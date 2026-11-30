<script setup>
import { computed, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useCatalogStore } from '../stores/catalog.js';
import { useScheduleStore } from '../stores/collection.js';
const catalog = useCatalogStore();
const schedule = useScheduleStore();
const { selectedCourses, count, totalPrice, totalHours, isLoading, error, storageError } = storeToRefs(schedule);
const status = computed(() => isLoading.value ? 'Загружаем заявки…' : error.value || storageError.value);
const enrollments = computed(() => schedule.enrollments.map((record, key) => ({
  ...record, key, title: catalog.getById(record.courseId)?.title ?? 'Курс №' + record.courseId
})));
const schedules = { morning: 'утро', evening: 'вечер', weekend: 'выходные' };
onMounted(() => Promise.all([catalog.load(), schedule.loadEnrollments()]));
</script>
<template>
<main class="page__main content">

        <h1 class="content__title">
            Моё расписание на неделю
        </h1>

        <section class="content__section section favorites-panel">
          <h2 class="content__subtitle">Избранные курсы</h2>
          <dl class="favorites-panel__stats" aria-live="polite">
            <div><dt>Курсов</dt><dd>{{ count }}</dd></div>
            <div><dt>Стоимость</dt><dd>{{ totalPrice.toLocaleString('ru-RU') }} ₽</dd></div>
            <div><dt>Учебных часов</dt><dd>{{ totalHours }} ч.</dd></div>
          </dl>
          <ul v-if="count">
            <li v-for="course in selectedCourses" :key="course.id">
              <RouterLink :to="{ name: 'detail', params: { id: course.id } }">{{ course.title }}</RouterLink>
              <button class="button" type="button" @click="schedule.removeFavorite(course.id)">Убрать</button>
            </li>
          </ul>
          <p v-else>В избранном пока нет курсов.</p>
          <button v-if="count" class="button favorites-panel__clear" type="button" @click="schedule.clearFavorites()">Очистить избранное</button>
        </section>

        <section class="content__section section">
            <h2 class="content__subtitle">Мои заявки на курсы</h2>
            <p id="schedule-status" role="status">{{ status }}</p>
            <p id="enrollment-empty" v-if="!isLoading && !error && !enrollments.length">Заявок пока нет.</p>
            <ul v-if="enrollments.length" id="enrollment-list">
<li v-for="item in enrollments" :key="item.key">{{ item.title }} · {{ item.fullname }} · {{ item.start_date }} · {{ schedules[item.schedule] }} · {{ item.weeks }} нед.</li>
</ul>
        </section>

        <section class="content__section section">

            <h2 class="content__subtitle">
                Учебные занятия
            </h2>

            <!-- Контейнер для таблицы -->
            <div class="schedule-wrapper"
                 role="region"
                 aria-label="Таблица расписания занятий"
                 tabindex="0">

                <table class="schedule">

                    <caption class="schedule__caption">
                        Расписание занятий на неделю
                    </caption>

                    <thead class="schedule__head">
                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_header"
                                scope="col">Время</th>
                            <th class="schedule__cell schedule__cell_header"
                                scope="col">Понедельник</th>
                            <th class="schedule__cell schedule__cell_header"
                                scope="col">Вторник</th>
                            <th class="schedule__cell schedule__cell_header"
                                scope="col">Среда</th>
                            <th class="schedule__cell schedule__cell_header"
                                scope="col">Четверг</th>
                            <th class="schedule__cell schedule__cell_header"
                                scope="col">Пятница</th>
                            <th class="schedule__cell schedule__cell_header"
                                scope="col">Суббота</th>
                            <th class="schedule__cell schedule__cell_header"
                                scope="col">Воскресенье</th>
                        </tr>
                    </thead>

                    <tbody class="schedule__body">

                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_time"
                                scope="row">09:00–10:30</th>
                            <td class="schedule__cell schedule__cell_lesson">Python с нуля</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">Python с нуля</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">SQL для аналитика</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                        </tr>

                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_time"
                                scope="row">10:40–12:10</th>
                            <td class="schedule__cell schedule__cell_lesson">Веб-разработка</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">Веб-разработка</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">SQL для аналитика</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                        </tr>

                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_time"
                                scope="row">12:20–13:50</th>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">Python с нуля</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">Python с нуля</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">Веб-разработка</td>
                            <td class="schedule__cell"></td>
                        </tr>

                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_time"
                                scope="row">14:00–15:30</th>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">SQL для аналитика</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">SQL для аналитика</td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                        </tr>

                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_time"
                                scope="row">15:40–17:10</th>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                        </tr>

                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_time"
                                scope="row">17:20–18:50</th>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">Веб-разработка</td>
                        </tr>

                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_time"
                                scope="row">19:00–20:30</th>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell"></td>
                            <td class="schedule__cell schedule__cell_lesson">Python с нуля</td>
                        </tr>

                    </tbody>

                    <tfoot class="schedule__foot">
                        <tr class="schedule__row">
                            <th class="schedule__cell schedule__cell_total"
                                scope="row"
                                colspan="2">
                                Всего занятий за неделю:
                            </th>
                            <td class="schedule__cell schedule__cell_total"
                                colspan="6">
                                13 занятий
                            </td>
                        </tr>
                    </tfoot>

                </table>
            </div>

            <p class="section__note">
                На небольших экранах таблицу можно
                прокручивать горизонтально для просмотра
                всех дней недели.
            </p>

        </section>
    </main>

    <!-- Боковая панель -->
    <aside class="page__sidebar sidebar"
           aria-label="Информация об обучении">

        <section class="sidebar__section">
            <h2 class="sidebar__title">
                Мои курсы
            </h2>

            <ul class="sidebar__list">
                <li class="sidebar__item">
                    Python с нуля
                </li>
                <li class="sidebar__item">
                    Веб-разработка
                </li>
                <li class="sidebar__item">
                    SQL для аналитика
                </li>
            </ul>
        </section>

        <section class="sidebar__section">
            <h2 class="sidebar__title">
                Планирование
            </h2>

            <p class="sidebar__text">
                Следите за расписанием занятий
                и выбирайте удобные временные интервалы.
            </p>
        </section>

    </aside>
</template>

<style scoped>
.favorites-panel { margin:0 0 1.15rem; padding:1rem; border:1px solid #dbe1fb; border-radius:1rem; background:#f5f6ff; }
.favorites-panel h3 { margin:0 0 .65rem; color:#292f60; }
.favorites-panel__stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(7.5rem,1fr)); gap:.5rem; margin:0 0 .65rem; }
.favorites-panel__stats div { padding:.55rem .65rem; border-radius:.65rem; background:white; border:1px solid #e1e6f8; }
.favorites-panel__stats dt { font-size:.8rem; color:#515d79; }
.favorites-panel__stats dd { margin:.2rem 0 0; font-weight:700; color:#303777; }
.favorites-panel ul { display:grid; gap:.35rem; padding:0; list-style:none; }
.favorites-panel li { display:flex; align-items:center; justify-content:space-between; gap:.5rem; padding:.25rem 0; }
.favorites-panel li button { background:white; border:1px solid #d5daf4; color:#413789; }
.favorites-panel a { color: #343884; font-weight: 600; }
.favorites-panel__clear { background: #e9edff; color: #38367c; }
</style>
