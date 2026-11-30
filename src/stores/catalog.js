import { defineStore } from 'pinia';
import { getCourses } from '../api.js';
import { courses } from '../../db.json';

export const useCatalogStore = defineStore('catalog', {
  state: () => ({ items: courses, isLoading: false, error: '', loaded: false }),
  getters: {
    getById: state => id => state.items.find(item => String(item.id) === String(id))
  },
  actions: {
    async load() {
      if (this.loaded || this.isLoading) return;
      this.isLoading = true;
      this.error = '';
      try {
        const certificates = new Map(courses.map(item => [String(item.id), item.hasCertificate]));
        this.items = (await getCourses()).map(item => ({
          ...item, hasCertificate: item.hasCertificate ?? certificates.get(String(item.id)) ?? false
        }));
        this.loaded = true;
      } catch {
        this.error = 'Сервер недоступен. Показан исходный каталог.';
      } finally {
        this.isLoading = false;
      }
    }
  }
});
