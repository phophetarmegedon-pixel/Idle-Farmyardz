import React from 'react';
import { useStore } from '../store';
import { AnimalType } from '../types';
import { ANIMAL_DATA, RESOURCE_DATA } from '../constants';
import { formatNumber } from '../utils';
import Card from './ui/Card';
import Tooltip from './ui/Tooltip';

interface AnimalProductionCardProps {
    animalType: AnimalType;
}

const AnimalProductionCard: React.FC<AnimalProductionCardProps> = ({ animalType }) => {
    const { count, totalProduction, progress, getProductionBoost, getBreedingBoost, getMoneyPerSecond } = useStore(state => {
        const animalsOfType = state.gameState.animals.filter(a => a.type === animalType);
        const firstAnimal = animalsOfType[0];
        return {
            count: animalsOfType.length,
            totalProduction: state.getTotalProduction(animalType),
            progress: firstAnimal ? (firstAnimal.productionProgress || 0) * 100 : 0,
            getProductionBoost: state.getProductionBoost,
            getBreedingBoost: state.getBreedingBoost,
            getMoneyPerSecond: state.getMoneyPerSecond,
        };
    });

    const data = ANIMAL_DATA[animalType];
    const moneyPerSecond = getMoneyPerSecond(animalType);

    let productionText: string;
    let productionTooltip: string;

    if (data.produces.type === 'resource') {
        const resourceData = RESOURCE_DATA[data.produces.id];
        productionText = `${formatNumber(totalProduction)} ${resourceData.name}/s`;
        const boost = getProductionBoost(animalType);
        productionTooltip = `Base: ${data.baseProduction}/s per animal. Boost: x${formatNumber(boost)}. Synergy affects total output.`;
    } else {
        productionText = `${formatNumber(totalProduction * 100)}% chance/s`;
        const boost = getBreedingBoost(animalType);
        productionTooltip = `Base: ${data.baseProduction * 100}%/s per animal. Boost: x${formatNumber(boost)}. Synergy affects total output.`;
    }
    
    return (
        <Card className="p-4">
            <div className="flex items-center space-x-4">
                <data.icon className="w-12 h-12 flex-shrink-0" />
                <div className="flex-grow">
                    <div className="flex justify-between items-start">
                        <h4 className="font-bold text-lg">{data.name}</h4>
                        <p className="font-semibold">x{count}</p>
                    </div>
                    {data.produces.type === 'resource' && moneyPerSecond > 0 && (
                        <p className="text-xs text-green-600 font-semibold">+${formatNumber(moneyPerSecond)}/s</p>
                    )}
                     <Tooltip text={productionTooltip}>
                        <p className="text-sm text-farm-text/80 cursor-help">{productionText}</p>
                    </Tooltip>
                </div>
            </div>
            <div className="mt-3">
                <div className="w-full bg-farm-bg-dark rounded-full h-2.5">
                    <div 
                        className="bg-blue-500 h-2.5 rounded-full transition-all duration-200" 
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
                <p className="text-xs text-right mt-1 opacity-70">Next Production: {progress.toFixed(0)}%</p>
            </div>
        </Card>
    );
};

export default AnimalProductionCard;