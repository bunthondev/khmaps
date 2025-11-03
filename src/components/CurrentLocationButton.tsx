import React, { useState } from 'react';
import { useMap } from 'react-leaflet';
import type { Coordinates } from '../types';

interface CurrentLocationButtonProps {
	onLocationFound?: (coords: Coordinates) => void;
}

export function CurrentLocationButton({
	onLocationFound,
}: CurrentLocationButtonProps) {
	const map = useMap();
	const [isLocating, setIsLocating] = useState(false);

	const handleGetLocation = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();

		if (!navigator.geolocation) {
			alert('Geolocation is not supported by your browser');
			return;
		}

		setIsLocating(true);

		navigator.geolocation.getCurrentPosition(
			(position) => {
				const coords: Coordinates = [
					position.coords.latitude,
					position.coords.longitude,
				];
				map.setView(coords, 15, { animate: true });
				onLocationFound?.(coords);
				setIsLocating(false);
			},
			(error) => {
				console.error('Error getting location:', error);
				alert('Unable to get your location');
				setIsLocating(false);
			}
		);
	};

	return (
		<button
			onClick={handleGetLocation}
			disabled={isLocating}
			className='pointer-events-auto cursor-pointer rounded-lg bg-white p-2 pb-[9px] shadow-lg hover:bg-gray-50 hover:shadow-xl disabled:opacity-50'
			title='Center on my location'
			type='button'>
			{isLocating ? (
				<svg
					className='h-5 w-5 text-gray-700 animate-spin'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'>
					<circle cx='12' cy='12' r='9' opacity='0.25' strokeWidth='2' />
					<path
						d='M12 3a9 9 0 0 1 9 9'
						strokeLinecap='round'
						strokeWidth='2'
					/>
				</svg>
			) : (
				<svg
					className='h-5 w-5 text-gray-700'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
					/>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
					/>
				</svg>
			)}
		</button>
	);
}
