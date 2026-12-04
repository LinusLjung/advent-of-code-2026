type CoordType = { x: number; y: number };

export function part2(input: string) {
  const rows = input.split('\n');
  const trees: CoordType[] = [];

  for (let y = 0; y < rows.length; y++) {
    for (let x = 0; x < rows[y].length; x++) {
      if (rows[y][x] === '#') {
        trees.push({ x, y });
      }
    }
  }

  let count = 0;

  for (const { x, y } of trees) {
    for (const { x: x2, y: y2 } of trees) {
      if (x2 === x && y2 === y) {
        continue;
      }

      if (x2 <= x || y2 < y) {
        continue;
      }

      const distance = { x: x2 - x, y: y2 - y };

      const x3 = x2 - distance.y;
      const y3 = y2 + distance.x;

      if (rows[y3]?.[x3] !== '#') {
        continue;
      }

      const x4 = x3 - distance.x;
      const y4 = y3 - distance.y;

      if (rows[y4]?.[x4] === '#') {
        count++;
      }
    }
  }

  return count;
}
