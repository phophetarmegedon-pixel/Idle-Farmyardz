
import React from 'react';
import { useStore } from '../store';
import { EVENT_DEFINITIONS } from '../constants';
import Card from './ui/Card';
import Button from './ui/Button';
import { GameEvent, GameEventId } from '../types';

const EventModal: React.FC = () => {
    const { activeEvent, handleEventAction } = useStore(state => ({
        activeEvent: state.gameState.activeEvent,
        handleEventAction: state.handleEventAction
    }));

    if (!activeEvent) return null;

    const definition = EVENT_DEFINITIONS[activeEvent.id];
    // FIX: Provide explicit types to satisfy TypeScript when calling generic functions.
    // The cast here is necessary because TypeScript can't correlate
    // `activeEvent.id` with `activeEvent.payload` when indexing a mapped type.
    // We know it's safe because of the GameEvent discriminated union.
    const description = (definition.getDescription as (payload: any) => string)(activeEvent.payload);
    const actions = (definition.actions as (payload: any) => { id: string, label: string }[])(activeEvent.payload);

    const typeColorClasses = {
        positive: 'border-green-500',
        negative: 'border-red-500',
        neutral: 'border-farm-primary',
    };
    
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <Card className={`w-full max-w-lg p-6 border-2 ${typeColorClasses[definition.type]}`}>
                <div className="flex items-center space-x-4 mb-4">
                    <definition.icon className="w-12 h-12 flex-shrink-0" />
                    <h2 className="text-2xl font-bold">{definition.title}</h2>
                </div>
                
                <p className="text-farm-text/90 mb-6">{description}</p>
                
                <div className="flex justify-end space-x-3">
                    {actions.map((action: { id: string; label: string }) => (
                        <Button key={action.id} onClick={() => handleEventAction(action.id)}>
                            {action.label}
                        </Button>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default EventModal;