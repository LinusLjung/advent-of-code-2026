export function part1(input: string) {
  const pattern = 'roygbv';

  let prevIndex = 0;
  let stepSum = 0;

  for (const instruction of input) {
    const nextIndex = pattern.indexOf(instruction);
    const currentIndex = prevIndex;
    prevIndex = nextIndex;

    if (currentIndex === nextIndex) {
      stepSum += pattern.length;
      continue;
    }

    if (nextIndex < currentIndex) {
      stepSum += nextIndex + pattern.length - currentIndex;
      continue;
    }

    stepSum += nextIndex - currentIndex;
  }

  return stepSum;
}
