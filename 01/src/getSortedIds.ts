export function getSortedIds(ids: number[]): number[] {
  const idMap = new Map<number, number>();

  for (const id of ids) {
    const count = idMap.get(id) ?? 0;

    idMap.set(id, count + 1);
  }

  return [...idMap.entries()].toSorted(([, countA], [, countB]) => countB - countA).map(([id]) => id);
}
