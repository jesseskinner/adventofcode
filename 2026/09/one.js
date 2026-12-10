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

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    map.push(line.split(""));
  })
  .on("close", () => {
    let changed = false;

    function set(x, y, tile) {
      map[y][x] = tile;
      changed = true;
    }

    do {
      changed = false;

      each((x, y, tile) => {
        if (tile !== ".") return;

        let options = all;

        const up = get(x, y - 1);
        const down = get(x, y + 1);
        const left = get(x - 1, y);
        const right = get(x + 1, y);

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

        if (options.size === 1) {
          set(x, y, [...options][0]);
        }
      });
    } while (changed);

    // print();

    console.log(time());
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
