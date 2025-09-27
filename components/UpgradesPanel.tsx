
import React from 'react';
import { useStore } from '../store';
import { UPGRADE_DATA, UPGRADE_CATEGORIES } from '../constants';
import { UpgradeId, UpgradeCategory } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import { formatNumber } from '../utils';

const UpgradesPanel: React.FC = () => {
    const { upgrades, money, buyUpgrade } = useStore(state => ({
        upgrades: state.gameState.upgrades,
        money: state.gameState.money,
        buyUpgrade: state.buyUpgrade,
    }));

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-farm-primary">Upgrades</h2>
            <div className="space-y-6">
                {(Object.keys(UPGRADE_CATEGORIES) as UpgradeCategory[]).map(category => (
                    <div key={category}>
                        <h3 className="text-xl font-semibold mb-2">{UPGRADE_CATEGORIES[category]}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {(Object.keys(UPGRADE_DATA) as UpgradeId[])
                                .filter(id => UPGRADE_DATA[id].category === category)
                                .map(id => {
                                    const data = UPGRADE_DATA[id];
                                    const isPurchased = upgrades[id];
                                    const canAfford = money >= data.cost;
                                    const prereqMet = !data.prereq || upgrades[data.prereq];
                                    const canBuy = !isPurchased && canAfford && prereqMet;

                                    return (
                                        <Card key={id} className={`p-4 flex flex-col space-y-2 ${isPurchased ? 'bg-green-900/20' : ''}`}>
                                            <div className="flex items-start space-x-3">
                                                <div className="flex-shrink-0 bg-farm-primary/10 p-2 rounded-lg">
                                                    <data.icon className="w-8 h-8 text-farm-primary" />
                                                </div>
                                                <div className="flex-grow">
                                                    <h4 className="font-bold">{data.name}</h4>
                                                    <p className="text-sm text-farm-text/80">{data.description}</p>
                                                </div>
                                            </div>
                                            <div className="flex justify-end items-center pt-2">
                                                {isPurchased ? (
                                                    <span className="font-bold text-green-400">Purchased</span>
                                                ) : (
                                                    <Button onClick={() => buyUpgrade(id)} disabled={!canBuy}>
                                                        ${formatNumber(data.cost)}
                                                    </Button>
                                                )}
                                            </div>
                                        </Card>
                                    );
                                })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UpgradesPanel;
