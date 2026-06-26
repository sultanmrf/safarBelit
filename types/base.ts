export interface BaseEntity {
  id?: number
  title: string
  slug: string
  thumbnail: string
  types: string
  gallery?: string[]
  price: number
  discountPrice?: number
  rating: number
  reviewCount: number
  city: string
}