
import React from 'react';
import { useStore } from '../store';
import { MachineId } from '../types';
import { MACHINE_DATA, RESOURCE_DATA } from '../constants';
import { formatNumber } from '../utils';
import Card from './ui/Card';
import Tooltip from './ui/Tooltip';

interface MachineProductionCardProps {
    machineId: MachineId;
}

const MachineProductionCard: React.FC<MachineProductionCardProps> = ({ machineId }) => {
    const { level, totalProduction, moneyPerSecond } = useStore(state => {
        return {
            level: state.getMachineLevel(machineId),
            totalProduction: state.getTotalMachineProduction(machineId),
            moneyPerSecond: state.getMachineMoneyPerSecond(machineId),
        };
    });

    const data = MACHINE_DATA[machineId];
    const productionText = `${formatNumber(totalProduction)} ${RESOURCE_DATA[data.produces].name}/s`;
    const productionTooltip = `Base: ${data.baseProductionRate}/s per level. Your Lvl ${level} machine produces ${formatNumber(totalProduction)}/s.`;

    return (
        <Card className="p-4">
            <div className="flex items-center space-x-4">
                <data.icon className="w-12 h-12 flex-shrink-0" />
                <div className="flex-grow">
                    <div className="flex justify-between items-start">
                        <h4 className="font-bold text-lg">{data.name}</h4>
                        <p className="font-semibold">Lvl: {level}</p>
                    </div>
                    {moneyPerSecond > 0 && (
                        <p className="text-xs text-green-600 font-semibold">+${formatNumber(moneyPerSecond)}/s</p>
                    )}
                     <Tooltip text={productionTooltip}>
                        <p className="text-sm text-farm-text/80 cursor-help">{productionText}</p>
                    </Tooltip>
                </div>
            </div>
            {/* We can add a progress bar here later if machines get production cycles */}
        </Card>
    );
};

export default MachineProductionCard;
