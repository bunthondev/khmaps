import React from 'react';
import { Marker, Circle } from 'react-leaflet';
import L from 'leaflet';
import type { Coordinates } from '../types';

interface LocationMarkerProps {
	position: Coordinates;
}

// Create a custom icon for current location
const currentLocationIcon = new L.DivIcon({
	className: 'current-location-marker',
	html: `
		<div style="position: relative; width: 20px; height: 20px;">
			<div style="
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				width: 16px;
				height: 16px;
				background: #4285f4;
				border: 3px solid white;
				border-radius: 50%;
				box-shadow: 0 2px 6px rgba(0,0,0,0.3);
			"></div>
		</div>
	`,
	iconSize: [20, 20],
	iconAnchor: [10, 10],
});

export function LocationMarker({ position }: LocationMarkerProps) {
	return (
		<>
			{/* Accuracy circle */}
			<Circle
				center={position}
				radius={50}
				pathOptions={{
					fillColor: '#4285f4',
					fillOpacity: 0.1,
					color: '#4285f4',
					weight: 1,
					opacity: 0.3,
				}}
			/>
			{/* Current location marker */}
			<Marker position={position} icon={currentLocationIcon} />
		</>
	);
}
