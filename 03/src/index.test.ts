import getInput from '@/getInput';
import { describe, expect, it } from 'bun:test';
import { part1 } from 'part1';
import { part2 } from 'part2';
import path from 'path';

const exampleInput = getInput(path.join(import.meta.dir, '../example-input.txt'));
const exampleInput2 = getInput(path.join(import.meta.dir, '../example-input-2.txt'));
const input = getInput(path.join(import.meta.dir, '../input.txt'));

const exampleGrids = exampleInput.split('\n\n');
const exampleGrids2 = exampleInput2.split('\n\n');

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

describe('part2()', () => {
  it.each<{ grid: string; expected: number }>(exampleGrids2.slice(0, 4).map((grid) => ({ grid, expected: 1 })))(
    'should output the solution $expected for test %#',
    ({ grid, expected }) => {
      expect(part2(grid)).toBe(expected);
    },
  );

  it.each<{ grid: string; expected: number }>(exampleGrids2.slice(4, 5).map((grid) => ({ grid, expected: 6 })))(
    'should output the solution $expected for test %#',
    ({ grid, expected }) => {
      expect(part2(grid)).toBe(expected);
    },
  );

  it.each<{ grid: string; expected: number }>(exampleGrids2.slice(6, 7).map((grid) => ({ grid, expected: 5 })))(
    'should output the solution $expected for test %#',
    ({ grid, expected }) => {
      expect(part2(grid)).toBe(expected);
    },
  );

  it.each<{ grid: string; expected: number }>(exampleGrids2.slice(7, 8).map((grid) => ({ grid, expected: 196 })))(
    'should output the solution $expected for test %#',
    ({ grid, expected }) => {
      expect(part2(grid)).toBe(expected);
    },
  );

  it('should ouput the solution', () => {
    expect(part2(input)).toBe(1164);
  });
});
