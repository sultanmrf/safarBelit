import type {BaseEntity} from "@types/base"

export interface Villa extends BaseEntity {
  location: string; 
  rooms: number; 
  capacity: number; 
  hasPool: boolean;
  area: number; 
}
