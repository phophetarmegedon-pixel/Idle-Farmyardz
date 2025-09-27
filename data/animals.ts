import React from 'react';
import { AnimalType, BuildingId, ResourceType, AnimalData } from '../types';
import {
    ChickenIcon, RoosterIcon, CowIcon, BullIcon, PigIcon, BoarIcon, SheepIcon,
    RamIcon, GoatIcon, BillyGoatIcon, BeeIcon, QueenBeeIcon
} from './icons';

export const ANIMAL_DATA: Record<AnimalType, AnimalData> = {
    [AnimalType.Chicken]: { name: 'Chicken', icon: ChickenIcon, baseCost: 10, costGrowth: 1.1, baseProduction: 0.5, produces: { type: 'resource', id: ResourceType.Egg }, building: BuildingId.Coop },
    [AnimalType.Rooster]: { name: 'Rooster', icon: RoosterIcon, baseCost: 100, costGrowth: 1.5, baseProduction: 0.02, produces: { type: 'animal', id: AnimalType.Chicken }, building: BuildingId.Coop, isMale: true },
    [AnimalType.Cow]: { name: 'Cow', icon: CowIcon, baseCost: 250, costGrowth: 1.12, baseProduction: 0.2, produces: { type: 'resource', id: ResourceType.Milk }, building: BuildingId.Barn },
    [AnimalType.Bull]: { name: 'Bull', icon: BullIcon, baseCost: 2500, costGrowth: 1.6, baseProduction: 0.01, produces: { type: 'animal', id: AnimalType.Cow }, building: BuildingId.Barn, isMale: true },
    [AnimalType.Pig]: { name: 'Pig', icon: PigIcon, baseCost: 500, costGrowth: 1.15, baseProduction: 0.1, produces: { type: 'resource', id: ResourceType.Bacon }, building: BuildingId.Pigsty },
    [AnimalType.Boar]: { name: 'Boar', icon: BoarIcon, baseCost: 5000, costGrowth: 1.7, baseProduction: 0.005, produces: { type: 'animal', id: AnimalType.Pig }, building: BuildingId.Pigsty, isMale: true },
    [AnimalType.Sheep]: { name: 'Sheep', icon: SheepIcon, baseCost: 1000, costGrowth: 1.18, baseProduction: 0.05, produces: { type: 'resource', id: ResourceType.Wool }, building: BuildingId.Sheepfold },
    [AnimalType.Ram]: { name: 'Ram', icon: RamIcon, baseCost: 10000, costGrowth: 1.8, baseProduction: 0.002, produces: { type: 'animal', id: AnimalType.Sheep }, building: BuildingId.Sheepfold, isMale: true },
    [AnimalType.Goat]: { name: 'Goat', icon: GoatIcon, baseCost: 750, costGrowth: 1.16, baseProduction: 0.08, produces: { type: 'resource', id: ResourceType.GoatMilk }, building: BuildingId.GoatPen },
    [AnimalType.BillyGoat]: { name: 'Billy Goat', icon: BillyGoatIcon, baseCost: 7500, costGrowth: 1.75, baseProduction: 0.004, produces: { type: 'animal', id: AnimalType.Goat }, building: BuildingId.GoatPen, isMale: true },
    [AnimalType.Bee]: { name: 'Bee', icon: BeeIcon, baseCost: 20, costGrowth: 1.08, baseProduction: 1, produces: { type: 'resource', id: ResourceType.Honey }, building: BuildingId.Apiary },
    [AnimalType.QueenBee]: { name: 'Queen Bee', icon: QueenBeeIcon, baseCost: 2000, costGrowth: 2.0, baseProduction: 0.1, produces: { type: 'animal', id: AnimalType.Bee }, building: BuildingId.Apiary, isMale: true },
};