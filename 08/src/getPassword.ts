import { parseInput } from 'parseInput';

export function getPassword(input: string, addToStart?: number) {
  const { length, requiredLength, seed, start } = parseInput(input, addToStart);

  let word = seed;

  for (let n = 1; word.length < requiredLength; n++) {
    word += word
      .slice(n - 1, n - 1 + n)
      .split('')
      .toReversed()
      .join('');
  }

  return word.slice(start - 1, start - 1 + length);
}
