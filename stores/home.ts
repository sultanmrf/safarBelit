import { defineStore } from 'pinia';
import type { CityCard } from "~~/types/cities"
import type {Tour} from "~~/types/tour"
import type {Hotel} from "~~/types/hotel"
import type {Villa} from "~~/types/villa"
import type {Blog} from "~~/types/Blog"

export const useHomeStore = defineStore('home', {

  state: () => ({
    cities: [] as CityCard[],
    banners: [] as any[], 
    popularTours: [] as Tour[],
    popularHotels: [] as Hotel[],
    popularvilla: [] as Villa[],
    blog: [] as Blog[],
  }),
  
  actions: {
    setCities(data: CityCard[]) {
      this.cities = data;
    },
    setTours(data: Tour[]) {
      this.popularTours = data;
    },
    setHotels(data: Hotel[]) {
      this.popularHotels = data;
    },
    setVilla(data: Villa[]) {
      this.popularvilla = data;
    },
    setBlog(data: Blog[]) {
      this.blog = data;
    },
  }
});
