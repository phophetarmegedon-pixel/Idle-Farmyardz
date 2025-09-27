import React from 'react';
import { useStore } from '../store';
import { formatTimeAgo } from '../utils';
import { EVENT_DEFINITIONS } from '../constants';
import Card from './ui/Card';

const EventLogPanel: React.FC = () => {
    const eventLog = useStore(state => state.gameState.eventLog);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-farm-primary">Event Log</h2>
            <Card className="p-4 max-h-[60vh] overflow-y-auto">
                {eventLog.length === 0 ? (
                    <p className="text-center text-farm-text/70 py-8">No events have occurred yet.</p>
                ) : (
                    <ul className="space-y-3">
                        {eventLog.map((logEntry) => {
                            const definition = EVENT_DEFINITIONS[logEntry.eventId];
                             const typeClasses = {
                                positive: 'text-green-500',
                                negative: 'text-red-500',
                                neutral: 'text-blue-500',
                            };
                            return (
                                <li key={logEntry.id} className="flex items-start space-x-3 p-2 rounded-lg bg-farm-bg-dark/20">
                                    <div className={`flex-shrink-0 ${typeClasses[definition.type]}`}>
                                        <definition.icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex-grow">
                                        <p className="font-semibold text-farm-text">{definition.title}</p>
                                        <p className="text-sm text-farm-text/80">{logEntry.message}</p>
                                    </div>
                                    <p className="flex-shrink-0 text-xs text-farm-text/60">{formatTimeAgo(logEntry.timestamp)}</p>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </Card>
        </div>
    );
};

export default EventLogPanel;
