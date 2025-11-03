export type Coordinates = [number, number];

export type MapLayerType = 'Default' | 'Roadmap' | 'Satellite' | 'Hybrid';

export interface MapLayerConfig {
  Default: string;
  Roadmap: string;
  Satellite: string;
  Hybrid: string;
}
