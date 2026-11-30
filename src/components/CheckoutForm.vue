<script setup>
import { computed, onMounted, reactive, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { useRoute, useRouter } from 'vue-router';
import { useCatalogStore } from '../stores/catalog.js';
import { useScheduleStore } from '../stores/collection.js';
const route = useRoute();
const router = useRouter();
const catalog = useCatalogStore();
const schedule = useScheduleStore();

const { items: courses } = storeToRefs(catalog);
const busy = ref(false);
const saved = ref(false);
const attempted = ref(false);
const status = ref('Загружаем список курсов…');
const requested = typeof route.query.course === 'string' ? route.query.course : schedule.selectedCourseId;
const initialFields = { courseId: '', fullname: '', email: '', phone: '', level: 'beginner',
  schedule: '', start_date: '', weeks: 8, comment: '', agree: false };
const fields = reactive({ ...initialFields });

const errors = computed(() => ({
  courseId: courses.value.some(course => String(course.id) === fields.courseId) ? '' : 'Выберите курс.',
  fullname: fields.fullname ? '' : 'Введите ФИО.',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) ? '' : 'Введите корректный email.',
  phone: /^\+7[0-9]{10}$/.test(fields.phone) ? '' : 'Введите телефон в формате +79991234567.',
  level: fields.level ? '' : 'Выберите уровень.',
  schedule: fields.schedule ? '' : 'Выберите расписание.',
  start_date: fields.start_date ? '' : 'Укажите дату начала.',
  weeks: Number.isInteger(fields.weeks) && fields.weeks >= 1 && fields.weeks <= 52 ? '' : 'Укажите от 1 до 52 недель.',
  agree: fields.agree ? '' : 'Подтвердите согласие.'
}));
const visibleErrors = computed(() => Object.values(errors.value).filter(Boolean));

onMounted(async () => {
  await catalog.load();
  if (catalog.getById(requested)) fields.courseId = requested;
  status.value = courses.value.length ? '' : 'Список курсов пока пуст.';
});

async function submit() {
  if (busy.value) return;
  attempted.value = true;
  saved.value = false;
  status.value = '';
  if (visibleErrors.value.length) return;
  busy.value = true;
  status.value = 'Отправляем заявку…';
  try {
    await schedule.enrollCourse({ ...fields });
    const courseId = fields.courseId;
    Object.assign(fields, initialFields, { courseId });
    attempted.value = false;
    saved.value = true;
    await router.push({ name: 'home', query: { enrolled: '1' } });
  } catch { status.value = 'Не удалось отправить заявку. Проверьте сервер и повторите попытку.'; }
  finally { busy.value = false; }
}
</script>
<template>
<form class="enrollment-form"
              id="enrollment-form" @submit.prevent="submit" novalidate
              action="#"
              method="post">

            <p class="enrollment-form__field">
                <label class="enrollment-form__label" for="course-id">Курс</label>
                <select class="enrollment-form__select" id="course-id" name="courseId" v-model="fields.courseId" required>
                    <option value="">Выберите курс</option>
                    <option v-for="course in courses" :key="course.id" :value="String(course.id)">{{ course.title }}</option>
                </select>
            </p>
            <ul v-if="attempted && visibleErrors.length" class="enrollment-form__errors" role="alert">
  <li v-for="error in visibleErrors" :key="error">{{ error }}</li>
</ul>
<p id="enrollment-status" role="status" class="enrollment-form__status" :class="{ 'enrollment-form__status_success': saved }" :aria-busy="busy">{{ status }}</p>

            <!-- Личные данные -->
            <fieldset class="enrollment-form__group">

                <legend class="enrollment-form__legend">
                    Личные данные
                </legend>

                <p class="enrollment-form__field">
                    <label class="enrollment-form__label"
                           for="fullname">
                        ФИО:
                    </label>

                    <input class="enrollment-form__input"
                           type="text"
                           id="fullname"
                           name="fullname" v-model.trim="fields.fullname"
                           required
                           minlength="5"
                           maxlength="100"
                           autocomplete="name"
                           placeholder="Иванов Иван Иванович">
                </p>

                <p class="enrollment-form__field">
                    <label class="enrollment-form__label"
                           for="email">
                        Email:
                    </label>

                    <input class="enrollment-form__input"
                           type="email"
                           id="email"
                           name="email" v-model.trim="fields.email"
                           required
                           autocomplete="email"
                           placeholder="you@example.com">
                </p>

                <p class="enrollment-form__field">
    <label class="enrollment-form__label"
           for="phone">
        Контактный телефон:
    </label>

    <input class="enrollment-form__input"
           type="tel"
           id="phone"
           name="phone" v-model.trim="fields.phone"
           required
           autocomplete="tel"
           pattern="\+7[0-9]{10}"
           placeholder="+79991234567"
           aria-describedby="phone-hint">

    <small class="enrollment-form__hint"
           id="phone-hint">
        Формат номера: +7 и 10 цифр,
        например +79991234567.
    </small>
