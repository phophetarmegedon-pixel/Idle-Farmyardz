
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import {
    GameState, AnimalType, BuildingId, ResourceType, Animal, UpgradeId, MachineId,
    GameEvent, GameEventId, ActiveEffect, LogEntry, Notification,
} from './types';
import {
    ANIMAL_DATA, RESOURCE_DATA, BUILDING_DATA, UPGRADE_DATA, MACHINE_DATA,
    EVENT_DEFINITIONS, SYNERGY_FACTOR
} from './constants';
import { nanoid } from 'nanoid';
import playSound from './utils/sound';

const RENT_CYCLE_DURATION = 5 * 60 * 1000; // 5 minutes
const RENT_BASE_AMOUNT = 100;
const RENT_INCREASE_FACTOR = 1.5;
const MAX_LOG_ENTRIES = 20;


const initialResources = Object.keys(RESOURCE_DATA).reduce((acc, key) => {
    acc[key as ResourceType] = 0;
    return acc;
}, {} as Record<ResourceType, number>);

const initialBuildings = Object.keys(BUILDING_DATA).reduce((acc, key) => {
    acc[key as BuildingId] = 0;
    return acc;
}, {} as Record<BuildingId, number>);

const initialMachines = Object.keys(MACHINE_DATA).reduce((acc, key) => {
    acc[key as MachineId] = 0;
    return acc;
}, {} as Record<MachineId, number>);

const createInitialState = (): GameState => ({
    money: 100,
    animals: [],
    resources: { ...initialResources },
    buildings: { ...initialBuildings, [BuildingId.Coop]: 1 },
    machines: { ...initialMachines },
    upgrades: {},
    lastTick: Date.now(),
    rentDueDate: Date.now() + RENT_CYCLE_DURATION,
    rentCycle: 1,
    currentRentAmount: RENT_BASE_AMOUNT,
    gameOver: false,
    activeEvent: null,
    activeEffects: [],
    eventCooldowns: {},
    notifications: [],
    eventLog: [],
    stats: {
        gameStartTime: Date.now(),
        totalMoneyEarned: 100,
        totalResourcesSold: 0,
    },
});

interface StoreActions {
    initialize: () => void;
    tick: (timestamp: number) => void;
    restartGame: () => void;
    // Buying
    buyAnimal: (type: AnimalType) => void;
    buyMaxAnimal: (type: AnimalType) => void;
    buyBuilding: (id: BuildingId) => void;
    buyMaxBuilding: (id: BuildingId) => void;
    buyMachine: (id: MachineId) => void;
    buyMaxMachine: (id: MachineId) => void;
    buyUpgrade: (id: UpgradeId) => void;
    // Selling
    sellResource: (type: ResourceType) => void;
    sellAllResources: () => void;
    // Events
    handleEventAction: (actionId: string) => void;
    dismissNotification: (id: string) => void;
}

interface StoreSelectors {
    // Counts & Levels
    animalCount: (type: AnimalType) => number;
    getBuildingLevel: (id: BuildingId) => number;
    getMachineLevel: (id: MachineId) => number;
    // Costs
    getNextAnimalCost: (type: AnimalType) => number;
    getNextBuildingCost: (id: BuildingId) => number;
    getNextMachineCost: (id: MachineId) => number;
    // Capacity
    animalCapacity: (type: AnimalType) => number;
    // Boosts
    getProductionBoost: (type: AnimalType) => number;
    getBreedingBoost: (type: AnimalType) => number;
    getPriceModifier: (type: ResourceType) => number;
    getResourcePrice: (type: ResourceType) => number;
    // Production
    getTotalProduction: (type: AnimalType) => number;
    getTotalMachineProduction: (id: MachineId) => number;
    getMoneyPerSecond: (type: AnimalType) => number;
    getMachineMoneyPerSecond: (id: MachineId) => number;
}

export type StoreState = {
    gameState: GameState;
    isInitialized: boolean;
} & StoreActions & StoreSelectors;

