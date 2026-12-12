import { getPassword } from 'getPassword';

export function part2(input: string) {
  return getPassword(input, 100000000000000);
}
