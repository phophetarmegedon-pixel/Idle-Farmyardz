
import React from 'react';
import { useStore } from '../store';
import { ResourceType } from '../types';
import { RESOURCE_DATA } from '../constants';
import { formatNumber } from '../utils';
import Card from './ui/Card';
import Button from './ui/Button';
import Tooltip from './ui/Tooltip';

interface ResourceDisplayProps {
    resourceType: ResourceType;
}

const ResourceDisplay: React.FC<ResourceDisplayProps> = ({ resourceType }) => {
    const { amount, sellResource, price } = useStore(state => ({
        amount: state.gameState.resources[resourceType],
        sellResource: state.sellResource,
        price: state.getResourcePrice(resourceType),
    }));
    const data = RESOURCE_DATA[resourceType];
    const totalValue = amount * price;

    return (
        <Card className="p-3 flex flex-col items-center justify-center text-center bg-farm-bg-dark/30">
            <data.icon className="w-8 h-8 mb-1" />
            <span className="font-semibold">{data.name}</span>
            <span className="text-lg font-bold text-yellow-300" title={amount.toString()}>{formatNumber(amount)}</span>

            <Tooltip text={`Base price: $${data.basePrice.toFixed(2)}`}>
                <span className="text-xs text-green-500 cursor-help">
                    ${formatNumber(price)}/ea
                </span>
            </Tooltip>

            <Button
                onClick={() => sellResource(resourceType)}
                disabled={amount === 0}
                className="text-xs px-2 py-1 mt-2"
            >
                Sell (${formatNumber(totalValue)})
            </Button>
        </Card>
    );
};

export default ResourceDisplay;
