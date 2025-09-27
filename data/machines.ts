import { MachineId, ResourceType, MachineData } from '../types';
import { 
    MayonnaiseMakerIcon, CreameryIcon, DehydratorIcon, LoomIcon, CheesePressIcon, FermenterIcon 
} from './icons';

export const MACHINE_DATA: Record<MachineId, MachineData> = {
    [MachineId.MayonnaiseMaker]: {
        name: 'Mayonnaise Maker',
        icon: MayonnaiseMakerIcon,
        description: 'Turns eggs into delicious mayonnaise.',
        baseCost: 500,
        costGrowth: 1.8,
        consumes: ResourceType.Egg,
        produces: ResourceType.Mayonnaise,
        baseProductionRate: 1, // 1 mayo per second per level
    },
    [MachineId.Creamery]: {
        name: 'Creamery',
        icon: CreameryIcon,
        description: 'Separates milk into valuable cream.',
        baseCost: 2500,
        costGrowth: 1.9,
        consumes: ResourceType.Milk,
        produces: ResourceType.Cream,
        baseProductionRate: 0.5,
    },
    [MachineId.Dehydrator]: {
        name: 'Dehydrator',
        icon: DehydratorIcon,
        description: 'Cures bacon into long-lasting jerky.',
        baseCost: 5000,
        costGrowth: 2.0,
        consumes: ResourceType.Bacon,
        produces: ResourceType.Jerky,
        baseProductionRate: 0.25,
    },
    [MachineId.Loom]: {
        name: 'Loom',
        icon: LoomIcon,
        description: 'Weaves wool into warm sweaters.',
        baseCost: 10000,
        costGrowth: 2.1,
        consumes: ResourceType.Wool,
        produces: ResourceType.Sweater,
        baseProductionRate: 0.1,
    },
    [MachineId.CheesePress]: {
        name: 'Cheese Press',
        icon: CheesePressIcon,
        description: 'Ages goat milk into artisanal cheese.',
        baseCost: 7500,
        costGrowth: 2.0,
        consumes: ResourceType.GoatMilk,
        produces: ResourceType.Cheese,
        baseProductionRate: 0.15,
    },
    [MachineId.Fermenter]: {
        name: 'Fermenter',
        icon: FermenterIcon,
        description: 'Brews honey into sweet mead.',
        baseCost: 1000,
        costGrowth: 1.7,
        consumes: ResourceType.Honey,
        produces: ResourceType.Mead,
        baseProductionRate: 2,
    },
};