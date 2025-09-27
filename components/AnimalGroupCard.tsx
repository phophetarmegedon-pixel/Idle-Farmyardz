
import React from 'react';
import { useStore } from '../store';
import { AnimalType } from '../types';
import { ANIMAL_DATA, RESOURCE_DATA } from '../constants';
import { formatNumber } from '../utils';
import Card from './ui/Card';
import Button from './ui/Button';
import Tooltip from './ui/Tooltip';

const AnimalGroupCard: React.FC<{ buildingName: string, femaleType?: AnimalType, maleType?: AnimalType }> = ({ buildingName, femaleType, maleType }) => {
    const { animalCount, animalCapacity, getNextAnimalCost, getProductionBoost, getBreedingBoost, buyAnimal, buyMaxAnimal, money } = useStore(state => ({
        animalCount: state.animalCount,
        animalCapacity: state.animalCapacity,
        getNextAnimalCost: state.getNextAnimalCost,
        getProductionBoost: state.getProductionBoost,
        getBreedingBoost: state.getBreedingBoost,
        buyAnimal: state.buyAnimal,
        buyMaxAnimal: state.buyMaxAnimal,
        money: state.gameState.money,
    }));

    const renderAnimalInfo = (type: AnimalType) => {
        const data = ANIMAL_DATA[type];
        const count = animalCount(type);
        const capacity = animalCapacity(type);
        const cost = getNextAnimalCost(type);
        const canAfford = money >= cost;
        const hasCapacity = count < capacity;

        let productionText = '';
        if (data.produces.type === 'resource') {
            const resourceData = RESOURCE_DATA[data.produces.id];
            const productionBoost = getProductionBoost(type);
            const totalProduction = data.baseProduction * productionBoost;
            productionText = `${formatNumber(totalProduction)} ${resourceData.name}/s`;
        } else {
            const breedingBoost = getBreedingBoost(type);
            const totalProduction = data.baseProduction * breedingBoost * 100;
            productionText = `${formatNumber(totalProduction)}% chance/s`;
        }
        
        const productionTooltip = data.produces.type === 'resource' ? 
            `Base: ${data.baseProduction}/s. With upgrades: ${formatNumber(data.baseProduction * getProductionBoost(type))}/s.` :
            `Base: ${data.baseProduction * 100}%/s. With upgrades: ${formatNumber(data.baseProduction * getBreedingBoost(type) * 100)}%/s.`

        return (
            <div key={type} className="flex flex-col space-y-2 p-3 bg-farm-bg-dark/30 rounded-lg">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <data.icon className="w-10 h-10" />
                        <div>
                            <p className="font-bold text-lg">{data.name}</p>
                            <p className="text-sm opacity-80">
                                Count: {count} / {isFinite(capacity) ? capacity : '∞'}
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                         <Tooltip text={productionTooltip}>
                            <p className="font-semibold text-green-400 cursor-help">{productionText}</p>
                        </Tooltip>
                        <p className="text-sm text-yellow-400">${formatNumber(cost)}</p>
                    </div>
                 </div>
                 <div className="flex space-x-2">
                    <Button onClick={() => buyAnimal(type)} disabled={!canAfford || !hasCapacity} className="flex-1 text-sm">
                        Buy 1
                    </Button>
                    <Button onClick={() => buyMaxAnimal(type)} disabled={!canAfford || !hasCapacity} className="flex-1 text-sm">
                        Buy Max
                    </Button>
                </div>
            </div>
        );
    };

    return (
        <Card className="flex flex-col p-0">
            <h3 className="font-bold text-xl p-3 bg-farm-primary/10">{buildingName}</h3>
            <div className="p-3 flex flex-col space-y-3">
                {femaleType && renderAnimalInfo(femaleType)}
                {maleType && renderAnimalInfo(maleType)}
            </div>
        </Card>
    );
};

export default AnimalGroupCard;
