import { parseInstructions } from 'parseInstructions';

export function part2(input: string) {
  const known = parseInstructions(input);

  const {
    coord: { x, y },
  } = known.find(({ id }) => id === 'X')!;

  return `${x},${y}`;
}
