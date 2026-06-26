'use client';

import React, { useState } from 'react';
import { Club, LieType, Shot } from '@/lib/types';

interface ShotTrackerProps {
  clubs: Club[];
  onAddShot: (shot: Omit<Shot, 'id'>) => void;
}

export const ShotTracker: React.FC<ShotTrackerProps> = ({ clubs, onAddShot }) => {
  const [clubId, setClubId] = useState(clubs[0]?.id || '');
  const [distance, setDistance] = useState(0);
  const [startLie, setStartLie] = useState<LieType>('Tee');
  const [endLie, setEndLie] = useState<LieType>('Fairway');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddShot({
      clubId,
      distance,
      startLie,
      endLie,
      remainingDistance: 0, // Should be calculated or entered
      isGoalReached: endLie === 'Green' || endLie === 'Fairway',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
      <h3 className="text-xl font-bold mb-4">Registrera Slag</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Klubba</label>
          <select
            value={clubId}
            onChange={(e) => setClubId(e.target.value)}
            className="mt-1 block w-full border rounded-md p-2"
          >
            {clubs.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Distans (m)</label>
          <input
            type="number"
            value={distance}
            onChange={(e) => setDistance(parseInt(e.target.value))}
            className="mt-1 block w-full border rounded-md p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Från</label>
          <select
            value={startLie}
            onChange={(e) => setStartLie(e.target.value as LieType)}
            className="mt-1 block w-full border rounded-md p-2"
          >
            <option value="Tee">Tee</option>
            <option value="Fairway">Fairway</option>
            <option value="Rough">Rough</option>
            <option value="Sand">Sand</option>
            <option value="Green">Green</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Till</label>
          <select
            value={endLie}
            onChange={(e) => setEndLie(e.target.value as LieType)}
            className="mt-1 block w-full border rounded-md p-2"
          >
            <option value="Fairway">Fairway</option>
            <option value="Rough">Rough</option>
            <option value="Sand">Sand</option>
            <option value="Green">Green</option>
            <option value="Penalty">Plikt</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded hover:bg-green-700 transition"
      >
        Spara Slag
      </button>
    </form>
  );
};
