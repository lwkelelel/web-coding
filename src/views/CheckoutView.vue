<script setup>
import CheckoutForm from '../components/CheckoutForm.vue';
</script>
<template>
<main class="page__main content">

        <h1 class="content__title">
            Запись на курс
        </h1>

        <p class="content__text">
            Заполните форму ниже, чтобы оставить
            заявку на обучение в EduPlatform.
        </p>

        <!-- Форма записи -->
        <CheckoutForm />

    </main>

    <!-- Боковая панель -->
    <aside class="page__sidebar sidebar"
           aria-label="Информация о записи на курс">

        <section class="sidebar__section">

            <h2 class="sidebar__title">
                Как записаться?
            </h2>

            <ol class="sidebar__list">
                <li class="sidebar__item">
                    Заполните личные данные.
                </li>

                <li class="sidebar__item">
                    Выберите уровень подготовки.
                </li>

                <li class="sidebar__item">
                    Укажите удобное расписание.
                </li>

                <li class="sidebar__item">
                    Отправьте заявку.
                </li>
            </ol>

        </section>

        <section class="sidebar__section">

            <h2 class="sidebar__title">
                Преимущества обучения
            </h2>

            <ul class="sidebar__list">
                <li class="sidebar__item">
                    Онлайн-формат
                </li>

                <li class="sidebar__item">
                    Практические задания
                </li>

                <li class="sidebar__item">
                    Поддержка наставника
                </li>
            </ul>

        </section>

        <section class="sidebar__section">

            <h2 class="sidebar__title">
                Нужна помощь?
            </h2>

            <p class="sidebar__text">
                По вопросам обучения обращайтесь:
            </p>

            <a class="sidebar__contact"
               href="mailto:info@eduplatform.example">
                info@eduplatform.example
            </a>

        </section>

    </aside>
</template>
