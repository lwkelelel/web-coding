<script setup>
import { ref } from 'vue';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import HomePage from './pages/HomePage.vue';
import CatalogPage from './pages/CatalogPage.vue';
import DetailPage from './pages/DetailPage.vue';
import CheckoutPage from './pages/CheckoutPage.vue';
import CollectionPage from './pages/CollectionPage.vue';
import { courses } from '../db.json';

const name = location.pathname.split('/').pop() || 'index.html';
const pages = {
  'index.html': HomePage, 'catalog.html': CatalogPage, 'detail.html': DetailPage,
  'checkout.html': CheckoutPage, 'collection.html': CollectionPage
};
const page = pages[name] || HomePage;
const totals = ref(null);
const course = new URLSearchParams(location.search).get('course');
const checkout = name === 'detail.html' && course
  ? 'checkout.html?course=' + encodeURIComponent(course) : 'checkout.html';
</script>

<template>
  <AppHeader :page="name" :checkout="checkout" :totals="totals" />
  <CatalogPage v-if="page === CatalogPage" :items="courses" @update-totals="totals = $event" />
  <component v-else :is="page" />
  <AppFooter />
</template>
