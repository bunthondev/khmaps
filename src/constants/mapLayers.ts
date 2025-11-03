export const MapLayer = {
	Default: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
	Roadmap:
		'https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&size=256&scale=2',
	Satellite:
		'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}&size=256&scale=2',
	Hybrid: 'https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&size=256&scale=2',
};

export type MapLayerType = keyof typeof MapLayer;
