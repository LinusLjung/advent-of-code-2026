import { parseInstructions } from 'parseInstructions';

export function part1(input: string) {
  const known = parseInstructions(input);

  const {
    coord: { x, y },
  } = known.find(({ id }) => id === 'SHOVEL')!;

  return `${x},${y}`;
}
