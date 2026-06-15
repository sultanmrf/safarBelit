// composables/useHotelRooms.ts
import { useHotelRoomsRepository } from '~~/repositories/hotelRooms.repository'
import { useDelayedLoader } from '~/composables/useDelayedLoader'
import type { Room } from '~~/types/room'

export const useHotelRooms = () => {
  const repo = useHotelRoomsRepository()
  const loader = useDelayedLoader(100)

  const rooms = ref<Room[]>([])
  const error = ref<string | null>(null)

  const fetchRoomsBySlug = async (slug: string) => {
    error.value = null

    try {
      const data = await loader.run(() => repo.getBySlug(slug))
      rooms.value = data ?? []
    } catch (err: any) {
      rooms.value = []
      error.value = err?.message ?? 'خطا در دریافت اتاق‌ها'
    }
  }

  return {
    rooms,
    pending: loader.pending,
    error,
    fetchRoomsBySlug, 
  }
}
