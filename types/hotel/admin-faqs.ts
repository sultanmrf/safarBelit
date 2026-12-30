export interface HotelCustomFaqPayload {
  question: string;
  answer: string;
  is_active: boolean;
  sort_order: number;
}

export interface HotelCustomFaq extends HotelCustomFaqPayload {
  id: number;
  created_at: string | null;
  updated_at: string | null;
}

export interface HotelCustomFaqsListResponse {
  data: {
    custom_items: HotelCustomFaq[];
  };
  message: string;
}

export interface HotelCustomFaqResponse {
  data: HotelCustomFaq;
  message: string;
}

export interface HotelCustomFaqDeleteResponse {
  data: unknown;
  message: string;
}
