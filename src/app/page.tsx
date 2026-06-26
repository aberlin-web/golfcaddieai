'use client';

import React, { useState } from 'react';
import { Scorecard } from '@/components/Scorecard';
import { ShotTracker } from '@/components/ShotTracker';
import { Banguide } from '@/components/Banguide';
import { Hole, PlayerStats, Shot } from '@/lib/types';
import { getCaddieAdvice, generateTrainingTips } from '@/lib/caddie';

const INITIAL_STATS: PlayerStats = {
  handicap: 18,
  averageStrokesGainedOffTheTee: -0.2,
  averageStrokesGainedApproach: -0.5,
  averageStrokesGainedAroundTheGreen: 0.1,
  averageStrokesGainedPutting: -1.2,
  clubs: [
    { id: '1', name: 'Driver', type: 'Driver', averageDistance: 210, accuracy: 0.5 },
    { id: '2', name: 'Järn 5', type: 'Iron', averageDistance: 170, accuracy: 0.6 },
    { id: '3', name: 'Järn 7', type: 'Iron', averageDistance: 145, accuracy: 0.7 },
    { id: '4', name: 'Järn 9', type: 'Iron', averageDistance: 120, accuracy: 0.8 },
    { id: '5', name: 'Sandwedge', type: 'Wedge', averageDistance: 85, accuracy: 0.85 },
  ]
};

const INITIAL_HOLES: Hole[] = Array.from({ length: 9 }, (_, i) => ({
  holeNumber: i + 1,
  par: i % 2 === 0 ? 4 : (i === 1 ? 5 : 3),
  distance: i % 2 === 0 ? 350 : (i === 1 ? 480 : 140),
  handicap: i + 1,
  shots: [],
  score: 0,
}));

export default function Home() {
  const [stats] = useState<PlayerStats>(INITIAL_STATS);
  const [holes, setHoles] = useState<Hole[]>(INITIAL_HOLES);
  const [currentHoleIndex, setCurrentHoleIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage
  React.useEffect(() => {
    const savedHoles = localStorage.getItem('golf-caddie-holes');
    if (savedHoles) {
      try {
        setHoles(JSON.parse(savedHoles));
      } catch (e) {
        console.error('Failed to load holes', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage
  React.useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('golf-caddie-holes', JSON.stringify(holes));
    }
  }, [holes, isLoaded]);

  const currentHole = holes[currentHoleIndex];
  const trainingTips = generateTrainingTips(stats);
  const caddieAdvice = getCaddieAdvice(currentHole.distance, currentHole.par, stats);

  const handleScoreUpdate = (holeNumber: number, score: number) => {
    setHoles(holes.map(h => h.holeNumber === holeNumber ? { ...h, score } : h));
  };

  const handleAddShot = (shot: Omit<Shot, 'id'>) => {
    console.log('Shot added:', shot);
    // In a real app, we would update the hole's shots and recalculate SG
    const updatedHoles = [...holes];
    updatedHoles[currentHoleIndex].shots.push({ ...shot, id: Date.now().toString() });
    setHoles(updatedHoles);
  };

  if (!isLoaded) return <div className="min-h-screen bg-green-900 flex items_center justify-center text-white font-bold">Laddar...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-8">
        <h1 className="text-4xl font-black text-green-800">GOLF CADDIE AI</h1>
        <p className="text-gray-600 font-medium">Din personliga guide till bättre golf</p>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Banguide & Shot Tracker */}
        <div className="lg:col-span-2 space-y-8">
          <Banguide
            holeNumber={currentHole.holeNumber}
            par={currentHole.par}
            distance={currentHole.distance}
            recommendation={caddieAdvice}
          />

          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {holes.map((h, i) => (
              <button
                key={h.holeNumber}
                onClick={() => setCurrentHoleIndex(i)}
                className={`px-4 py-2 rounded-full font-bold transition ${
                  currentHoleIndex === i ? 'bg-green-600 text-white' : 'bg-white text-green-800 border border-green-200'
                }`}
              >
                Hål {h.holeNumber}
              </button>
            ))}
          </div>

          <ShotTracker clubs={stats.clubs} onAddShot={handleAddShot} />
        </div>

        {/* Right Column: Stats & Training Tips */}
        <div className="space-y-8">
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <span className="mr-2">📈</span> Strokes Gained
            </h2>
            <div className="space-y-4">
              {[
                { label: 'Off the Tee', value: stats.averageStrokesGainedOffTheTee, color: 'bg-blue-500' },
                { label: 'Approach', value: stats.averageStrokesGainedApproach, color: 'bg-green-500' },
                { label: 'Around Green', value: stats.averageStrokesGainedAroundTheGreen, color: 'bg-yellow-500' },
                { label: 'Putting', value: stats.averageStrokesGainedPutting, color: 'bg-red-500' },
              ].map((sg) => (
                <div key={sg.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">{sg.label}</span>
                    <span className={`font-bold ${sg.value >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {sg.value > 0 ? '+' : ''}{sg.value.toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className={`${sg.color} h-1.5 rounded-full`}
                      style={{ width: `${Math.min(100, Math.max(0, (sg.value + 2) * 25))}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-green-800 text-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <span className="mr-2">🎯</span> Träningsfokus
            </h2>
            {trainingTips.map((tip, i) => (
              <p key={i} className="text-green-50 font-medium leading-relaxed">
                {tip}
              </p>
            ))}
            <button className="mt-6 w-full bg-white text-green-800 font-bold py-2 rounded hover:bg-green-50 transition">
              Se fler övningar
            </button>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4">Scorecard</h2>
            <Scorecard holes={holes} onScoreUpdate={handleScoreUpdate} />
          </section>
        </div>
      </main>
    </div>
  );
}
