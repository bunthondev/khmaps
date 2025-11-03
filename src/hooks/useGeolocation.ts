import { useState, useEffect } from 'react';
import type { Coordinates } from '../types';

interface UseGeolocationOptions {
	fallback: Coordinates;
}

export function useGeolocation({ fallback }: UseGeolocationOptions) {
	const [position, setPosition] = useState<Coordinates | null>(null);
	const [error, setError] = useState<GeolocationPositionError | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!navigator.geolocation) {
			setPosition(fallback);
			setLoading(false);
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(pos) => {
				setPosition([pos.coords.latitude, pos.coords.longitude]);
				setLoading(false);
			},
			(err) => {
				console.error('Error getting location:', err);
				setError(err);
				setPosition(fallback);
				setLoading(false);
			}
		);
	}, []);

	return { position, error, loading };
}
