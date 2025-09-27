
import React from 'react';
import { useStore } from '../store';
import { RESOURCE_DATA, ANIMAL_DATA, MACHINE_DATA } from '../constants';
import { ResourceType } from '../types';
import Card from './ui/Card';
import ResourceDisplay from './ResourceDisplay';
import AnimalProductionCard from './AnimalProductionCard';
import MachineProductionCard from './MachineProductionCard';
import Button from './ui/Button';

const FarmPanel: React.FC = () => {
    const { ownedAnimalTypes, ownedMachineTypes, sellAllResources, resources } = useStore(state => {
        const animalTypes = new Set(state.gameState.animals.map(a => a.type));
        const machineTypes = (Object.keys(state.gameState.machines) as (keyof typeof state.gameState.machines)[])
            .filter(id => state.gameState.machines[id] > 0);
        
        return {
            ownedAnimalTypes: Array.from(animalTypes).sort((a, b) => 
                // FIX: Cast sorting parameters to string to handle 'unknown' type inference issue.
                Object.keys(ANIMAL_DATA).indexOf(String(a)) - Object.keys(ANIMAL_DATA).indexOf(String(b))
            ),
            ownedMachineTypes: machineTypes.sort((a, b) => 
                // FIX: Cast sorting parameters to string to handle 'string | number | symbol' type inference issue.
                Object.keys(MACHINE_DATA).indexOf(String(a)) - Object.keys(MACHINE_DATA).indexOf(String(b))
            ),
            sellAllResources: state.sellAllResources,
            resources: state.gameState.resources,
        }
    });

    // FIX: Cast amount to number to handle 'unknown' type inference issue.
    const hasResourcesToSell = Object.values(resources).some(amount => Number(amount) > 0);

    const rawResources = (Object.keys(RESOURCE_DATA) as ResourceType[]).filter(
        key => !RESOURCE_DATA[key].processedFrom
    );

    return (
        <div className="space-y-6">
            <Card className="p-4">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xl font-semibold">My Goods</h3>
                    <Button onClick={sellAllResources} disabled={!hasResourcesToSell}>
                        Sell All Goods
                    </Button>
                </div>
                <div className="space-y-4">
                    {rawResources.map(rawType => {
                        const processedType = (Object.keys(RESOURCE_DATA) as ResourceType[]).find(
                            pType => RESOURCE_DATA[pType].processedFrom === rawType
                        );
                        return (
                            <div key={rawType} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 border-b border-farm-primary/10 pb-4 last:border-b-0 last:pb-0">
                                <ResourceDisplay resourceType={rawType} />
                                {processedType && <ResourceDisplay resourceType={processedType} />}
                            </div>
                        )
                    })}
                </div>
            </Card>

             <Card className="p-4">
                 <h3 className="text-xl font-semibold mb-3">My Animals</h3>
                 {ownedAnimalTypes.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {ownedAnimalTypes.map(type => (
                            <AnimalProductionCard key={type} animalType={type} />
                        ))}
                    </div>
                 ) : (
                    <p className="text-center text-farm-text/70 py-8">You don't own any animals yet. Visit the shop to get started!</p>
                 )}
            </Card>

            {ownedMachineTypes.length > 0 && (
                <Card className="p-4">
                     <h3 className="text-xl font-semibold mb-3">Production Machines</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {ownedMachineTypes.map(type => (
                            <MachineProductionCard key={type} machineId={type} />
                        ))}
                    </div>
                </Card>
            )}
        </div>
    );
};

export default FarmPanel;
