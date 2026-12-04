import getInput from '@/getInput';
import { describe, expect, it } from 'bun:test';
import { part1 } from 'part1';
import path from 'path';

const exampleInput = getInput(path.join(import.meta.dir, '../example-input.txt'));
const input = getInput(path.join(import.meta.dir, '../input.txt'));

const exampleGrids = exampleInput.split('\n\n');

describe('part1()', () => {
  it.each<{ grid: string; expected: number }>(exampleGrids.slice(0, 4).map((grid) => ({ grid, expected: 1 })))(
    'should output the solution $expected for test %#',
    ({ grid, expected }) => {
      expect(part1(grid)).toBe(expected);
    },
  );

  it.each<{ grid: string; expected: number }>(exampleGrids.slice(4, 8).map((grid) => ({ grid, expected: 2 })))(
    'should output the solution $expected for test %#',
    ({ grid, expected }) => {
      expect(part1(grid)).toBe(expected);
    },
  );

  it.each<{ grid: string; expected: number }>(exampleGrids.slice(8, 9).map((grid) => ({ grid, expected: 5 })))(
    'should output the solution $expected for test %#',
    ({ grid, expected }) => {
      expect(part1(grid)).toBe(expected);
    },
  );

  it.each<{ grid: string; expected: number }>(exampleGrids.slice(9, 10).map((grid) => ({ grid, expected: 30 })))(
    'should output the solution $expected for test %#',
    ({ grid, expected }) => {
      expect(part1(grid)).toBe(expected);
    },
  );

  it('should output the solution', () => {
    expect(part1(input)).toBe(288);
  });
});

describe.todo('part2()', () => {
  it('should output the solution', () => {});
});
