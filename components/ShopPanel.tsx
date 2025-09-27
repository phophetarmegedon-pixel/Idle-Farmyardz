
import React from 'react';
import { AnimalType, BuildingId } from '../types';
import { ANIMAL_DATA, BUILDING_DATA } from '../constants';
import AnimalGroupCard from './AnimalGroupCard';

const ShopPanel: React.FC = () => {
    const buildingOrder = [
        BuildingId.Coop,
        BuildingId.Barn,
        BuildingId.Pigsty,
        BuildingId.Sheepfold,
        BuildingId.GoatPen,
        BuildingId.Apiary
    ];
    
    const animalGroups = buildingOrder.map(buildingId => {
        const animalsInBuilding = Object.values(ANIMAL_DATA).filter(
            animal => animal.building === buildingId
        );
        const female = animalsInBuilding.find(a => !a.isMale);
        const male = animalsInBuilding.find(a => a.isMale);

        return {
            buildingId,
            buildingName: BUILDING_DATA[buildingId].name,
            female: female ? (Object.keys(ANIMAL_DATA) as AnimalType[]).find(key => ANIMAL_DATA[key] === female) : undefined,
            male: male ? (Object.keys(ANIMAL_DATA) as AnimalType[]).find(key => ANIMAL_DATA[key] === male) : undefined,
        }
    });

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-farm-primary">Animal Shop</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {animalGroups.map(({ buildingId, buildingName, female, male }) => 
                    (female || male) && (
                        <AnimalGroupCard 
                            key={buildingId}
                            buildingName={buildingName}
                            femaleType={female}
                            maleType={male}
                        />
                    )
                )}
            </div>
        </div>
    );
};

export default ShopPanel;
