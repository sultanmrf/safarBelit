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
  single: "یک تخته",
  double: "دو تخته",
  twin: "دو تخته تویین",
  triple: "سه تخته",
  quad: "چهار تخته",
  five: "پنچ تخته",
  six: "شش تخته",
  seven: "هفت تخته",
  connect: "اتاق کانکت",
  suite: "سوئیت",
};
