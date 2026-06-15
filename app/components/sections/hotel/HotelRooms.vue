<template>
  <section class="hotel-rooms bg-white rounded-2xl p-4 shadow-sm">
    
    <h2 class="hotel-rooms__title text-base font-bold text-gray-800 mb-4">انتخاب اتاق</h2>

    <div class="hotel-rooms__list flex flex-col gap-3">
      <div
        v-for="room in rooms"
        :key="room.id"
        class="hotel-rooms__card border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition"
      >
        <div class="hotel-rooms__card-inner flex flex-col sm:flex-row">
          
          <div class="hotel-rooms__img-wrap w-full sm:w-36 shrink-0">
            <img
              :src="room.image || '/placeholder-room.jpg'"
              :alt="room.name"
              class="hotel-rooms__img w-full h-36 sm:h-full object-cover"
            />
          </div>

          <div class="hotel-rooms__details flex flex-col justify-between p-3 flex-1">
            <div>
              <h3 class="hotel-rooms__room-name text-sm font-semibold text-gray-800">{{ room.name }}</h3>
              <div class="hotel-rooms__features flex flex-wrap gap-2 mt-2">
                <span
                  v-for="feature in room.features"
                  :key="feature"
                  class="hotel-rooms__feature-tag text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full"
                >
                  {{ feature }}
                </span>
              </div>
            </div>
            <div class="hotel-rooms__footer flex items-center justify-between mt-3">
              <div class="hotel-rooms__price-block">
                <span class="hotel-rooms__price text-primary-600 font-bold text-base">
                  {{ formatPrice(room.price) }}
                </span>
                <span class="text-gray-400 text-xs"> تومان / شب</span>
              </div>
              <UButton size="sm" color="primary" variant="solid" class="hotel-rooms__book-btn">
                رزرو
              </UButton>
            </div>
          </div>

        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import type { Room } from '~~/types/hotel'
defineProps<{ rooms: Room[] }>()

const formatPrice = (n: number) => n.toLocaleString('fa-IR')
</script>
