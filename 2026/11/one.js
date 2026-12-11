import readline from "node:readline";

let acc = 2026;

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    const [_, math, __, condition] = /^acc = (.*?)( if acc (.*))?$/.exec(line);

    if (!condition || meetsCondition(condition)) {
      if (math.startsWith("acc + ")) {
        acc += +math.slice(6);
      } else {
        acc = +math.slice(0, math.indexOf(" ")) - acc;
      }
    }
  })
  .on("close", () => {
    console.log(acc);
  });

function meetsCondition(condition) {
  const [direction, number] = condition.split(" ");

  if (direction === "<") {
    return acc < +number;
  } else {
    return acc > +number;
  }
}
