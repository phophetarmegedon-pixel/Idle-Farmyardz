import React, { useState, useEffect } from 'react';
import { EVENT_DEFINITIONS } from '../../constants';
import { Notification } from '../../types';
import { useStore } from '../../store';

interface ToastProps {
  notification: Notification;
}

const Toast: React.FC<ToastProps> = ({ notification }) => {
    const dismissNotification = useStore(state => state.dismissNotification);
    const [isExiting, setIsExiting] = useState(false);

    const definition = EVENT_DEFINITIONS[notification.eventId];
    const duration = 5000; // 5 seconds

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => dismissNotification(notification.id), 500); // Wait for animation
        }, duration);

        return () => clearTimeout(timer);
    }, [notification.id, dismissNotification]);

    const handleClose = () => {
        setIsExiting(true);
        setTimeout(() => dismissNotification(notification.id), 500);
    };

    const typeClasses = {
        positive: 'border-green-500 bg-green-500/10 text-green-800',
        negative: 'border-red-500 bg-red-500/10 text-red-800',
        neutral: 'border-blue-500 bg-blue-500/10 text-blue-800',
    };
    
    const progressClasses = {
        positive: 'bg-green-500/50',
        negative: 'bg-red-500/50',
        neutral: 'bg-blue-500/50',
    };

    return (
        <div className={`relative w-full max-w-sm rounded-lg shadow-lg overflow-hidden border-l-4 ${typeClasses[definition.type]} ${isExiting ? 'animate-toast-out' : 'animate-toast-in'}`}
             style={{ animationFillMode: 'forwards' }}>
            <div className="p-4 bg-farm-bg">
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                        <definition.icon className="h-6 w-6" />
                    </div>
                    <div className="ml-3 w-0 flex-1 pt-0.5">
                        <p className="text-sm font-medium text-farm-text">{definition.title}</p>
                        <p className="mt-1 text-sm text-farm-text/80">{notification.message}</p>
                    </div>
                    <div className="ml-4 flex-shrink-0 flex">
                        <button onClick={handleClose} className="inline-flex text-gray-400 rounded-md hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-farm-primary">
                            <span className="sr-only">Close</span>
                            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/10">
                <div
                    className={`h-full ${progressClasses[definition.type]}`}
                    style={{ animation: `progress-bar ${duration}ms linear forwards` }}
                />
            </div>
        </div>
    );
};

export default Toast;
