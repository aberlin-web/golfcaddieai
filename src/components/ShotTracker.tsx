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
  const [isTracking, setIsTracking] = useState(false);
  const [startCoords, setStartCoords] = useState<{lat: number, lng: number} | null>(null);

  const startShot = async () => {
    setIsTracking(true);
    try {
      // Use dynamic import to avoid issues on non-browser environments if any
      const { getCurrentPosition } = await import('@/lib/geo');
      const pos = await getCurrentPosition();
      console.log('GPS Start pos:', pos);
      setStartCoords(pos);
    } catch (e) {
      console.error('GPS error', e);
      setIsTracking(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submit triggered, isTracking:', isTracking);

    let finalDistance = distance;
    let endCoords = null;

    if (isTracking && startCoords) {
      try {
        const { getCurrentPosition, calculateDistance } = await import('@/lib/geo');
        const pos = await getCurrentPosition();
        console.log('GPS End pos:', pos);
        endCoords = pos;
        finalDistance = Math.round(calculateDistance(startCoords, endCoords));
      } catch (err) {
        console.error('Failed to get end position', err);
      }
    }

    onAddShot({
      clubId,
      distance: finalDistance,
      startLie,
      endLie,
      remainingDistance: 0,
      isGoalReached: endLie === 'Green' || endLie === 'Fairway',
      startCoords: startCoords || undefined,
      endCoords: endCoords || undefined,
    });

    setIsTracking(false);
    setStartCoords(null);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-4">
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

      <div className="flex gap-2">
        {!isTracking ? (
          <button
            type="button"
            onClick={startShot}
            className="flex-1 bg-blue-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-blue-700 transition shadow-lg active:scale-95"
          >
            📍 Starta Slag (GPS)
          </button>
        ) : (
          <button
            type="button"
            onClick={(e) => handleSubmit(e as any)}
            className="flex-1 bg-green-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-green-700 transition shadow-lg active:scale-95"
          >
            ✅ Avsluta Slag
          </button>
        )}
      </div>
    </div>
  );
};
