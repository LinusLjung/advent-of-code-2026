import { getSortedIds } from 'getSortedIds';

export function part1(input: string) {
  const ids = input.split('\n').map(Number);

  return getSortedIds(ids)
    .slice(0, 3)
    .reduce((acc, curr) => acc * curr);
}
