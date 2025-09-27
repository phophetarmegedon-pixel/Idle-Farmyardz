
import React from 'react';
import { useStore } from '../store';
import { BuildingId } from '../types';
import { BUILDING_DATA, ANIMAL_DATA } from '../constants';
import Card from './ui/Card';
import Button from './ui/Button';
import { formatNumber } from '../utils';

const BuildingsPanel: React.FC = () => {
    const { getBuildingLevel, getNextBuildingCost, buyBuilding, buyMaxBuilding, money } = useStore(state => ({
        getBuildingLevel: state.getBuildingLevel,
        getNextBuildingCost: state.getNextBuildingCost,
        buyBuilding: state.buyBuilding,
        buyMaxBuilding: state.buyMaxBuilding,
        money: state.gameState.money,
    }));

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-farm-primary">Buildings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {(Object.keys(BUILDING_DATA) as BuildingId[]).map(id => {
                    const data = BUILDING_DATA[id];
                    const level = getBuildingLevel(id);
                    const cost = getNextBuildingCost(id);
                    const canAfford = money >= cost;

                    const maleAnimal = Object.values(ANIMAL_DATA).find(
                        animal => animal.building === id && animal.isMale
                    );

                    const malePlural = level === 1 ? maleAnimal?.name : `${maleAnimal?.name}s`;
                    const maleCapacityText = maleAnimal ? ` (${level} ${malePlural})` : '';

                    return (
                        <Card key={id} className="p-4 flex items-start space-x-4">
                            <div className="flex-shrink-0 bg-farm-primary/10 p-2 rounded-lg">
                                 <data.icon className="w-10 h-10 text-farm-primary" />
                            </div>
                            <div className="flex-grow">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-lg">{data.name}</h4>
                                        <p className="text-sm text-farm-text/80">{data.description}</p>
                                        <p className="text-sm text-farm-text/80 mt-1">Capacity: {level * data.capacityIncrease} animals{maleCapacityText}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0 ml-4">
                                        <p className="font-semibold">Lvl: {level}</p>
                                        <p className="text-sm text-yellow-400">${formatNumber(cost)}</p>
                                    </div>
                                </div>
                                <div className="flex space-x-2 mt-2">
                                    <Button onClick={() => buyBuilding(id)} disabled={!canAfford} className="flex-1 text-sm">
                                        Buy 1
                                    </Button>
                                    <Button onClick={() => buyMaxBuilding(id)} disabled={!canAfford} className="flex-1 text-sm">
                                        Buy Max
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default BuildingsPanel;
