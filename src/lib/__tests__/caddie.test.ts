import { suggestClub, getCaddieAdvice, generateTrainingTips } from '../caddie';
import { PlayerStats } from '../types';

const mockStats: PlayerStats = {
  handicap: 15,
  averageStrokesGainedOffTheTee: -0.5,
  averageStrokesGainedApproach: 0.2,
  averageStrokesGainedAroundTheGreen: -0.1,
  averageStrokesGainedPutting: -0.8,
  clubs: [
    { id: '1', name: 'Driver', type: 'Driver', averageDistance: 220, accuracy: 0.6 },
    { id: '2', name: 'Järn 7', type: 'Iron', averageDistance: 140, accuracy: 0.8 },
    { id: '3', name: 'Sandwedge', type: 'Wedge', averageDistance: 80, accuracy: 0.9 },
  ]
};

function test() {
  console.log('Testing AI Caddie Logic...');

  const suggestion = suggestClub(145, mockStats);
  console.log(`Suggestion for 145m: ${suggestion?.name} (Expected: Järn 7)`);

  const advice = getCaddieAdvice(220, 4, mockStats);
  console.log(`Advice for 220m: ${advice}`);

  const tips = generateTrainingTips(mockStats);
  console.log(`Training tips: ${tips[0]} (Expected: Putting advice)`);
}

test();
