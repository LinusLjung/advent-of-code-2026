import { countSteps } from 'countSteps';
import assert from 'node:assert';

function findFurthestWaypoint(input: string, pattern: string, fromIndex: number) {
  for (let i = 0; i < pattern.length; i++) {
    const nextIndex = (fromIndex - i + pattern.length) % pattern.length;
    const nextWaypoint = pattern[nextIndex];
    const index = input.indexOf(nextWaypoint);

    if (index !== -1) {
      return nextWaypoint;
    }
  }
}

export function part2(input: string) {
  const pattern = 'roygbv';
  const sortedInput = input.split('').toSorted();

  let currentIndex = 0;
  let stepSum = 0;

  while (sortedInput.length) {
    const furthestWaypoint = findFurthestWaypoint(sortedInput.join(''), pattern, currentIndex);

    assert(furthestWaypoint);

    const index = sortedInput.indexOf(furthestWaypoint);
    const waypoints = sortedInput.splice(index, sortedInput.lastIndexOf(furthestWaypoint) + 1 - index);

    stepSum += countSteps(waypoints.join(''), currentIndex);
    currentIndex = pattern.indexOf(furthestWaypoint);
  }

  return stepSum;
}
