export function part1(input: string) {
  const ids = input.split('\n').map(Number);
  const idMap = new Map<number, number>();

  for (const id of ids) {
    const count = idMap.get(id) ?? 0;

    idMap.set(id, count + 1);
  }

  const sortedIds = [...idMap.entries()]
    .toSorted(([, countA], [, countB]) => countB - countA)
    .map(([id]) => id);

  return sortedIds.slice(0, 3).reduce((acc, curr) => acc * curr);
}
