import React from 'react';
import { useStore } from '../store';
import Toast from './ui/Toast';

const NotificationContainer: React.FC = () => {
    const notifications = useStore(state => state.gameState.notifications);

    return (
        <div className="fixed top-4 right-4 z-50 w-full max-w-sm space-y-3">
            {notifications.map(notification => (
                <Toast key={notification.id} notification={notification} />
            ))}
        </div>
    );
};

export default NotificationContainer;
