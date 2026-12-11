import readline from "node:readline";

const sections = [];
let section = [];
const open = new Set([".", "S"]);

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    if (line === "") {
      sections.push(section);
      section = [];
    } else {
      section.push(line.split(""));
    }
  })
  .on("close", () => {
    sections.push(section);
    console.log(sections.map(getMoves).reduce((a, b) => a * b, 1));
  });

function getMoves(section) {
  const robots = section[1].map((c, i) => (c === "@" ? i : 0)).filter(Boolean);
  return robots.reduce((total, index) => {
    const result = solve(section, index, 1);
    return total + result.length;
  }, 0);
}

function solve(map, x, y, path = "") {
  while (true) {
    const last = path.length ? path[path.length - 1] : "";
    const here = get(map, x, y);

    if (here === "S") {
      return path;
    }

    const up = get(map, x, y - 1);
    const down = get(map, x, y + 1);
    const left = get(map, x - 1, y);
    const right = get(map, x + 1, y);

    const options = [];

    if (open.has(up) && last !== "D") options.push([x, y - 1, "U"]);
    if (open.has(down) && last !== "U") options.push([x, y + 1, "D"]);
    if (open.has(left) && last !== "R") options.push([x - 1, y, "L"]);
    if (open.has(right) && last !== "L") options.push([x + 1, y, "R"]);

    if (options.length === 0) {
      // dead end, abort
      return -1;
    }

    if (options.length > 1) {
      // fork in the road, take it
      return options.reduce((best, [x, y, d]) => {
        const result = solve(map, x, y, path + d);
        if (result === -1) return best;
        if (best === -1) return result;
        return best.length < result.length ? best : result;
      }, -1);
    }

    // options.length === 1, continue
    x = options[0][0];
    y = options[0][1];
    path += options[0][2];
  }
}

function get(map, x, y) {
  return map[y]?.[x] ?? "#";
}
