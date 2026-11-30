import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import CatalogView from '../views/CatalogView.vue';
import DetailView from '../views/DetailView.vue';
import CollectionView from '../views/CollectionView.vue';
import CheckoutView from '../views/CheckoutView.vue';
import NotFoundView from '../views/NotFoundView.vue';

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', alias: '/index.html', name: 'home', component: HomeView },
    { path: '/catalog', alias: '/catalog.html', name: 'catalog', component: CatalogView },
    { path: '/course/:id', alias: '/item/:id', name: 'detail', component: DetailView },
    { path: '/collection', alias: '/collection.html', name: 'collection', component: CollectionView },
    { path: '/checkout', alias: '/checkout.html', name: 'checkout', component: CheckoutView },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
  ],
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 };
  }
});
