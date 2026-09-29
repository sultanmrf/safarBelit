export interface MapHotelMarker {
  name: string;
  lat: number;
  lng: number;
}

export type VectorTileStatus = "disabled" | "loading" | "loaded" | "empty" | "error";
