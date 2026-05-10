import React, { useState } from 'react';
import { useGameStore } from './store/gameStore';
import { TopCardDisplay } from './components/TopCardDisplay';
import { InventoryDisplay } from './components/InventoryDisplay';

export const GameView: React.FC = () => {
  const {
    conviction, mainDeck, inventory, potions,
    initializeGame, drawNextCard, spendConviction, rollDice, pullRandomItem, pullRandomPotion
  } = useGameStore();

  const [lastRoll, setLastRoll] = useState<number | null>(null);

  const handleRoll = () => {
    const result = rollDice();
    setLastRoll(result);
  };

  const topCard = mainDeck.length > 0 ? mainDeck[0] : null;

  return (
    <div className="min-h-screen bg-gray-200 text-gray-900 p-8 font-sans flex flex-col md:flex-row gap-8">

      {/* Left Column: Deck & Core Gameplay */}
      <div className="flex-1 flex flex-col gap-6 items-center">
        <h1 className="text-3xl font-black mb-4">Unnamed Roguelite</h1>

        <div className="flex gap-4 mb-4">
          <button onClick={initializeGame} className="bg-gray-800 text-white px-4 py-2 rounded shadow hover:bg-gray-700 active:bg-gray-900">
            {mainDeck.length === 0 ? "Start Game" : "Restart Game"}
          </button>
        </div>

        <div className="flex justify-center w-full max-w-lg mb-4">
          <div className="bg-white p-4 rounded-xl shadow w-full flex justify-between items-center text-lg font-bold">
            <div>Conviction: <span className={conviction <= 3 ? "text-red-600" : "text-green-600"}>{conviction}</span></div>
            <div>Cards left: {mainDeck.length}</div>
          </div>
        </div>

        <TopCardDisplay card={topCard} />

        <div className="flex gap-4 mt-6">
          <button
            onClick={drawNextCard}
            disabled={mainDeck.length === 0}
            className="bg-blue-600 text-white px-6 py-2 rounded shadow font-bold disabled:opacity-50 hover:bg-blue-500"
          >
            Resolve & Next Card
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow w-full max-w-lg mt-4 flex flex-col items-center">
          <h3 className="font-bold text-lg mb-4">Action Panel</h3>
          <div className="flex gap-4 mb-4">
             <button onClick={() => spendConviction(1)} className="bg-yellow-500 text-white px-4 py-2 rounded shadow font-bold hover:bg-yellow-400">
              Spend 1 Conviction (+1 Roll)
            </button>
             <button onClick={handleRoll} className="bg-purple-600 text-white px-6 py-2 rounded shadow font-bold hover:bg-purple-500">
              Roll 1d6
            </button>
          </div>
          {lastRoll !== null && (
            <div className="text-xl font-black">
              You rolled: <span className="text-purple-600 text-2xl">{lastRoll}</span>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Inventory & Pool Testing */}
      <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow-lg h-fit">
        <h2 className="text-2xl font-black mb-6 border-b-2 border-gray-800 pb-2">Inventory</h2>
        <InventoryDisplay items={inventory} potions={potions} />

        <div className="mt-8 pt-6 border-t-2 border-gray-200">
          <h3 className="font-bold text-lg mb-4 text-gray-700">Debug / Test Pools</h3>
          <div className="flex flex-col gap-3">
            <button onClick={() => pullRandomItem()} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded text-sm font-medium border border-gray-400">
              Pull Random Item (Any Lvl)
            </button>
            <button onClick={() => pullRandomItem(1)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded text-sm font-medium border border-gray-400">
              Pull Random Item (Lvl 1)
            </button>
            <button onClick={() => pullRandomPotion()} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded text-sm font-medium border border-gray-400">
              Pull Random Potion (Any Lvl)
            </button>
            <button onClick={() => pullRandomPotion(1, "Positive")} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded text-sm font-medium border border-gray-400">
              Pull Positive Potion (Lvl 1)
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};
