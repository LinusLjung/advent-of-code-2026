type Handler = (input: number) => number;

function appendFactory(value: number): Handler {
  return (input) => Number(`${input}${value}`);
}

function multiplyFactory(value: number): Handler {
  return (input) => input * value;
}

function divideFactory(value: number): Handler {
  return (input) => Math.floor(input / value);
}

function replaceFactory(from: string, to: string): Handler {
  return (input) => Number(input.toString().replaceAll(from, to));
}

const oct: Handler = (input) => Number(input.toString(8));

const bksp: Handler = (input) => Number(input.toString().slice(0, -1));

function getHandlers(labels: string[]) {
  const handlers: Record<string, Handler> = {};

  for (const label of labels) {
    if (!Number.isNaN(Number(label))) {
      handlers[label] = appendFactory(Number(label));
      continue;
    }

    if (label.startsWith('*')) {
      handlers[label] = multiplyFactory(Number(label.slice(1)));
      continue;
    }

    if (label.startsWith('/')) {
      handlers[label] = divideFactory(Number(label.slice(1)));
      continue;
    }

    if (label.includes('->')) {
      const [from, to] = label.split('->') as [string, string];
      handlers[label] = replaceFactory(from, to);
      continue;
    }

    if (label === 'oct') {
      handlers[label] = oct;
      continue;
    }

    if (label === 'bksp') {
      handlers[label] = bksp;
      continue;
    }
  }

  return handlers;
}

export function part1(input: string) {
  const labels = input.split(' ').map((b) => b.slice(1, -1));
  const handlers = getHandlers(labels);
  const results = new Set<number>();

  const queue = Object.keys(handlers).map((handler) => ({ display: 0, handler, depth: 0 }));

  while (queue.length) {
    const { display, handler, depth } = queue.shift()!;

    const newDisplay = handlers[handler](display);

    results.add(newDisplay);

    if (depth === 2) {
      continue;
    }

    for (const handler in handlers) {
      queue.push({ depth: depth + 1, display: newDisplay, handler });
    }
  }

  return [...results].reduce((acc, curr) => acc + curr);
}
