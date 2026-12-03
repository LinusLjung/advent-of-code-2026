import { getSortedIds } from 'getSortedIds';

export function part2(input: string) {
  const ids = input.split('\n').map(Number);

  return getSortedIds(ids)
    .slice(-3)
    .reduce((acc, curr) => acc * curr);
}
