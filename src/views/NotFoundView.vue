<template>
  <main class="page__main content">
    <section class="content__section section missing-page">
      <h1 class="content__title">404. Страница не найдена</h1>
      <p class="content__text">Проверь адрес или выбери, куда перейти.</p>
      <div class="missing-page__actions">
        <RouterLink class="button button_primary" to="/">Вернуться на главную</RouterLink>
        <RouterLink class="button" to="/catalog">Открыть каталог</RouterLink>
      </div>
    </section>
  </main>
</template>

<style scoped>
.missing-page { padding-block: clamp(1.5rem, 5vw, 3rem); background: #f5f6ff; }
.missing-page__actions { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1rem; }
</style>
