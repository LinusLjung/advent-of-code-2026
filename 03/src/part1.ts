type CoordType = { x: number; y: number };

function countSquaresFromTree(rows: string[], { x, y }: CoordType) {
  let count = 0;

  for (let x2 = x + 1; x2 < rows[y].length; x2++) {
    if (rows[y][x2] === '.') {
      continue;
    }

    const distance = x2 - x;
    const y2 = y + distance;

    if (y2 > rows.length - 1) {
      continue;
    }

    if (rows[y2][x] === '.') {
      continue;
    }

    if (rows[y2][x2] === '.') {
      continue;
    }

    count++;
  }

  return count;
}

export function part1(input: string) {
  const rows = input.split('\n');
  let count = 0;

  for (let y = 0; y < rows.length - 1; y++) {
    for (let x = 0; x < rows[y].length - 1; x++) {
      const node = rows[y][x];

      if (node === '.') {
        continue;
      }

      count += countSquaresFromTree(rows, { x, y });
    }
  }

  return count;
}
