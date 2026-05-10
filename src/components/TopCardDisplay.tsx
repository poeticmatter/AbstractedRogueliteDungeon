import React from 'react';
import type { Card } from '../types';

interface TopCardDisplayProps {
  card: Card | null;
}

export const TopCardDisplay: React.FC<TopCardDisplayProps> = ({ card }) => {
  if (!card) {
    return (
      <div className="w-64 h-80 border-2 border-dashed border-gray-400 rounded-xl flex items-center justify-center text-gray-500">
        Deck Empty
      </div>
    );
  }

  return (
    <div className="w-64 h-80 bg-white border-2 border-gray-800 rounded-xl shadow-lg p-4 flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg leading-tight">{card.name}</h3>
        <span className="text-xs font-semibold bg-gray-200 px-2 py-1 rounded">Lvl {card.level}</span>
      </div>
      <div className="text-sm font-medium text-gray-600 mb-4">{card.type}</div>
      <div className="flex-1 bg-gray-50 p-3 rounded border border-gray-200 text-sm">
        {card.description}
      </div>
    </div>
  );
};
