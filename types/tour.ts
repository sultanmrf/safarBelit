import type {BaseEntity} from "~~/types/base"

export interface Tour extends BaseEntity {
  duration: string; 
  startDate: string;
  departureCity: string;
  destinationCity: string;
  transportType: 'bus' | 'plane' | 'train';
  includedServices: string[]; 
}
