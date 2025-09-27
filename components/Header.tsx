
import React from 'react';
import { useStore } from '../store';
import { formatNumber, formatTime } from '../utils';
import CoinIcon from './icons/CoinIcon';

const Header: React.FC = () => {
    const { money, rentDueDate, currentRentAmount } = useStore(state => state.gameState);
    const [timeRemaining, setTimeRemaining] = React.useState(rentDueDate - Date.now());

    React.useEffect(() => {
        const timer = setInterval(() => {
            setTimeRemaining(rentDueDate - Date.now());
        }, 1000);
        return () => clearInterval(timer);
    }, [rentDueDate]);

    return (
        <header className="bg-farm-secondary p-4 rounded-lg shadow-lg flex justify-between items-center border-2 border-farm-primary/50">
            <h1 className="text-3xl font-bold text-white tracking-wider">Farm Tycoon</h1>
            <div className="flex items-center space-x-6 text-white text-lg">
                <div className="flex items-center space-x-2 bg-black/20 px-4 py-2 rounded-full">
                    <CoinIcon className="w-8 h-8" />
                    <span className="font-semibold text-xl" title={money.toFixed(2)}>{formatNumber(money)}</span>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-sm opacity-80">Rent Due In: <span className="font-bold text-yellow-300">{formatTime(timeRemaining)}</span></span>
                    <span className="text-sm opacity-80">Next Rent: <span className="font-bold text-red-400">${formatNumber(currentRentAmount)}</span></span>
                </div>
            </div>
        </header>
    );
};

export default Header;
