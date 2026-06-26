import { Club, PlayerStats } from './types';

export function suggestClub(distance: number, stats: PlayerStats): Club | null {
  // Find the club that best matches the distance
  // We want a club where averageDistance is close to but not exceeding distance (unless necessary)

  const sortedClubs = [...stats.clubs].sort((a, b) => b.averageDistance - a.averageDistance);

  // Simple logic: pick the first club that doesn't go too far
  // Or the shortest if all go too far
  let suggestion = sortedClubs[sortedClubs.length - 1];

  for (const club of sortedClubs) {
    if (club.averageDistance <= distance + 5) { // Allow for 5m overlap
      suggestion = club;
      break;
    }
  }

  return suggestion || null;
}

export function getCaddieAdvice(holeDistance: number, par: number, stats: PlayerStats): string {
  const suggested = suggestClub(holeDistance, stats);

  if (!suggested) return "Jag har inte tillräckligt med data om dina klubbor än.";

  let advice = `Slå en kontrollerad ${suggested.name}. Den snittar ${suggested.averageDistance}m för dig. `;

  if (par === 3) {
    advice += "Sikta på mitten av green för att minimera risken.";
  } else if (par === 5 && holeDistance > 250) {
    advice += "Det här är ett långt hål, fokusera på att hamna på fairway för ett bra tredjeslag.";
  } else {
    advice += "Fokusera på tempo och att träffa fairway.";
  }

  return advice;
}

export function learnFromShot(shot: Shot, stats: PlayerStats): PlayerStats {
  // Mock learning logic: if a shot is good, slightly improve stats
  // In a real app, this would be a complex model update
  const updatedStats = { ...stats };
  if (shot.strokesGained && shot.strokesGained > 0) {
    const category = categorizeShot(shot.startLie, shot.distance);
    if (category === 'Off the Tee') updatedStats.averageStrokesGainedOffTheTee += 0.01;
    if (category === 'Approach') updatedStats.averageStrokesGainedApproach += 0.01;
    if (category === 'Around the Green') updatedStats.averageStrokesGainedAroundTheGreen += 0.01;
    if (category === 'Putting') updatedStats.averageStrokesGainedPutting += 0.01;
  }
  return updatedStats;
}

export function generateTrainingTips(stats: PlayerStats): string[] {
  const tips: string[] = [];

  // Find weakest area
  const areas = [
    { name: 'Off the Tee', val: stats.averageStrokesGainedOffTheTee },
    { name: 'Approach', val: stats.averageStrokesGainedApproach },
    { name: 'Around the Green', val: stats.averageStrokesGainedAroundTheGreen },
    { name: 'Putting', val: stats.averageStrokesGainedPutting }
  ];

  areas.sort((a, b) => a.val - b.val);
  const weakest = areas[0];

  if (weakest.name === 'Off the Tee') {
    tips.push("Träna på din bollstart. Sikta på ett specifikt mål på rangen för att öka din precision med drivern.");
  } else if (weakest.name === 'Approach') {
    tips.push("Fokusera på din bollträff med järnklubborna. Öva på 'gate drill' för att säkerställa att du träffar bollen före marken.");
  } else if (weakest.name === 'Around the Green') {
    tips.push("Träna på 20-meters chippar. Försök landa bollen på samma fläck varje gång.");
  } else if (weakest.name === 'Putting') {
    tips.push("Öva på din längdkänsla. Slå puttar från 3, 6 och 9 meter och försök få dem att stanna inom en halvmeter från hålet.");
  }

  return tips;
}
