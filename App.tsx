import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useStore } from './store';

import Header from './components/Header';
import TabButton from './components/ui/TabButton';
import LoadingSpinner from './components/ui/LoadingSpinner';
import NotificationContainer from './components/NotificationContainer';

const ShopPanel = lazy(() => import('./components/ShopPanel'));
const UpgradesPanel = lazy(() => import('./components/UpgradesPanel'));
const BuildingsPanel = lazy(() => import('./components/BuildingsPanel'));
const ProductionPanel = lazy(() => import('./components/ProductionPanel'));
const FarmPanel = lazy(() => import('./components/FarmPanel'));
const StatsPanel = lazy(() => import('./components/StatsPanel'));
const EventLogPanel = lazy(() => import('./components/EventLogPanel'));
const GameOverModal = lazy(() => import('./components/GameOverModal'));
const EventModal = lazy(() => import('./components/EventModal'));

type Tab = 'Farm' | 'Shop' | 'Buildings' | 'Production' | 'Upgrades' | 'Stats' | 'Log';

const App: React.FC = () => {
    const { gameOver, activeEvent, tick, isInitialized, initialize } = useStore(state => ({
        gameOver: state.gameState.gameOver,
        activeEvent: state.gameState.activeEvent,
        tick: state.tick,
        isInitialized: state.isInitialized,
        initialize: state.initialize
    }));
    const [activeTab, setActiveTab] = useState<Tab>('Farm');
    
    useEffect(() => {
        initialize();
    }, [initialize]);

    useEffect(() => {
        if (!isInitialized) return;
        
        const gameLoop = setInterval(() => {
            tick(Date.now());
        }, 1000);

        return () => clearInterval(gameLoop);
    }, [tick, isInitialized]);

    if (!isInitialized) {
        return (
            <div className="bg-farm-bg text-farm-text min-h-screen font-sans p-4 flex items-center justify-center">
                <LoadingSpinner />
            </div>
        );
    }

    const renderPanel = () => {
        switch (activeTab) {
            case 'Farm': return <FarmPanel />;
            case 'Shop': return <ShopPanel />;
            case 'Buildings': return <BuildingsPanel />;
            case 'Production': return <ProductionPanel />;
            case 'Upgrades': return <UpgradesPanel />;
            case 'Stats': return <StatsPanel />;
            case 'Log': return <EventLogPanel />;
            default: return null;
        }
    };

    return (
        <div className="bg-farm-bg-dark text-farm-text min-h-screen font-sans p-4">
            <NotificationContainer />
            <div className="container mx-auto max-w-7xl space-y-4">
                <Header />
                <main className="relative">
                    <div className="mb-[-1px] z-10 relative">
                        <TabButton isActive={activeTab === 'Farm'} onClick={() => setActiveTab('Farm')}>Farm</TabButton>
                        <TabButton isActive={activeTab === 'Shop'} onClick={() => setActiveTab('Shop')}>Shop</TabButton>
                        <TabButton isActive={activeTab === 'Buildings'} onClick={() => setActiveTab('Buildings')}>Buildings</TabButton>
                        <TabButton isActive={activeTab === 'Production'} onClick={() => setActiveTab('Production')}>Production</TabButton>
                        <TabButton isActive={activeTab === 'Upgrades'} onClick={() => setActiveTab('Upgrades')}>Upgrades</TabButton>
                        <TabButton isActive={activeTab === 'Stats'} onClick={() => setActiveTab('Stats')}>Stats</TabButton>
                        <TabButton isActive={activeTab === 'Log'} onClick={() => setActiveTab('Log')}>Log</TabButton>
                    </div>
                    <div className="bg-farm-bg p-6 rounded-b-xl rounded-r-xl border border-farm-primary/20 shadow-lg min-h-[60vh]">
                        <Suspense fallback={<LoadingSpinner />}>
                            {renderPanel()}
                        </Suspense>
                    </div>
                </main>
            </div>
            <Suspense fallback={<div />}>
                {gameOver && <GameOverModal />}
                {activeEvent && <EventModal />}
            </Suspense>
        </div>
    );
};

export default App;