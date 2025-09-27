
import React from 'react';
import { useStore } from '../store';
import Card from './ui/Card';
import Button from './ui/Button';
import { formatNumber, formatTime } from '../utils';

const GameOverModal: React.FC = () => {
    const { stats, restartGame } = useStore(state => ({
        stats: state.gameState.stats,
        restartGame: state.restartGame,
    }));
    const timePlayed = Date.now() - stats.gameStartTime;

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <Card className="w-full max-w-md p-6 border-2 border-red-500">
                <h2 className="text-3xl font-bold text-center text-red-500 mb-4">Game Over</h2>
                <p className="text-center text-lg mb-6">You failed to pay the rent!</p>

                <div className="space-y-2 mb-6">
                    <h3 className="text-xl font-semibold text-center">Final Stats</h3>
                    <p><strong>Time Played:</strong> {formatTime(timePlayed)}</p>
                    <p><strong>Total Money Earned:</strong> ${formatNumber(stats.totalMoneyEarned)}</p>
                    <p><strong>Total Resources Sold:</strong> {formatNumber(stats.totalResourcesSold)}</p>
                </div>

                <Button onClick={restartGame} className="w-full">
                    Play Again
                </Button>
            </Card>
        </div>
    );
};

export default GameOverModal;
