import { calculateStrokesGained, categorizeShot } from '../strokes-gained';

function test() {
  console.log('Testing Strokes Gained Calculations...');

  // Test Case 1: Great drive
  // Start: Tee, 450yd (Exp: 4.3)
  // End: Fairway, 150yd (Exp: 3.1)
  const sgDrive = calculateStrokesGained('Tee', 450, 'Fairway', 150);
  console.log(`Drive (450 -> 150): ${sgDrive.toFixed(2)} SG (Expected: 0.20)`);

  // Test Case 2: Poor drive into rough
  // Start: Tee, 450yd (Exp: 4.3)
  // End: Rough, 200yd (Exp: 3.7)
  const sgPoorDrive = calculateStrokesGained('Tee', 450, 'Rough', 200);
  console.log(`Poor Drive (450 -> 200 Rough): ${sgPoorDrive.toFixed(2)} SG (Expected: -0.40)`);

  // Test Case 3: Great Approach
  // Start: Fairway, 150yd (Exp: 3.1)
  // End: Green, 10yd (Exp: 1.7)
  const sgApproach = calculateStrokesGained('Fairway', 150, 'Green', 10);
  console.log(`Approach (150 -> 10 Green): ${sgApproach.toFixed(2)} SG (Expected: 0.40)`);

  // Test Case 4: Category check
  console.log(`Category (Tee, 450): ${categorizeShot('Tee', 450)}`);
  console.log(`Category (Fairway, 150): ${categorizeShot('Fairway', 150)}`);
  console.log(`Category (Fairway, 25): ${categorizeShot('Fairway', 25)}`);
  console.log(`Category (Green, 10): ${categorizeShot('Green', 10)}`);
}

test();
