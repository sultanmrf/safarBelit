export interface Comment {
  id: number;
  commentable_id: number;
  commentable_type: "hotel" | "article";
  replay_id:  number | null;
  first_name: string;
  last_name: string;
  phone: number;
  text: string;
  rating: number | null;
  status: 'pending' | 'approved' | 'rejected';
}
