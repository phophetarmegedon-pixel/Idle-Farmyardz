
import { UpgradeId, UpgradeCategory, UpgradeData, AnimalType, ResourceType } from '../types';
// FIX: Import RoosterIcon to be used in the Incubator upgrade.
import {
    FeedBagIcon, AutoFeederIcon, MilkingPailIcon, ShearsIcon, SaltShakerIcon, ArtisanalCheeseKitIcon,
    BreedingManualIcon, HeartIcon, RoosterIcon,
    GuardDogIcon, SturdyFenceIcon, VaccineIcon,
    HandshakeIcon, AutoCollectorIcon
} from './icons';

export const UPGRADE_CATEGORIES: Record<UpgradeCategory, string> = {
    [UpgradeCategory.Production]: 'Production Efficiency',
    [UpgradeCategory.Breeding]: 'Animal Husbandry',
    [UpgradeCategory.Farm]: 'Farm Infrastructure',
    [UpgradeCategory.Business]: 'Business & Automation',
}

export const UPGRADE_DATA: Record<UpgradeId, UpgradeData> = {
    // Production
    [UpgradeId.BetterFeed]: {
        name: 'Better Feed',
        description: 'Increases production of all animals by 10%.',
        icon: FeedBagIcon,
        category: UpgradeCategory.Production,
        cost: 1000,
        effects: [{ type: 'global_production_boost', value: 1.1 }],
    },
    [UpgradeId.AutomatedFeeders]: {
        name: 'Automated Feeders',
        description: 'Increases production of all animals by another 15%.',
        icon: AutoFeederIcon,
        category: UpgradeCategory.Production,
        cost: 5000,
        prereq: UpgradeId.BetterFeed,
        effects: [{ type: 'global_production_boost', value: 1.15 }],
    },
    [UpgradeId.AdvancedMilking]: {
        name: 'Advanced Milking Pails',
        description: 'Increases production of Cows and Goats by 25%.',
        icon: MilkingPailIcon,
        category: UpgradeCategory.Production,
        cost: 2500,
        effects: [
            { type: 'production_boost', animal: AnimalType.Cow, value: 1.25 },
            { type: 'production_boost', animal: AnimalType.Goat, value: 1.25 },
        ],
    },
    [UpgradeId.GoldenShears]: {
        name: 'Golden Shears',
        description: 'Increases Wool production from Sheep by 50%.',
        icon: ShearsIcon,
        category: UpgradeCategory.Production,
        cost: 7500,
        effects: [{ type: 'production_boost', animal: AnimalType.Sheep, value: 1.5 }],
    },
    [UpgradeId.EfficientSmoker]: {
        name: 'Efficient Smoker',
        description: 'Increases Bacon production from Pigs by 30%.',
        icon: SaltShakerIcon,
        category: UpgradeCategory.Production,
        cost: 4000,
        effects: [{ type: 'production_boost', animal: AnimalType.Pig, value: 1.3 }],
    },
    [UpgradeId.ArtisanalCheeseKit]: {
        name: 'Artisanal Cheese Kit',
        description: 'Doubles the sale price of Cheese.',
        icon: ArtisanalCheeseKitIcon,
        category: UpgradeCategory.Production,
        cost: 10000,
        effects: [{ type: 'price_modifier', resource: ResourceType.Cheese, value: 2 }],
    },

    // Breeding
    [UpgradeId.BreedingManual]: {
        name: 'Breeding Manual',
        description: 'Increases breeding chance for all animals by 20%.',
        icon: BreedingManualIcon,
        category: UpgradeCategory.Breeding,
        cost: 2000,
        effects: [{ type: 'global_breeding_boost', value: 1.2 }],
    },
    [UpgradeId.Incubator]: {
        name: 'Incubator',
        description: 'Doubles the breeding rate of Chickens.',
        icon: RoosterIcon,
        category: UpgradeCategory.Breeding,
        cost: 1500,
        effects: [{ type: 'breeding_boost', animal: AnimalType.Chicken, value: 2 }],
    },
    [UpgradeId.HeartyTreats]: {
        name: 'Hearty Treats',
        description: 'Further increases breeding chance for all animals by 30%.',
        icon: HeartIcon,
        category: UpgradeCategory.Breeding,
        cost: 10000,
        prereq: UpgradeId.BreedingManual,
        effects: [{ type: 'global_breeding_boost', value: 1.3 }],
    },

    // Farm
    [UpgradeId.GuardDog]: {
        name: 'Guard Dog',
        description: 'Protects your farm from fox attacks.',
        icon: GuardDogIcon,
        category: UpgradeCategory.Farm,
        cost: 5000,
        effects: [], // Effect is handled in event logic
    },
    [UpgradeId.SturdyFences]: {
        name: 'Sturdy Fences',
        description: 'An alternative way to prevent fox attacks.',
        icon: SturdyFenceIcon,
        category: UpgradeCategory.Farm,
        cost: 3500,
        effects: [],
    },
    [UpgradeId.AnimalVaccinations]: {
        name: 'Animal Vaccinations',
        description: 'Prevents disease outbreaks among your livestock.',
        icon: VaccineIcon,
        category: UpgradeCategory.Farm,
        cost: 8000,
        effects: [],
    },

    // Business
    [UpgradeId.TraderFriendship]: {
        name: 'Trader Friendship',
        description: 'Increases sale price of all goods by 10%.',
        icon: HandshakeIcon,
        category: UpgradeCategory.Business,
        cost: 15000,
        effects: [{ type: 'price_modifier', value: 1.1 }],
    },
    [UpgradeId.MarketingCampaign]: {
        name: 'Marketing Campaign',
        description: 'Further increases sale price of all goods by 15%.',
        icon: HandshakeIcon,
        category: UpgradeCategory.Business,
        cost: 50000,
        prereq: UpgradeId.TraderFriendship,
        effects: [{ type: 'price_modifier', value: 1.15 }],
    },
    [UpgradeId.AutoCollector]: {
        name: 'Auto-Collector',
        description: 'Automatically sells all produced resources at the end of each second.',
        icon: AutoCollectorIcon,
        category: UpgradeCategory.Business,
        cost: 100000,
        effects: [], // Handled in tick logic
    },
};
