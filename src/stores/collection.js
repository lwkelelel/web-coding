import { defineStore } from 'pinia';
import { createEnrollment, getEnrollments } from '../api.js';
import { readList } from '../storage.js';
import { useCatalogStore } from './catalog.js';

const favoriteKey = 'eduPlatform.favorites';

export const useScheduleStore = defineStore('schedule', {
  state: () => ({
    favorites: [...new Set(readList(favoriteKey).map(String))],
    enrollments: readList('eduPlatform.enrollments').filter(Boolean),
    selectedCourseId: '',
    isLoading: false,
    error: '',
    storageError: ''
  }),
  getters: {
    selectedCourses: state => {
      const catalog = useCatalogStore();
      return state.favorites.map(catalog.getById).filter(Boolean);
    },
    count() { return this.selectedCourses.length; },
    totalPrice() { return this.selectedCourses.reduce((total, course) => total + course.price, 0); },
    totalHours() { return this.selectedCourses.reduce((total, course) => total + course.hours, 0); }
  },
  actions: {
    toggleFavorite(id) {
      id = String(id);
      if (this.favorites.includes(id)) this.removeFavorite(id);
      else if (useCatalogStore().getById(id)) this.favorites.push(id);
    },
    removeFavorite(id) {
      this.favorites = this.favorites.filter(value => value !== String(id));
    },
    clearFavorites() { this.favorites = []; },
    selectCourse(id) { this.selectedCourseId = String(id ?? ''); },
    async loadEnrollments() {
      if (this.isLoading) return;
      this.isLoading = true;
      this.error = '';
      try {
        this.enrollments = [...readList('eduPlatform.enrollments'), ...await getEnrollments()].filter(Boolean);
      } catch {
        this.error = 'Не удалось обновить заявки. Проверьте подключение к серверу.';
      } finally {
        this.isLoading = false;
      }
    },
    async enrollCourse(fields) {
      const record = await createEnrollment(fields);
      if (!this.enrollments.some(item => record.id != null && item.id === record.id)) {
        this.enrollments.push(record);
      }
      this.selectCourse('');
      return record;
    }
  }
});

export function persistSchedule(store) {
  let last = JSON.stringify(store.favorites);
  store.$subscribe((_, state) => {
    const next = JSON.stringify(state.favorites);
    if (next === last) return;
    last = next;
    try {
      localStorage.setItem(favoriteKey, next);
      store.storageError = '';
    } catch {
      store.storageError = 'Не удалось сохранить избранное.';
    }
  }, { detached: true });
}
