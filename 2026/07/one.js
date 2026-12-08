import readline from "node:readline";

const points = {};

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    const [from, to] = line.split(" is ");

    if (to.startsWith("at ")) {
      const at = to.slice(3).split(",").map(Number);
      points[from] = () => at;
    } else if (to.startsWith("between ")) {
      const [_, a, b] = /^between ([A-Z]+) and ([A-Z]+)$/.exec(to);
      points[from] = () => {
        const [x1, y1] = points[a]();
        const [x2, y2] = points[b]();
        return [(x1 + x2) / 2, (y1 + y2) / 2];
      };
    } else {
      let [_, dx, dy, a] = /^([-+0-9]+),([-+0-9]+) from ([A-Z]+)$/.exec(to);
      dx = parseInt(dx);
      dy = parseInt(dy);
      points[from] = () => {
        const [x, y] = points[a]();
        return [x + dx, y + dy];
      };
    }
  })
  .on("close", () => {
    console.log(points.SHOVEL());
  });