export const useStore = create<StoreState>()(immer((set, get) => ({
    gameState: createInitialState(),
    isInitialized: false,

    // ACTIONS
    initialize: () => {
        // Here you could load from localStorage
        set({ isInitialized: true });
    },

    restartGame: () => {
        set({ gameState: createInitialState() });
    },

    tick: (timestamp) => {
        const { gameState } = get();
        const delta = (timestamp - gameState.lastTick) / 1000; // in seconds

        set(state => {
            state.gameState.lastTick = timestamp;

            // 0. Remove expired effects
            state.gameState.activeEffects = state.gameState.activeEffects.filter(e => e.expiration > timestamp);
            
            // 1. Animal Production
            const newAnimals: Animal[] = [];
            state.gameState.animals.forEach(animal => {
                const data = ANIMAL_DATA[animal.type];
                const totalProductionPerSecond = get().getTotalProduction(animal.type);
                const count = get().animalCount(animal.type);
                if (count > 0) {
                    const individualProductionPerSecond = totalProductionPerSecond / count;
                    animal.productionProgress += individualProductionPerSecond * delta;
                }

                if (animal.productionProgress >= 1) {
                    const productions = Math.floor(animal.productionProgress);
                    animal.productionProgress -= productions;

                    if (data.produces.type === 'resource') {
                        state.gameState.resources[data.produces.id] += productions;
                    } else { // 'animal'
                        const femaleType = data.produces.id;
                        const capacity = get().animalCapacity(femaleType);
                        const currentCount = get().animalCount(femaleType);
                        if (currentCount < capacity) {
                             newAnimals.push({ id: nanoid(), type: femaleType, productionProgress: 0 });
                        }
                    }
                }
            });
            if (newAnimals.length > 0) {
                state.gameState.animals.push(...newAnimals);
                playSound('/sounds/newborn.mp3', 0.3);
            }

            // 2. Machine Production
            (Object.keys(state.gameState.machines) as MachineId[]).forEach(id => {
                const level = state.gameState.machines[id];
                if (level > 0) {
                    const data = MACHINE_DATA[id];
                    const productionRate = get().getTotalMachineProduction(id);
                    const consumedAmount = productionRate * delta;
                    
                    if (state.gameState.resources[data.consumes] >= consumedAmount) {
                        state.gameState.resources[data.consumes] -= consumedAmount;
                        state.gameState.resources[data.produces] += consumedAmount;
                    }
                }
            });

            // 3. Auto-sell from upgrades
            if (state.gameState.upgrades.AutoCollector) {
                (Object.keys(state.gameState.resources) as ResourceType[]).forEach(resType => {
                     const amount = state.gameState.resources[resType];
                     if(amount > 0) {
                        const price = get().getResourcePrice(resType);
                        const moneyMade = amount * price;
                        state.gameState.money += moneyMade;
                        state.gameState.stats.totalMoneyEarned += moneyMade;
                        state.gameState.stats.totalResourcesSold += amount;
                        state.gameState.resources[resType] = 0;
                     }
                });
            }

            // 4. Rent Countdown
            if (timestamp >= state.gameState.rentDueDate) {
                if (state.gameState.money >= state.gameState.currentRentAmount) {
                    state.gameState.money -= state.gameState.currentRentAmount;
                    state.gameState.rentCycle++;
                    state.gameState.currentRentAmount = RENT_BASE_AMOUNT * Math.pow(RENT_INCREASE_FACTOR, state.gameState.rentCycle - 1);
                    state.gameState.rentDueDate = timestamp + RENT_CYCLE_DURATION;
                    playSound('/sounds/money.mp3', 0.4);
                } else {
                    state.gameState.gameOver = true;
                    playSound('/sounds/gameover.mp3', 0.5);
                }
            }

            // 5. Random Events
            if (!state.gameState.activeEvent) {
                const eventIds = Object.keys(EVENT_DEFINITIONS) as GameEventId[];
                eventIds.forEach(eventId => {
                    const definition = EVENT_DEFINITIONS[eventId];
                    const cooldown = state.gameState.eventCooldowns[eventId] || 0;
                    
                    if (timestamp > cooldown && definition.canTrigger(state.gameState)) {
                        if (Math.random() < definition.baseChance * delta) {
                            // Event Triggered!
                            let event: GameEvent | null = null;
                            let payload: any = {};
                             // Logic to generate event payload
                            switch(eventId) {
                                case GameEventId.TraderOffer: {
                                    const availableResources = (Object.keys(state.gameState.resources) as ResourceType[]).filter(r => state.gameState.resources[r] > 10);
                                    const resource = availableResources[Math.floor(Math.random() * availableResources.length)];
                                    const amount = Math.floor(state.gameState.resources[resource] * (Math.random() * 0.5 + 0.25)); // 25-75% of stock
                                    const priceMod = (Math.random() - 0.5) * 0.8 + 1; // +/- 40%
                                    const price = RESOURCE_DATA[resource].basePrice * priceMod;
                                    payload = { resource, amount: Math.ceil(amount), price };
                                    break;
                                }
                                case GameEventId.FoxAttack: {
                                    const chickenCount = get().animalCount(AnimalType.Chicken);
                                    const saved = !!state.gameState.upgrades.GuardDog || !!state.gameState.upgrades.SturdyFences;
                                    const amount = saved ? 0 : Math.min(chickenCount, Math.ceil(Math.random() * 2));
                                    payload = { animal: AnimalType.Chicken, amount, saved };
                                    break;
                                }
                                case GameEventId.SurpriseBirth: {
                                    const females = state.gameState.animals.filter(a => !ANIMAL_DATA[a.type].isMale);
                                    const animalType = females[Math.floor(Math.random() * females.length)].type;
                                    payload = { animal: animalType };
                                    break;
                                }
                                case GameEventId.DiseaseOutbreak: {
                                    const animalTypes = Array.from(new Set(state.gameState.animals.map(a => a.type)));
                                    const animal = animalTypes[Math.floor(Math.random() * animalTypes.length)];
                                    const prevented = !!state.gameState.upgrades.AnimalVaccinations;
                                    payload = { animal, prevented };
                                    break;
                                }
                            }
                            
                            event = { id: eventId, payload };

                            const logMessage = definition.getLogMessage(payload);
                            const newLogEntry: LogEntry = { id: nanoid(), eventId, message: logMessage, timestamp: Date.now() };
                            state.gameState.eventLog.unshift(newLogEntry);
                            if (state.gameState.eventLog.length > MAX_LOG_ENTRIES) {
                                state.gameState.eventLog.pop();
                            }

                            if (definition.requiresAction) {
                                state.gameState.activeEvent = event;
                            } else {
                                // Handle immediate effects of non-actionable events
                                get().handleEventAction('ok'); // Use a generic action for auto-resolved events
                                // Show a notification
                                const newNotification: Notification = { id: newLogEntry.id, eventId, message: logMessage };
                                state.gameState.notifications.push(newNotification);
                            }
                            state.gameState.eventCooldowns[eventId] = timestamp + definition.cooldown;
                        }
                    }
                });
            }
        });
    },

    handleEventAction: (actionId) => {
        set(state => {
            const event = state.gameState.activeEvent;
            // This can also be called for non-modal events, so we check EVENT_DEFINITIONS
            if (!event) return;

            const definition = EVENT_DEFINITIONS[event.id];

            // If it was a modal, log its resolution here.
            if (definition.requiresAction) {
                // Log entries for non-actionable events are created on trigger.
                // We could add more detail here based on the actionId if needed.
            }

            switch (event.id) {
                case GameEventId.TraderOffer:
                    if (actionId === 'accept') {
                        const { resource, amount, price } = event.payload;
                        if (state.gameState.resources[resource] >= amount) {
                            state.gameState.resources[resource] -= amount;
                            const moneyMade = amount * price;
                            state.gameState.money += moneyMade;
                            state.gameState.stats.totalMoneyEarned += moneyMade;
                            state.gameState.stats.totalResourcesSold += amount;
                        }
                    }
                    break;
                case GameEventId.FoxAttack:
                    if (!event.payload.saved) {
                        const chickens = state.gameState.animals.filter(a => a.type === AnimalType.Chicken);
                        const toRemove = chickens.slice(0, event.payload.amount);
                        const idsToRemove = new Set(toRemove.map(a => a.id));
                        state.gameState.animals = state.gameState.animals.filter(a => !idsToRemove.has(a.id));
                    }
                    break;
                case GameEventId.SurpriseBirth:
                    const { animal } = event.payload;
                    const capacity = get().animalCapacity(animal);
                    const currentCount = get().animalCount(animal);
                    if (currentCount < capacity) {
                        state.gameState.animals.push({ id: nanoid(), type: animal, productionProgress: 0 });
                    }
                    break;
                case GameEventId.DiseaseOutbreak:
                    if (!event.payload.prevented) {
                        const { animal } = event.payload;
                        const newEffect: ActiveEffect = {
                            id: `disease_${animal}_${nanoid(4)}`,
                            animalType: animal,
                            modifier: 0.5,
                            expiration: Date.now() + 2 * 60 * 1000,
                        };
                        state.gameState.activeEffects.push(newEffect);
                    }
                    break;
            }

            state.gameState.activeEvent = null;
        });
    },

    dismissNotification: (id) => {
        set(state => {
            state.gameState.notifications = state.gameState.notifications.filter(n => n.id !== id);
        });
    },

    buyAnimal: (type) => {
        const cost = get().getNextAnimalCost(type);
        const { gameState } = get();
        const capacity = get().animalCapacity(type);
        const count = get().animalCount(type);

        if (gameState.money >= cost && count < capacity) {
            set(state => {
                state.gameState.money -= cost;
                state.gameState.animals.push({ id: nanoid(), type, productionProgress: 0 });
            });
            playSound('/sounds/purchase.mp3');
        } else {
            playSound('/sounds/error.mp3');
        }
    },
    
    buyMaxAnimal: (type) => {
        const capacity = get().animalCapacity(type);
        const count = get().animalCount(type);
        const space = capacity - count;
        if (space <= 0) {
            playSound('/sounds/error.mp3');
            return;
        }

        set(state => {
            let bought = 0;
            for (let i = 0; i < space; i++) {
                const cost = get().getNextAnimalCost(type);
                if (state.gameState.money >= cost) {
                    state.gameState.money -= cost;
                    state.gameState.animals.push({ id: nanoid(), type, productionProgress: 0 });
                    bought++;
                } else {
                    break;
                }
            }
            if(bought > 0) playSound('/sounds/purchase.mp3');
            else playSound('/sounds/error.mp3');
        });
    },
    
    buyBuilding: (id) => {
        const cost = get().getNextBuildingCost(id);
        if (get().gameState.money >= cost) {
            set(state => {
                state.gameState.money -= cost;
                state.gameState.buildings[id]++;
            });
            playSound('/sounds/purchase.mp3');
        } else {
            playSound('/sounds/error.mp3');
        }
    },

    buyMaxBuilding: (id) => {
        set(state => {
            let bought = 0;
            while(true) {
                const cost = get().getNextBuildingCost(id);
                if(state.gameState.money >= cost) {
                    state.gameState.money -= cost;
                    state.gameState.buildings[id]++;
                    bought++;
                } else {
                    break;
                }
            }
            if(bought > 0) playSound('/sounds/purchase.mp3');
            else playSound('/sounds/error.mp3');
        });
    },

    buyMachine: (id) => {
        const cost = get().getNextMachineCost(id);
        if (get().gameState.money >= cost) {
            set(state => {
                state.gameState.money -= cost;
                state.gameState.machines[id]++;
            });
            playSound('/sounds/purchase.mp3');
        } else {
            playSound('/sounds/error.mp3');
        }
    },

    buyMaxMachine: (id) => {
        set(state => {
             let bought = 0;
             while(true) {
                const cost = get().getNextMachineCost(id);
                if(state.gameState.money >= cost) {
                    state.gameState.money -= cost;
                    state.gameState.machines[id]++;
                    bought++;
                } else {
                    break;
                }
            }
            if(bought > 0) playSound('/sounds/purchase.mp3');
            else playSound('/sounds/error.mp3');
        });
    },

    buyUpgrade: (id) => {
        const cost = UPGRADE_DATA[id].cost;
        const { money, upgrades } = get().gameState;
        const prereq = UPGRADE_DATA[id].prereq;

        if (money >= cost && !upgrades[id] && (!prereq || upgrades[prereq])) {
            set(state => {
                state.gameState.money -= cost;
                state.gameState.upgrades[id] = true;
            });
            playSound('/sounds/upgrade.mp3');
        } else {
            playSound('/sounds/error.mp3');
        }
    },

    sellResource: (type) => {
        const amount = get().gameState.resources[type];
        if (amount > 0) {
            const price = get().getResourcePrice(type);
            const moneyMade = amount * price;
            set(state => {
                state.gameState.money += moneyMade;
                state.gameState.stats.totalMoneyEarned += moneyMade;
                state.gameState.stats.totalResourcesSold += amount;
                state.gameState.resources[type] = 0;
            });
            playSound('/sounds/sell.mp3', 0.3);
        }
    },
    
    sellAllResources: () => {
        let anythingSold = false;
        (Object.keys(get().gameState.resources) as ResourceType[]).forEach(type => {
            const amount = get().gameState.resources[type];
            if (amount > 0) {
                anythingSold = true;
                get().sellResource(type);
            }
        });
        if (!anythingSold) {
             playSound('/sounds/error.mp3');
        }
    },

    // SELECTORS
    animalCount: (type) => get().gameState.animals.filter(a => a.type === type).length,
    getBuildingLevel: (id) => get().gameState.buildings[id],
    getMachineLevel: (id) => get().gameState.machines[id],

    getNextAnimalCost: (type) => {
        const data = ANIMAL_DATA[type];
        const count = get().animalCount(type);
        return data.baseCost * Math.pow(data.costGrowth, count);
    },
    
    getNextBuildingCost: (id) => {
        const data = BUILDING_DATA[id];
        const level = get().getBuildingLevel(id);
        return data.baseCost * Math.pow(data.costGrowth, level);
    },

    getNextMachineCost: (id) => {
        const data = MACHINE_DATA[id];
        const level = get().getMachineLevel(id);
        return data.baseCost * Math.pow(data.costGrowth, level);
    },

    animalCapacity: (type) => {
        const data = ANIMAL_DATA[type];
        const buildingLevel = get().getBuildingLevel(data.building);
        const capacity = buildingLevel * BUILDING_DATA[data.building].capacityIncrease;
        
        if (data.isMale) {
            return buildingLevel; // 1 male per building level
        }
        return capacity;
    },

    // FIX: Refactored selectors to be type-safe by iterating over keys instead of values,
    // which avoids incorrect casts and lookups that were likely causing type inference to fail.
    getProductionBoost: (type) => {
        const { upgrades } = get().gameState;
        return (Object.keys(UPGRADE_DATA) as UpgradeId[]).reduce((boost, upgradeId) => {
            if (upgrades[upgradeId]) {
                const upgrade = UPGRADE_DATA[upgradeId];
                upgrade.effects.forEach(effect => {
                    if ((effect.type === 'production_boost' && effect.animal === type) || effect.type === 'global_production_boost') {
                        boost *= effect.value;
                    }
                });
            }
            return boost;
        }, 1);
    },

    getBreedingBoost: (type) => {
        const { upgrades } = get().gameState;
         return (Object.keys(UPGRADE_DATA) as UpgradeId[]).reduce((boost, upgradeId) => {
            if (upgrades[upgradeId]) {
                const upgrade = UPGRADE_DATA[upgradeId];
                upgrade.effects.forEach(effect => {
                    const animalData = ANIMAL_DATA[type];
                    if (animalData.produces.type === 'animal' && ((effect.type === 'breeding_boost' && effect.animal === animalData.produces.id) || effect.type === 'global_breeding_boost')) {
                        boost *= effect.value;
                    }
                });
            }
            return boost;
        }, 1);
    },

    getPriceModifier: (type) => {
        const { upgrades } = get().gameState;
        return (Object.keys(UPGRADE_DATA) as UpgradeId[]).reduce((modifier, upgradeId) => {
            if (upgrades[upgradeId]) {
                const upgrade = UPGRADE_DATA[upgradeId];
                upgrade.effects.forEach(effect => {
                    if (effect.type === 'price_modifier' && (!effect.resource || effect.resource === type)) {
                        modifier *= effect.value;
                    }
                });
            }
            return modifier;
        }, 1);
    },

    getResourcePrice: (type) => {
        const basePrice = RESOURCE_DATA[type].basePrice;
        const modifier = get().getPriceModifier(type);
        return basePrice * modifier;
    },

    getTotalProduction: (type) => {
        const data = ANIMAL_DATA[type];
        const count = get().animalCount(type);
        if (count === 0) return 0;
        
        const boost = data.produces.type === 'resource' 
            ? get().getProductionBoost(type)
            : get().getBreedingBoost(type);

        // Apply synergy reduction
        let total = 0;
        for (let i = 0; i < count; i++) {
            total += data.baseProduction * Math.pow(SYNERGY_FACTOR, i);
        }
        
        let finalProduction = total * boost;

        // Apply active effects
        get().gameState.activeEffects.forEach(effect => {
            if (effect.animalType === type) {
                finalProduction *= effect.modifier;
            }
        });

        return finalProduction;
    },

    getTotalMachineProduction: (id: MachineId) => {
        const level = get().getMachineLevel(id);
        if (level === 0) return 0;
        const data = MACHINE_DATA[id];
        // For now, production is linear. Can add upgrades later.
        return data.baseProductionRate * level;
    },

    getMoneyPerSecond: (type) => {
        const data = ANIMAL_DATA[type];
        if (data.produces.type === 'resource') {
            const resourceId = data.produces.id;
            const production = get().getTotalProduction(type);
            const price = get().getResourcePrice(resourceId);
            return production * price;
        }
        return 0;
    },

    getMachineMoneyPerSecond: (id: MachineId) => {
        const data = MACHINE_DATA[id];
        const production = get().getTotalMachineProduction(id);
        
        const producedPrice = get().getResourcePrice(data.produces);
        const consumedPrice = get().getResourcePrice(data.consumes);
        
        const profitPerUnit = producedPrice - consumedPrice;

        return production * profitPerUnit;
    }
})));