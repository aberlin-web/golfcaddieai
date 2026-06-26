'use client';

import React from 'react';

interface BanguideProps {
  holeNumber: number;
  par: number;
  distance: number;
  recommendation?: string;
}

export const Banguide: React.FC<BanguideProps> = ({ holeNumber, par, distance, recommendation }) => {
  const [aimPoint, setAimPoint] = React.useState({ x: 50, y: 20 });

  const handleAimClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setAimPoint({ x, y });
  };

  return (
    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 relative overflow-hidden">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-3xl font-black text-blue-900">HÅL {holeNumber}</h2>
          <p className="text-blue-700 font-bold">Par {par} | {distance}m</p>
        </div>
        <div className="bg-white px-3 py-1 rounded-full text-sm font-bold text-blue-600 shadow-sm">
          Banguide
        </div>
      </div>

      <div
        className="h-64 bg-green-200 rounded-lg border-4 border-green-300 relative flex items-center justify-center cursor-crosshair"
        onClick={handleAimClick}
      >
        {/* Mock representation of a golf hole */}
        <div className="absolute top-4 w-12 h-12 bg-green-500 rounded-full border-2 border-green-600 flex items-center justify-center">
          <div className="w-2 h-2 bg-black rounded-full" />
        </div>
        <div className="w-16 h-40 bg-green-400 border-x-4 border-green-300" />
        <div className="absolute bottom-4 w-10 h-10 bg-green-100 border-2 border-green-200" />

        {/* Aim Point & Dispersion */}
        <div
          className="absolute w-8 h-8 border-2 border-red-500 rounded-full flex items-center justify-center transition-all duration-300"
          style={{ left: `${aimPoint.x}%`, top: `${aimPoint.y}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div className="w-1 h-1 bg-red-500 rounded-full" />
          <div className="absolute w-12 h-12 border border-red-300 border-dashed rounded-full opacity-50" />
        </div>

        <span className="absolute bottom-2 right-2 text-green-800 font-mono text-[10px] opacity-30 uppercase tracking-widest">Tryck för att sikta</span>
      </div>

      {recommendation && (
        <div className="mt-4 bg-yellow-100 border-l-4 border-yellow-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="text-2xl">🤖</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <span className="font-bold">AI Caddie rekommenderar:</span><br/>
                {recommendation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
