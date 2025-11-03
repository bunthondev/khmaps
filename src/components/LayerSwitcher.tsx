import React, { useState, useEffect } from 'react';
import { MapLayer } from '../constants/mapLayers';

type MapLayerType = keyof typeof MapLayer;

interface LayerSwitcherProps {
	selectedLayer: MapLayerType;
	onLayerChange: (layer: MapLayerType) => void;
}

const layerPreviews: Record<MapLayerType, string> = {
	Default: '/images/default.png',
	Roadmap: '/images/roadmap.png',
	Satellite: '/images/setellite.png',
	Hybrid: '/images/hybrid.png',
};

export function LayerSwitcher({
	selectedLayer,
	onLayerChange,
}: LayerSwitcherProps) {
	const [isExpanded, setIsExpanded] = useState(false);

	// Close when clicking outside
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (isExpanded) {
				const target = event.target as Element;
				if (!target.closest('[data-layer-control]')) {
					setIsExpanded(false);
				}
			}
		};

		if (isExpanded) {
			document.addEventListener('click', handleClickOutside);
			return () => document.removeEventListener('click', handleClickOutside);
		}
	}, [isExpanded]);

	const activeLayerData = (Object.keys(MapLayer) as MapLayerType[]).find(
		(key) => key === selectedLayer
	);
	const displayLayers = isExpanded
		? (Object.keys(MapLayer) as MapLayerType[])
		: activeLayerData
			? [activeLayerData]
			: (['Default'] as MapLayerType[]);

	if (!isExpanded) {
		// Collapsed state - show only active layer
		const activeLayer = selectedLayer;
		return (
			<div className='select-none' data-layer-control>
				<button
					onClick={(e) => {
						e.preventDefault();
						e.stopPropagation();
						setIsExpanded(true);
					}}
					className='flex flex-col items-center gap-1 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-2 min-w-[80px]'
					title='Show layer options'>
					<div className='w-[60px] h-[60px] overflow-hidden rounded-lg border border-gray-200'>
						<img
							src={layerPreviews[activeLayer]}
							alt={`${activeLayer} preview`}
							className='w-full h-full object-cover'
						/>
					</div>
					<div className='text-xs font-medium text-gray-700'>
						{activeLayer}
					</div>
				</button>
			</div>
		);
	}

	// Expanded state - show all layers
	return (
		<div
			className='flex items-center gap-1 bg-white rounded-xl shadow-lg p-1 select-none'
			data-layer-control>
			{(Object.keys(MapLayer) as MapLayerType[]).map((layerKey) => {
				const isSelected = selectedLayer === layerKey;

				return (
					<button
						key={layerKey}
						onClick={(e) => {
							e.stopPropagation();
							if (layerKey === selectedLayer) {
								// Clicking the active layer collapses the menu
								setIsExpanded(false);
							} else {
								// Clicking a different layer switches and collapses
								onLayerChange(layerKey);
								setIsExpanded(false);
							}
						}}
						className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all min-w-[80px] ${
							isSelected
								? 'bg-blue-600 text-white'
								: 'hover:bg-gray-100 text-gray-700'
						}`}
						title={
							isSelected
								? 'Close layer options'
								: `Switch to ${layerKey} view`
						}>
						<div
							className={`w-[60px] h-[60px] overflow-hidden rounded-md border-2 ${
								isSelected ? 'border-white' : 'border-gray-200'
							}`}>
							<img
								src={layerPreviews[layerKey]}
								alt={`${layerKey} preview`}
								className='w-full h-full object-cover'
							/>
						</div>
						<div className='text-xs font-medium'>{layerKey}</div>
					</button>
				);
			})}
		</div>
	);
}
