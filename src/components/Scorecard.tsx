'use client';

import React from 'react';
import { Hole } from '@/lib/types';

interface ScorecardProps {
  holes: Hole[];
  onScoreUpdate: (holeNumber: number, score: number) => void;
}

export const Scorecard: React.FC<ScorecardProps> = ({ holes, onScoreUpdate }) => {
  const totalPar = holes.reduce((acc, h) => acc + h.par, 0);
  const totalScore = holes.reduce((acc, h) => acc + h.score, 0);

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow p-4">
      <table className="min-w-full text-center border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Hål</th>
            {holes.map((h) => (
              <th key={h.holeNumber} className="border p-2">{h.holeNumber}</th>
            ))}
            <th className="border p-2 font-bold">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-2 font-semibold">Par</td>
            {holes.map((h) => (
              <td key={h.holeNumber} className="border p-2">{h.par}</td>
            ))}
            <td className="border p-2 font-bold">{totalPar}</td>
          </tr>
          <tr>
            <td className="border p-2 font-semibold">Resultat</td>
            {holes.map((h) => (
              <td key={h.holeNumber} className="border p-2">
                <input
                  type="number"
                  className="w-10 text-center border rounded"
                  value={h.score || ''}
                  onChange={(e) => onScoreUpdate(h.holeNumber, parseInt(e.target.value) || 0)}
                />
              </td>
            ))}
            <td className="border p-2 font-bold">{totalScore}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
