'use client';

import React from 'react';

interface BanguideProps {
  holeNumber: number;
  par: number;
  distance: number;
  recommendation?: string;
}

export const Banguide: React.FC<BanguideProps> = ({ holeNumber, par, distance, recommendation }) => {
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

      <div className="h-64 bg-green-200 rounded-lg border-4 border-green-300 relative flex items-center justify-center">
        {/* Mock representation of a golf hole */}
        <div className="absolute top-4 w-12 h-12 bg-green-500 rounded-full border-2 border-green-600 flex items-center justify-center">
          <div className="w-2 h-2 bg-black rounded-full" />
        </div>
        <div className="w-16 h-40 bg-green-400 border-x-4 border-green-300" />
        <div className="absolute bottom-4 w-10 h-10 bg-green-100 border-2 border-green-200" />

        <span className="text-green-800 font-mono text-xs opacity-50 uppercase tracking-widest">Visualisering kommer snart</span>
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
