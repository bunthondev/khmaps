import React from 'react';
import { useMap } from 'react-leaflet';

export function ZoomControls() {
	const map = useMap();

	const handleZoomIn = () => {
		map.zoomIn();
	};

	const handleZoomOut = () => {
		map.zoomOut();
	};

	return (
		<div className='flex flex-col shadow-lg'>
			<button
				onClick={handleZoomIn}
				className='cursor-pointer rounded-lg rounded-b-none border-b border-gray-200 bg-white/90 p-[10px] shadow-lg transition-colors hover:bg-white hover:shadow-xl'
				title='Zoom in'
				type='button'>
				<svg
					className='h-4 w-4 text-black'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M12 4v16m8-8H4'
					/>
				</svg>
			</button>
			<button
				onClick={handleZoomOut}
				className='cursor-pointer rounded-lg rounded-t-none border-gray-200 bg-white/90 p-[10px] shadow-lg transition-colors hover:bg-white hover:shadow-xl'
				title='Zoom out'
				type='button'>
				<svg
					className='h-4 w-4 text-black'
					fill='none'
					stroke='currentColor'
					viewBox='0 0 24 24'>
					<path
						strokeLinecap='round'
						strokeLinejoin='round'
						strokeWidth={2}
						d='M20 12H4'
					/>
				</svg>
			</button>
		</div>
	);
}
