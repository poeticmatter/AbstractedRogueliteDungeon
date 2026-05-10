import React from 'react';
import type { Item, Potion } from '../types';

interface InventoryDisplayProps {
  items: Item[];
  potions: Potion[];
}

export const InventoryDisplay: React.FC<InventoryDisplayProps> = ({ items, potions }) => {
  return (
    <div className="flex flex-col gap-6 w-full max-w-md">
      <div>
        <h3 className="font-bold text-lg mb-2 border-b border-gray-300 pb-1">Items ({items.length})</h3>
        {items.length === 0 ? (
          <p className="text-gray-500 italic text-sm">No items yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <li key={item.id} className="bg-gray-100 p-2 rounded text-sm flex justify-between items-center shadow-sm">
                <div>
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-xs text-gray-500 ml-2">Lvl {item.level}</span>
                </div>
                <span className="text-xs bg-blue-100 text-blue-800 px-1 py-0.5 rounded">{item.isPassive ? 'Passive' : 'Active'}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h3 className="font-bold text-lg mb-2 border-b border-gray-300 pb-1">Potions ({potions.length})</h3>
        {potions.length === 0 ? (
          <p className="text-gray-500 italic text-sm">No potions yet.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {potions.map((potion) => (
              <li key={potion.id} className="bg-gray-100 p-2 rounded text-sm flex justify-between items-center shadow-sm">
                <div>
                  <span className="font-semibold">{potion.isIdentified ? potion.name : "Unidentified Potion"}</span>
                  <span className="text-xs text-gray-500 ml-2">Lvl {potion.level}</span>
                </div>
                <span className={`text-xs px-1 py-0.5 rounded ${potion.valence === 'Positive' ? 'bg-green-100 text-green-800' : potion.valence === 'Negative' ? 'bg-red-100 text-red-800' : 'bg-gray-200'}`}>
                  {potion.valence}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
