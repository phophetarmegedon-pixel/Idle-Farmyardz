
import React from 'react';
import { ResourceType, ResourceData } from '../types';
import { 
    EggIcon, MilkIcon, BaconIcon, WoolIcon, GoatMilkIcon, HoneyIcon,
    MayonnaiseIcon, CreamIcon, JerkyIcon, SweaterIcon, CheeseIcon, MeadIcon
} from './icons';

export const RESOURCE_DATA: Record<ResourceType, ResourceData> = {
    // Raw Goods
    [ResourceType.Egg]: { name: 'Egg', icon: EggIcon, basePrice: 1 },
    [ResourceType.Milk]: { name: 'Milk', icon: MilkIcon, basePrice: 5 },
    [ResourceType.Bacon]: { name: 'Bacon', icon: BaconIcon, basePrice: 10 },
    [ResourceType.Wool]: { name: 'Wool', icon: WoolIcon, basePrice: 20 },
    [ResourceType.GoatMilk]: { name: 'Goat Milk', icon: GoatMilkIcon, basePrice: 15 },
    [ResourceType.Honey]: { name: 'Honey', icon: HoneyIcon, basePrice: 0.5 },
    
    // Processed Goods
    [ResourceType.Mayonnaise]: { name: 'Mayonnaise', icon: MayonnaiseIcon, basePrice: 5, processedFrom: ResourceType.Egg },
    [ResourceType.Cream]: { name: 'Cream', icon: CreamIcon, basePrice: 15, processedFrom: ResourceType.Milk },
    [ResourceType.Jerky]: { name: 'Jerky', icon: JerkyIcon, basePrice: 30, processedFrom: ResourceType.Bacon },
    [ResourceType.Sweater]: { name: 'Sweater', icon: SweaterIcon, basePrice: 50, processedFrom: ResourceType.Wool },
    [ResourceType.Cheese]: { name: 'Cheese', icon: CheeseIcon, basePrice: 40, processedFrom: ResourceType.GoatMilk },
    [ResourceType.Mead]: { name: 'Mead', icon: MeadIcon, basePrice: 3, processedFrom: ResourceType.Honey },
};
