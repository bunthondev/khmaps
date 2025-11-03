import React, { useEffect, Children } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import type { Coordinates } from '../types';
import 'leaflet/dist/leaflet.css';
import { createPortal } from 'react-dom';

interface MapViewProps {
	center: Coordinates;
	zoom?: number;
	tileUrl: string;
	subdomains?: string[];
	attribution?: string;
	children?: React.ReactNode;
}

function MapUpdater({ center }: { center: Coordinates }) {
	const map = useMap();

	useEffect(() => {
		map.setView(center, map.getZoom());
	}, [center, map]);

	return null;
}

interface ControlItem {
	component: React.ReactNode;
	position: 'zoom' | 'location';
}

function MapControls({ children }: { children?: React.ReactNode }) {
	const map = useMap();
	const childrenArray = Children.toArray(children);

	// Filter out Leaflet components (like Marker, Circle) and only position UI controls
	const uiControls: ControlItem[] = [];
	const leafletComponents: React.ReactNode[] = [];

	childrenArray.forEach((child) => {
		if (React.isValidElement(child)) {
			const childType = child.type;
			// Check if it's a UI control component (has displayName or specific names)
			const componentName =
				typeof childType === 'function'
					? (childType as any).name || ''
					: '';

			if (componentName === 'ZoomControls') {
				uiControls.push({ component: child, position: 'zoom' });
			} else if (componentName === 'CurrentLocationButton') {
				uiControls.push({ component: child, position: 'location' });
			} else {
				// Leaflet components like Marker, Circle, etc.
				leafletComponents.push(child);
			}
		}
	});

	return (
		<>
			{/* Render Leaflet components normally */}
			{leafletComponents}

			{/* Render UI controls with portal positioning */}
			{uiControls.map((control, index) => {
				const container = document.createElement('div');
				container.style.position = 'absolute';

				if (control.position === 'zoom') {
					// Zoom controls - bottom right
					container.style.right = '16px';
					container.style.bottom = '24px';
				} else if (control.position === 'location') {
					// Current location - bottom right, above zoom
					container.style.right = '16px';
					container.style.bottom = '110px';
				}

				container.style.zIndex = '1000';
				map.getContainer().appendChild(container);

				return createPortal(control.component, container, `control-${index}`);
			})}
		</>
	);
}

export default function MapView({
	center,
	zoom = 13,
	tileUrl,
	subdomains = ['a', 'b', 'c'],
	attribution = '&copy; Map Data',
	children,
}: MapViewProps) {
	return (
		<MapContainer
			center={center}
			zoom={zoom}
			className='w-full h-full'
			zoomControl={false}>
			<TileLayer
				url={tileUrl}
				attribution={attribution}
				subdomains={subdomains}
			/>
			<MapUpdater center={center} />
			{children && <MapControls>{children}</MapControls>}
		</MapContainer>
	);
}
