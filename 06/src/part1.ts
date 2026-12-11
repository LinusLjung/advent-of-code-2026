type Light = { id: string; outputs: Light[] };

type LightWithPath = Light & { prev: LightWithPath | null; distance: number };

function getTargetWithPath(start: Light, target: Light) {
  const visited = new Set<string>();

  const queue: LightWithPath[] = [{ ...start, prev: null, distance: 0 }];

  while (queue.length) {
    const light = queue.reduce((acc, curr) => (acc.distance < curr.distance ? acc : curr));

    queue.splice(queue.indexOf(light), 1);

    if (visited.has(light.id)) {
      continue;
    }

    if (light.id === target.id) {
      return light;
    }

    for (const { id, outputs } of light.outputs) {
      const output = { id, outputs, distance: Infinity, prev: light };
      const distance = light.distance + 1;

      if (distance < output.distance) {
        output.distance = distance;
        output.prev = light;
      }

      queue.push(output);
    }

    visited.add(light.id);
  }
}

function buildRow(target: LightWithPath) {
  const row: Light[] = [];

  iteratePath(target, (path) => row.push(path));

  return row;
}

function iteratePath(path: LightWithPath, callback: (path: LightWithPath) => void) {
  callback(path);

  for (let prev = path.prev; prev; prev = prev.prev) {
    callback(prev);
  }
}

function mapPath<T>(path: LightWithPath, callback: (path: LightWithPath) => T) {
  const arr: T[] = [];

  iteratePath(path, (path) => arr.push(callback(path)));

  return arr;
}

function getCornerPaths(corners: Light[]) {
  const paths: LightWithPath[] = [];

  for (let i = 0; i < 3; i++) {
    paths.push(getTargetWithPath(corners[0], corners[i + 1])!);
  }

  return paths;
}

function getIds(path: LightWithPath) {
  const ids: string[] = [];

  iteratePath(path, (path) => ids.push(path.id));

  return ids;
}

function getClosestCorners(corners: LightWithPath[]) {
  const shortestDistance = corners.reduce((acc, curr) => Math.max(acc, curr.distance), Infinity);

  return corners.filter((c) => c.distance === shortestDistance);
}

export function part1(input: string) {
  const rows = input.split('\n');
  const lights: Record<string, Light> = {};
  const grid: Light[][] = [];

  for (const row of rows) {
    const [id, rest] = row.split('-');
    const light = lights[id] ?? { id, outputs: [] };

    lights[id] = light;

    for (const id of rest.split(',')) {
      const light2 = lights[id] ?? { id, outputs: [] };

      light.outputs.push(light2);
      light2.outputs.push(light);

      lights[id] = light2;
    }
  }

  const corners = Object.values(lights).filter((light) => light.outputs.length === 2);

  const cornerPaths = getCornerPaths(corners);
  const closestCorners = getClosestCorners(cornerPaths);
  const farthest = cornerPaths.find((c) => c.distance !== closestCorners[0].distance);

  grid.push(buildRow(cornerPaths[0]));

  const ids = getIds(cornerPaths[1]);

  console.log('ids', ids);

  console.log(
    grid.reduce((acc, row) => {
      return acc + row.map((light) => light.id).join('-') + '\n';
    }, ''),
  );

  return 0;
}
