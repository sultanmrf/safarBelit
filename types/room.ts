// types/room.ts
export interface Room {
  id: number;
  hotelId: number;
  title: string;
  type: RoomType;
  thumbnail: string;
  price: number;
  discountedPrice?: number;
  bedCount: number;
  capacity: number;
  size?: number;
  amenities: string[];
  isAvailable: boolean;
}

export type RoomType =
  | "single"
  | "double"
  | "twin"
  | "suite"
  | "family"
  | "presidential";

export const ROOM_TYPE_LABELS: Record<RoomType, string> = {
  single: "تک نفره",
  double: "دو نفره",
  twin: "دو تخته",
  suite: "سوئیت",
  family: "خانوادگی",
  presidential: "رئیس‌جمهوری",
};
