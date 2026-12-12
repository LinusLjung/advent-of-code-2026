type Coord = { x: number; y: number };

type Known = {
  type: 'known';
  id: string;
  coord: Coord;
};

type Relative = {
  type: 'relative';
  id: string;
  relation: string;
  diff: Coord;
};

type Between = {
  type: 'between';
  id: string;
  between: [string, string];
};

type Instruction = Known | Relative | Between;

export function part1(input: string) {
  const queue: Instruction[] = input.split('\n').map((row): Instruction => {
    const split = row.split(' ');
    const id = split[0];

    if (row.includes('is at')) {
      const [x, y] = split.at(-1)!.split(',').map(Number) as [number, number];

      return { type: 'known', coord: { x, y }, id };
    }

    if (row.includes('is between')) {
      return { type: 'between', between: [split.at(-3)!, split.at(-1)!], id };
    }

    const [x, y] = split[2].split(',').map(Number) as [number, number];

    return {
      type: 'relative',
      diff: { x, y },
      relation: split.at(-1)!,
      id,
    };
  });

  const known: Known[] = [];

  let loopCount = 0;

  while (queue.length) {
    const prevKnownLength = known.length;
    const prevQueueLength = queue.length;

    if (loopCount++ > 1000) {
      throw new Error('Reached loop limit');
    }

    for (let i = 0; i < prevQueueLength; i++) {
      const instruction = queue[i]!;

      if (instruction.type === 'known') {
        known.push(instruction);
        continue;
      }

      if (instruction.type === 'relative') {
        const { diff, relation } = instruction;
        const knownRelation = known.find((k) => k.id === relation);

        if (knownRelation) {
          const {
            coord: { x, y },
          } = knownRelation;

          known.push({ coord: { x: x + diff.x, y: y + diff.y }, id: instruction.id, type: 'known' });

          continue;
        }
      }

      if (instruction.type === 'between') {
        const [a, b] = instruction.between;
        const knownA = known.find(({ id }) => id === a)!;
        const knownB = known.find(({ id }) => id === b)!;

        if (knownA && knownB) {
          known.push({ id: instruction.id, type: 'known', coord: getCoordDiff(knownA.coord, knownB.coord) });
          continue;
        }
      }

      queue.push(instruction);
    }

    queue.splice(0, prevQueueLength);

    if (prevKnownLength === known.length) {
      console.log('Loop made no progress. Breaking');
      break;
    }
  }

  const {
    coord: { x, y },
  } = known.find(({ id }) => id === 'SHOVEL')!;

  return `${x},${y}`;
}

function getCoordDiff(a: Coord, b: Coord): Coord {
  const { x: xA, y: yA } = a;
  const { x: xB, y: yB } = b;

  const biggestX = Math.max(xA, xB);
  const lowestX = Math.min(xA, xB);
  const biggestY = Math.max(yA, yB);
  const lowestY = Math.min(yA, yB);

  const diffX = biggestX - lowestX;
  const diffY = biggestY - lowestY;

  return { x: lowestX + diffX / 2, y: lowestY + diffY / 2 };
}
