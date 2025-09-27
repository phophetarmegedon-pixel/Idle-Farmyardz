import React from 'react';
import { GameEventId, AllEventDefinitions, AnimalType, GameState } from '../types';
import { ANIMAL_DATA } from './animals';
import { RESOURCE_DATA } from './resources';
// FIX: Import BUILDING_DATA to calculate animal capacity for the SurpriseBirth event.
import { BUILDING_DATA } from './buildings';
import { TraderIcon, FoxIcon, NewbornIcon, DiseaseIcon } from './icons';

// Event Definitions
export const EVENT_DEFINITIONS: AllEventDefinitions = {
    [GameEventId.TraderOffer]: {
        title: 'Traveling Trader',
        icon: TraderIcon,
        type: 'neutral',
        baseChance: 0.005,
        cooldown: 5 * 60 * 1000, // 5 minutes
        requiresAction: true,
        canTrigger: (state: GameState) => {
            return Object.values(state.resources).some(amount => amount > 10);
        },
        getDescription: (payload) => `A trader wants to buy ${payload.amount} ${RESOURCE_DATA[payload.resource].name} for $${payload.price.toFixed(2)} each. This is ${Math.round((payload.price / RESOURCE_DATA[payload.resource].basePrice - 1) * 100)}% ${payload.price > RESOURCE_DATA[payload.resource].basePrice ? 'above' : 'below'} market price.`,
        getLogMessage: (payload) => `A trader offered to buy ${payload.amount} ${RESOURCE_DATA[payload.resource].name}.`,
        actions: () => [{ id: 'accept', label: 'Accept' }, { id: 'decline', label: 'Decline' }],
    },
    [GameEventId.FoxAttack]: {
        title: 'Fox Attack!',
        icon: FoxIcon,
        type: 'negative',
        baseChance: 0.002,
        cooldown: 3 * 60 * 1000, // 3 minutes
        requiresAction: false,
        canTrigger: (state: GameState) => state.animals.some(a => a.type === AnimalType.Chicken),
        getDescription: () => `This should not be called for a non-actionable event.`, // Not used
        getLogMessage: (payload) => payload.saved
            ? `A fox was repelled by your farm's defenses!`
            : `A fox snuck in and stole ${payload.amount} chicken(s)!`,
        actions: () => [{ id: 'ok', label: 'Ok' }],
    },
    [GameEventId.SurpriseBirth]: {
        title: 'Surprise Birth!',
        icon: NewbornIcon,
        type: 'positive',
        baseChance: 0.001,
        cooldown: 8 * 60 * 1000, // 8 minutes
        requiresAction: false,
        canTrigger: (state: GameState) => {
            return state.animals.some(animal => {
                const data = ANIMAL_DATA[animal.type];
                if (data.isMale) return false;
                const capacity = (state.buildings[data.building] || 0) * BUILDING_DATA[data.building].capacityIncrease;
                const count = state.animals.filter(a => a.type === animal.type).length;
                return count < capacity;
            });
        },
        getDescription: () => `This should not be called for a non-actionable event.`,
        getLogMessage: (payload) => `One of your animals gave birth unexpectedly! You have a new baby ${ANIMAL_DATA[payload.animal].name}.`,
        actions: () => [{ id: 'ok', label: 'Hooray!' }],
    },
    [GameEventId.DiseaseOutbreak]: {
        title: 'Disease Outbreak',
        icon: DiseaseIcon,
        type: 'negative',
        baseChance: 0.0005,
        cooldown: 10 * 60 * 1000, // 10 minutes
        requiresAction: false,
        canTrigger: (state: GameState) => state.animals.length > 5,
        getDescription: () => `This should not be called for a non-actionable event.`,
        getLogMessage: (payload) => payload.prevented
            ? `Your vaccinations prevented a disease outbreak.`
            : `A disease is affecting your ${ANIMAL_DATA[payload.animal].name}s, halving their production temporarily.`,
        actions: () => [{ id: 'ok', label: 'Ok' }],
    },
};