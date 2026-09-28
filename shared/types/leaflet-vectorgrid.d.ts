import "leaflet";

declare module "leaflet" {
  interface VectorGridProtobufOptions extends GridLayerOptions {
    vectorTileLayerStyles?: Record<string, PathOptions | ((properties: Record<string, unknown>, zoom: number) => PathOptions)>;
    interactive?: boolean;
    rendererFactory?: unknown;
    subdomains?: string | string[];
  }

  namespace vectorGrid {
    function protobuf(url: string, options?: VectorGridProtobufOptions): GridLayer;
  }

  namespace canvas {
    function tile(...args: unknown[]): unknown;
  }
}
