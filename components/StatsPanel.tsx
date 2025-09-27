
import React from 'react';
import { useStore } from '../store';
import { formatNumber, formatTime } from '../utils';
import Button from './ui/Button';
import Card from './ui/Card';

const StatsPanel: React.FC = () => {
    const { stats, restartGame } = useStore(state => ({
        stats: state.gameState.stats,
        restartGame: state.restartGame,
    }));
    const [timePlayed, setTimePlayed] = React.useState(Date.now() - stats.gameStartTime);

    React.useEffect(() => {
        const timer = setInterval(() => {
            setTimePlayed(Date.now() - stats.gameStartTime);
        }, 1000);
        return () => clearInterval(timer);
    }, [stats.gameStartTime]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 text-farm-primary">Statistics</h2>
            <Card className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
                    <p><strong>Time Played:</strong> {formatTime(timePlayed)}</p>
                    <p><strong>Total Money Earned:</strong> ${formatNumber(stats.totalMoneyEarned)}</p>
                    <p><strong>Total Resources Sold:</strong> {formatNumber(stats.totalResourcesSold)}</p>
                </div>
            </Card>

            <div className="mt-8">
                 <h3 className="text-xl font-semibold mb-2 text-red-500">Danger Zone</h3>
                 <Card className="p-6 border-red-500/50">
                    <p className="mb-4">Restarting the game will completely erase your current progress.</p>
                    <Button 
                        onClick={() => {
                            if(window.confirm('Are you sure you want to restart the game? All progress will be lost.')) {
                                restartGame();
                            }
                        }}
                        className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
                    >
                        Restart Game
                    </Button>
                 </Card>
            </div>
        </div>
    );
};

export default StatsPanel;
