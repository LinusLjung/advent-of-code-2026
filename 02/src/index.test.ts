import getInput from '@/getInput';
import { describe, expect, it } from 'bun:test';
import { part1 } from 'part1';
import path from 'path';

const input = getInput(path.join(import.meta.dir, '../input.txt'));

describe('part1()', () => {
  it('should output the solution', () => {
    expect(part1('obbvb')).toBe(16);
    expect(part1('roygbv')).toBe(11);
    expect(part1('vbgyor')).toBe(30);
    expect(part1('vvvvvv')).toBe(35);
    expect(part1(input)).toBe(3773);
  });
});

describe.todo('part2()', () => {
  it('should output the solution', () => {});
});
