import { defineStore } from 'pinia';
import type { CityCard } from "~~/types/cities"
import type {Tour} from "~~/types/tour"
import type { LegacyHotel } from "~~/types/legacy-hotel";
import type {Villa} from "~~/types/villa"
import type {Blog} from "~~/types/Blog"

export const useHomeStore = defineStore('home', {

  state: () => ({
    cities: [] as CityCard[],
    banners: [] as any[], 
    popularTours: [] as Tour[],
    popularHotels: [] as LegacyHotel[],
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
    setHotels(data: LegacyHotel[]) {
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
