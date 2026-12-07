import readline from "node:readline";

const map = {};
const coords = {};

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    let [from, to] = line.split("-");
    to = to.split(",");

    map[from] = map[from] ?? new Set();
    for (let t of to) {
      map[from].add(t);
      map[t] = map[t] ?? new Set();
      map[t].add(from);
    }
  })
  .on("close", () => {
    const corners = Object.keys(map).filter((m) => map[m].size === 2);

    // pick the corner that orients the map the right way
    const queue = [corners[1]];
    const seen = new Set();

    coords[queue[0]] = { x: 0, y: 0 };

    while (queue.length) {
      const node = queue.shift();

      const { x, y } = coords[node];
      const [a, b] = [...map[node]].filter(
        (m) => !(m in coords) || coords[m].x > x || coords[m].y > y,
      );

      if (!(a in coords) && !(b in coords)) {
        // pick the orientation that matches
        coords[a] = { x: 0, y: 1 };
        coords[b] = { x: 1, y: 0 };
      } else if (a && !(a in coords)) {
        if (coords[b].x === x) {
          coords[a] = { x: x + 1, y };
        } else {
          coords[a] = { x, y: y + 1 };
        }
      } else if (b && !(b in coords)) {
        if (coords[a].x === x) {
          coords[b] = { x: x + 1, y };
        } else {
          coords[b] = { x, y: y + 1 };
        }
      }

      if (a && b) {
        const [grandchild] = map[a]
          .intersection(map[b])
          .difference(new Set([node]));
        if (grandchild && !(grandchild in coords)) {
          coords[grandchild] = { x: x + 1, y: y + 1 };
        }
      }

      if (a && !seen.has(a)) {
        queue.push(a);
        seen.add(a);
      }
      if (b && !seen.has(b)) {
        queue.push(b);
        seen.add(b);
      }
    }

    const min = Math.min(
      ...Object.values(coords).map(({ x, y }) => Math.min(x, y)),
    );
    const max = Math.max(
      ...Object.values(coords).map(({ x, y }) => Math.max(x, y)),
    );

    const entries = Object.entries(coords);
    for (let x = min; x <= max; x++) {
      for (let y = min; y <= max; y++) {
        process.stdout.write(
          (entries.find(([id, pos]) => x === pos.x && y === pos.y)?.[0] ??
            "?") + "\t",
        );
      }
      process.stdout.write("\n");
    }

    // use these to manually calculate the position of 2026 (or 7)
    // not a satisfying answer but it works
    console.log(
      coords["1"],
      coords["2"],
      coords["3"],
      coords["2026"] ?? coords["7"],
    );
  });
