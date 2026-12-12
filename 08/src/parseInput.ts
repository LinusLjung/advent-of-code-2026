export function parseInput(input: string, addToStart = 0) {
  const [seedInput, startInput, lengthInput] = input.split('\n');

  const seed = seedInput.split(' ').at(-1)!;
  const start = Number(startInput.split(' ').at(-1)) + addToStart;
  const length = Number(lengthInput.split(' ').at(-1));
  const requiredLength = start + length;

  return { seed, start, length, requiredLength };
}
