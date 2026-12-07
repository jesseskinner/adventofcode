import readline from "node:readline";

const map = {};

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
    while (Object.keys(map).length > 1) {
      const remove = [];
      for (let [from, to] of Object.entries(map)) {
        if (to.size <= 2) {
          remove.push(from);
        }
      }
      for (const from of remove) {
        const to = map[from];
        for (const t of to) {
          map[t].delete(from);
        }
        delete map[from];
      }
    }

    console.log(Object.keys(map)[0]);
  });