</p>


            </fieldset>

            <!-- Уровень подготовки -->
            <fieldset class="enrollment-form__group">

                <legend class="enrollment-form__legend">
                    Уровень подготовки
                </legend>

                <p class="enrollment-form__choice">
                    <input class="enrollment-form__radio"
                           type="radio"
                           id="level-beginner"
                           name="level" v-model="fields.level"
                           value="beginner">

                    <label class="enrollment-form__choice-label"
                           for="level-beginner">
                        Начинающий
                    </label>
                </p>

                <p class="enrollment-form__choice">
                    <input class="enrollment-form__radio"
                           type="radio"
                           id="level-middle"
                           name="level" v-model="fields.level"
                           value="middle">

                    <label class="enrollment-form__choice-label"
                           for="level-middle">
                        Продолжающий
                    </label>
                </p>

                <p class="enrollment-form__choice">
                    <input class="enrollment-form__radio"
                           type="radio"
                           id="level-advanced"
                           name="level" v-model="fields.level"
                           value="advanced">

                    <label class="enrollment-form__choice-label"
                           for="level-advanced">
                        Продвинутый
                    </label>
                </p>

            </fieldset>

            <!-- Параметры обучения -->
            <fieldset class="enrollment-form__group">

                <legend class="enrollment-form__legend">
                    Параметры обучения
                </legend>

                <p class="enrollment-form__field">
                    <label class="enrollment-form__label"
                           for="schedule">
                        Предпочитаемое расписание:
                    </label>

                    <select class="enrollment-form__select"
                            id="schedule"
                            name="schedule" v-model="fields.schedule"
                            required>

                        <option value="">
                            — выберите —
                        </option>

                        <option value="morning">
                            Утро
                        </option>

                        <option value="evening">
                            Вечер
                        </option>

                        <option value="weekend">
                            Выходные
                        </option>

                    </select>
                </p>

                <p class="enrollment-form__field">
                    <label class="enrollment-form__label"
                           for="start-date">
                        Желаемая дата начала:
                    </label>

                    <input class="enrollment-form__input"
                           type="date"
                           id="start-date"
                           name="start_date" v-model="fields.start_date"
                           required>
                </p>

                <p class="enrollment-form__field">
                    <label class="enrollment-form__label"
                           for="weeks">
                        Длительность обучения (недель):
                    </label>

                    <input class="enrollment-form__input"
                           type="number"
                           id="weeks"
                           name="weeks" v-model.number="fields.weeks"
                           min="1"
                           max="52"

                           required>
                </p>

            </fieldset>

            <!-- Дополнительная информация -->
            <fieldset class="enrollment-form__group">

                <legend class="enrollment-form__legend">
                    Дополнительная информация
                </legend>

                <p class="enrollment-form__field">
                    <label class="enrollment-form__label"
                           for="comment">
                        Комментарий:
                    </label>

                    <textarea class="enrollment-form__textarea"
                              id="comment"
                              name="comment" v-model.trim="fields.comment"
                              rows="4"
                              maxlength="500"
                              placeholder="Ваши пожелания или вопросы"></textarea>
                </p>

                <p class="enrollment-form__choice">
                    <input class="enrollment-form__checkbox"
                           type="checkbox"
                           id="agree"
                           name="agree" v-model="fields.agree"
                           required>

                    <label class="enrollment-form__choice-label"
                           for="agree">
                        Согласен с обработкой
                        персональных данных
                    </label>
                </p>

            </fieldset>

            <!-- Отправка формы -->
            <p class="enrollment-form__actions">

                <button
                    class="enrollment-form__submit button button_primary"
                    type="submit" :disabled="busy || !courses.length">
                    Отправить заявку
                </button>

            </p>

        </form>
</template>
<style scoped>
.enrollment-form__errors { color: #8a2332; padding: .75rem 2rem; background: #fff0f2; border-radius: .5rem; }
.enrollment-form__status:not(:empty) { margin:.75rem 0; padding:.75rem 1rem; border-radius:.65rem; background:#edf0ff; color:#343984; }
.enrollment-form__status_success:not(:empty) { background:#e1f5e9; color:#1d6040; }
</style>
