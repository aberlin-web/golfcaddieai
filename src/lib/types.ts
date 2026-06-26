export type ClubType =
  | 'Driver'
  | 'Wood'
  | 'Hybrid'
  | 'Iron'
  | 'Wedge'
  | 'Putter';

export interface Club {
  id: string;
  name: string;
  type: ClubType;
  averageDistance: number;
  accuracy: number; // 0 to 1
}

export type LieType =
  | 'Tee'
  | 'Fairway'
  | 'Rough'
  | 'Sand'
  | 'Green'
  | 'Recovery'
  | 'Penalty'
  | 'Out';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Shot {
  id: string;
  clubId: string;
  distance: number;
  startLie: LieType;
  endLie: LieType;
  remainingDistance: number; // distance to hole after shot
  isGoalReached: boolean;
  strokesGained?: number;
  startCoords?: Coordinates;
  endCoords?: Coordinates;
  targetCoords?: Coordinates; // Where the player aimed
}

export interface Hole {
  holeNumber: number;
  par: number;
  distance: number;
  handicap: number;
  shots: Shot[];
  score: number;
  greenCoords?: Coordinates;
  teeCoords?: Coordinates;
}

export interface Round {
  id: string;
  date: string;
  courseName: string;
  holes: Hole[];
  totalScore: number;
  totalStrokesGained: number;
}

export interface PlayerStats {
  handicap: number;
  averageStrokesGainedOffTheTee: number;
  averageStrokesGainedApproach: number;
  averageStrokesGainedAroundTheGreen: number;
  averageStrokesGainedPutting: number;
  clubs: Club[];
}

export interface TrainingTip {
  id: string;
  category: 'Off the Tee' | 'Approach' | 'Around the Green' | 'Putting';
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}
