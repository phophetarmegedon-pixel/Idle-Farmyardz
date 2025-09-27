
import React from 'react';

// ENUMS

export enum AnimalType {
    Chicken = 'Chicken',
    Rooster = 'Rooster',
    Cow = 'Cow',
    Bull = 'Bull',
    Pig = 'Pig',
    Boar = 'Boar',
    Sheep = 'Sheep',
    Ram = 'Ram',
    Goat = 'Goat',
    BillyGoat = 'BillyGoat',
    Bee = 'Bee',
    QueenBee = 'QueenBee',
}

export enum ResourceType {
    // Raw
    Egg = 'Egg',
    Milk = 'Milk',
    Bacon = 'Bacon',
    Wool = 'Wool',
    GoatMilk = 'GoatMilk',
    Honey = 'Honey',
    // Processed
    Mayonnaise = 'Mayonnaise',
    Cream = 'Cream',
    Jerky = 'Jerky',
    Sweater = 'Sweater',
    Cheese = 'Cheese',
    Mead = 'Mead',
}

export enum BuildingId {
    Coop = 'Coop',
    Barn = 'Barn',
    Pigsty = 'Pigsty',
    Sheepfold = 'Sheepfold',
    GoatPen = 'GoatPen',
    Apiary = 'Apiary',
}

export enum MachineId {
    MayonnaiseMaker = 'MayonnaiseMaker',
    Creamery = 'Creamery',
    Dehydrator = 'Dehydrator',
    Loom = 'Loom',
    CheesePress = 'CheesePress',
    Fermenter = 'Fermenter',
}

export enum UpgradeId {
    // Production
    BetterFeed = 'BetterFeed',
    AutomatedFeeders = 'AutomatedFeeders',
    AdvancedMilking = 'AdvancedMilking',
    GoldenShears = 'GoldenShears',
    EfficientSmoker = 'EfficientSmoker',
    ArtisanalCheeseKit = 'ArtisanalCheeseKit',
    // Breeding
    BreedingManual = 'BreedingManual',
    Incubator = 'Incubator',
    HeartyTreats = 'HeartyTreats',
    // Farm
    GuardDog = 'GuardDog',
    SturdyFences = 'SturdyFences',
    AnimalVaccinations = 'AnimalVaccinations',
    // Business
    TraderFriendship = 'TraderFriendship',
    MarketingCampaign = 'MarketingCampaign',
    AutoCollector = 'AutoCollector',
}

export enum UpgradeCategory {
    Production = 'Production',
    Breeding = 'Breeding',
    Farm = 'Farm',
    Business = 'Business',
}


// DATA INTERFACES

export interface AnimalData {
    name: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    baseCost: number;
    costGrowth: number;
    baseProduction: number;
    produces: { type: 'resource', id: ResourceType } | { type: 'animal', id: AnimalType };
    building: BuildingId;
    isMale?: boolean;
}

export interface ResourceData {
    name: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    basePrice: number;
    processedFrom?: ResourceType;
}

export interface BuildingData {
    name: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    description: string;
    baseCost: number;
    costGrowth: number;
    capacityIncrease: number; // per level
}

export interface MachineData {
    name: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    description: string;
    baseCost: number;
    costGrowth: number;
    consumes: ResourceType;
    produces: ResourceType;
    baseProductionRate: number; // units per second per level
}

export interface UpgradeData {
    name: string;
    description: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    category: UpgradeCategory;
    cost: number;
    effects: {
        type: 'production_boost' | 'breeding_boost' | 'price_modifier' | 'event_modifier' | 'global_production_boost' | 'global_breeding_boost';
        animal?: AnimalType;
        resource?: ResourceType;
        value: number;
        meta?: any; // For event modifications, e.g., { eventId: GameEventId.FoxAttack, key: 'chance', change: 'set', value: 0 }
    }[];
    prereq?: UpgradeId;
}


// GAME STATE INTERFACES

export interface Animal {
    id: string;
    type: AnimalType;
    productionProgress: number;
}

export type Resources = Record<ResourceType, number>;
export type Buildings = Record<BuildingId, number>;
export type Machines = Record<MachineId, number>;
export type Upgrades = Partial<Record<UpgradeId, boolean>>;

export interface GameStats {
    gameStartTime: number;
    totalMoneyEarned: number;
    totalResourcesSold: number;
}

export interface ActiveEffect {
    id: string; // e.g. 'disease_outbreak_chicken'
    animalType: AnimalType;
    modifier: number; // e.g., 0.5 for halved production
    expiration: number; // timestamp
}

export interface Notification {
    id: string;
    eventId: GameEventId;
    message: string;
}

export interface LogEntry {
    id: string;
    eventId: GameEventId;
    message: string;
    timestamp: number;
}


export interface GameState {
    money: number;
    animals: Animal[];
    resources: Resources;
    buildings: Buildings;
    machines: Machines;
    upgrades: Upgrades;
    
    // Rent mechanic
    rentDueDate: number;
    rentCycle: number; // which rent payment it is
    currentRentAmount: number;
    
    // Game flow
    lastTick: number;
    gameOver: boolean;
    activeEvent: GameEvent | null;
    activeEffects: ActiveEffect[];
    eventCooldowns: Partial<Record<GameEventId, number>>; // timestamp for when it can trigger again
    notifications: Notification[];
    eventLog: LogEntry[];

    // Stats
    stats: GameStats;
}


// EVENTS

export enum GameEventId {
    TraderOffer = 'TraderOffer',
    FoxAttack = 'FoxAttack',
    SurpriseBirth = 'SurpriseBirth',
    DiseaseOutbreak = 'DiseaseOutbreak',
}

export type TraderOfferPayload = { resource: ResourceType; amount: number; price: number };
export type FoxAttackPayload = { animal: AnimalType.Chicken; amount: number; saved: boolean };
export type SurpriseBirthPayload = { animal: AnimalType };
export type DiseaseOutbreakPayload = { animal: AnimalType; prevented: boolean };

export type GameEvent =
    | { id: GameEventId.TraderOffer; payload: TraderOfferPayload }
    | { id: GameEventId.FoxAttack; payload: FoxAttackPayload }
    | { id: GameEventId.SurpriseBirth; payload: SurpriseBirthPayload }
    | { id: GameEventId.DiseaseOutbreak; payload: DiseaseOutbreakPayload };

export type EventDefinition<T extends GameEventId, P> = {
    title: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    type: 'positive' | 'negative' | 'neutral';
    baseChance: number; // chance per tick (e.g., 0.01)
    cooldown: number; // ms
    requiresAction: boolean; // true for modals, false for toasts
    canTrigger: (state: GameState) => boolean;
    getDescription: (payload: P) => string; // For modal
    getLogMessage: (payload: P) => string; // For toast & log
    actions: (payload: P) => { id: string; label: string }[];
};

export type AllEventDefinitions = {
    [GameEventId.TraderOffer]: EventDefinition<GameEventId.TraderOffer, TraderOfferPayload>;
    [GameEventId.FoxAttack]: EventDefinition<GameEventId.FoxAttack, FoxAttackPayload>;
    [GameEventId.SurpriseBirth]: EventDefinition<GameEventId.SurpriseBirth, SurpriseBirthPayload>;
    [GameEventId.DiseaseOutbreak]: EventDefinition<GameEventId.DiseaseOutbreak, DiseaseOutbreakPayload>;
};