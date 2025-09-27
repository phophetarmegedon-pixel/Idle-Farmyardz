import React from 'react';
import { useStore } from '../store';
import { MachineId } from '../types';
import { MACHINE_DATA } from '../constants';
import Card from './ui/Card';
import Button from './ui/Button';
import { formatNumber } from '../utils';

const ProductionPanel: React.FC = () => {
    const { getMachineLevel, getNextMachineCost, buyMachine, buyMaxMachine, money } = useStore(state => ({
        getMachineLevel: state.getMachineLevel,
        getNextMachineCost: state.getNextMachineCost,
        buyMachine: state.buyMachine,
        buyMaxMachine: state.buyMaxMachine,
        money: state.gameState.money,
    }));

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-farm-primary">Production Machines</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {(Object.keys(MACHINE_DATA) as MachineId[]).map(id => {
                    const data = MACHINE_DATA[id];
                    const level = getMachineLevel(id);
                    const cost = getNextMachineCost(id);
                    const canAfford = money >= cost;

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
                                    </div>
                                    <div className="text-right flex-shrink-0 ml-4">
                                        <p className="font-semibold">Lvl: {level}</p>
                                        <p className="text-sm text-yellow-400">${formatNumber(cost)}</p>
                                    </div>
                                </div>
                                <div className="flex space-x-2 mt-2">
                                    <Button onClick={() => buyMachine(id)} disabled={!canAfford} className="flex-1 text-sm">
                                        Buy 1
                                    </Button>
                                    <Button onClick={() => buyMaxMachine(id)} disabled={!canAfford} className="flex-1 text-sm">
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

export default ProductionPanel;