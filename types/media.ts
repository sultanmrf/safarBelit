export interface MediaResource {
  id: number;
  name: string;
  mime_type: string;
  size: number;
  url: string;
}

export interface MediaMutationResponse {
  data: MediaResource;
  message: string;
}

export interface MediaDeleteResponse {
  data: Record<string, never>;
  message: string;
}