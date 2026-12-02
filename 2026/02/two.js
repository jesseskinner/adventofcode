import readline from "node:readline";

readline.createInterface(process.stdin).on("line", (program) => {
  const colors = "roygbv".repeat(program.length + 1);
  const pool = Array.from(program).reduce(
    (pool, c) => ((pool[c] = (pool[c] ?? 0) + 1), pool),
    {},
  );

  let distance = 0;

  while (Object.keys(pool).length) {
    let max = distance;
    let maxColor;

    for (const color in pool) {
      const index = colors.indexOf(color, distance + 1);
      if (index > max) {
        max = index;
        maxColor = color;
      }
    }

    distance = max;

    if (--pool[maxColor] === 0) {
      delete pool[maxColor];
    }
  }

  console.log(distance);
});
