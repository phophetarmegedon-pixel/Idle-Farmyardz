import React from 'react';
import { BuildingId, BuildingData } from '../types';
import { CoopIcon, BarnIcon, PigstyIcon, SheepfoldIcon, GoatPenIcon, ApiaryIcon } from './icons';

export const BUILDING_DATA: Record<BuildingId, BuildingData> = {
    [BuildingId.Coop]: { name: 'Chicken Coop', icon: CoopIcon, description: 'Houses Chickens and Roosters.', baseCost: 50, costGrowth: 1.5, capacityIncrease: 10 },
    [BuildingId.Barn]: { name: 'Barn', icon: BarnIcon, description: 'Houses Cows and Bulls.', baseCost: 500, costGrowth: 1.6, capacityIncrease: 5 },
    [BuildingId.Pigsty]: { name: 'Pigsty', icon: PigstyIcon, description: 'Houses Pigs and Boars.', baseCost: 1000, costGrowth: 1.7, capacityIncrease: 5 },
    [BuildingId.Sheepfold]: { name: 'Sheepfold', icon: SheepfoldIcon, description: 'Houses Sheep and Rams.', baseCost: 2000, costGrowth: 1.8, capacityIncrease: 5 },
    [BuildingId.GoatPen]: { name: 'Goat Pen', icon: GoatPenIcon, description: 'Houses Goats and Billy Goats.', baseCost: 1500, costGrowth: 1.75, capacityIncrease: 5 },
    [BuildingId.Apiary]: { name: 'Apiary', icon: ApiaryIcon, description: 'Houses Bees and Queen Bees.', baseCost: 250, costGrowth: 1.4, capacityIncrease: 50 },
};