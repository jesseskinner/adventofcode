import readline from "node:readline";

const map = [];

const goesDown = new Set(["|", "F", "7"]);
const goesUp = new Set(["|", "J", "L"]);
const goesRight = new Set(["-", "L", "F"]);
const goesLeft = new Set(["-", "J", "7"]);

const blockedDown = new Set(["#", "-", "J", "L"]);
const blockedUp = new Set(["#", "-", "F", "7"]);
const blockedLeft = new Set(["#", "|", "F", "L"]);
const blockedRight = new Set(["#", "|", "7", "J"]);

const all = new Set(["|", "-", "F", "7", "J", "L"]);

const UP = 0;
const DOWN = 1;
const LEFT = 2;
const RIGHT = 3;

let max;

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    map.push(line.split(""));
  })
  .on("close", () => {
    let changed = false;

    max = map.length * map[0].length;

    function set(x, y, tile) {
      map[y][x] = tile;
      changed = true;
    }

    do {
      changed = false;

      each((x, y, tile) => {
        if (tile !== ".") return;

        const options = getOptions(x, y);

        if (options.size === 1) {
          set(x, y, [...options][0]);
        }
      });
    } while (changed);

    print();
    console.log("\n", time());
  });

function each(callback) {
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[0].length; x++) {
      callback(x, y, get(x, y));
    }
  }
}

function get(x, y) {
  return map[y]?.[x] ?? "#";
}

function print() {
  each((x, y, tile) => {
    if (x === 0 && y > 0) process.stdout.write("\n");
    process.stdout.write(tile);
  });
}

function time() {
  const t = {
    "|": 2,
    "-": 3,
    F: 5,
    7: 7,
    L: 11,
    J: 13,
  };

  let total = 0;

  each((x, y, tile) => {
    if (tile in t) {
      total += t[tile] * (1 + y + x * 1000);
    }
  });

  return total;
}

function getOptions(x, y) {
  let options = all;

  let up = get(x, y - 1);
  let down = get(x, y + 1);
  let left = get(x - 1, y);
  let right = get(x + 1, y);

  let unknowns = [up, down, left, right].filter((t) => t === ".").length;
  let lineCheck = [
    goesDown.has(up),
    goesUp.has(down),
    goesRight.has(left),
    goesLeft.has(right),
  ];
  let lines = lineCheck.filter(Boolean).length;

  if (unknowns === 2 && lines === 1) {
    // follow the line, see if it ends beside us
    let end;

    if (lineCheck[0]) {
      end = follow(x, y - 1, UP);
    } else if (lineCheck[1]) {
      end = follow(x, y + 1, DOWN);
    } else if (lineCheck[2]) {
      end = follow(x - 1, y, LEFT);
    } else {
      end = follow(x + 1, y, RIGHT);
    }
    const [x1, y1] = end;
    if (x1 === x && y1 === y - 1) up = "#";
    else if (x1 === x && y1 === y + 1) down = "#";
    else if (x1 === x - 1 && y1 === y) left = "#";
    else if (x1 === x + 1 && y1 === y) right = "#";
  }

  if (goesDown.has(up)) {
    options = options.intersection(goesUp);
  }

  if (goesUp.has(down)) {
    options = options.intersection(goesDown);
  }

  if (goesLeft.has(right)) {
    options = options.intersection(goesRight);
  }

  if (goesRight.has(left)) {
    options = options.intersection(goesLeft);
  }

  if (blockedDown.has(up)) {
    options = options.difference(goesUp);
  }

  if (blockedUp.has(down)) {
    options = options.difference(goesDown);
  }

  if (blockedLeft.has(right)) {
    options = options.difference(goesRight);
  }

  if (blockedRight.has(left)) {
    options = options.difference(goesLeft);
  }

  return options;
}

function follow(x, y, direction) {
  function up() {
    y--;
    direction = UP;
  }
  function down() {
    y++;
    direction = DOWN;
  }
  function left() {
    x--;
    direction = LEFT;
  }
  function right() {
    x++;
    direction = RIGHT;
  }

  while (true) {
    const tile = get(x, y);

    if (tile === "F") {
      direction === UP ? right() : down();
    } else if (tile === "J") {
      direction === DOWN ? left() : up();
    } else if (tile === "7") {
      direction === UP ? left() : down();
    } else if (tile === "L") {
      direction === DOWN ? right() : up();
    } else if (tile === "|") {
      direction === DOWN ? down() : up();
    } else if (tile === "-") {
      direction === LEFT ? left() : right();
    } else if (tile === ".") {
      return [x, y];
    }
  }
}
