import readline from "node:readline";

let seed;
let start;
let length;

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    const [text, value] = line.split(": ");

    if (text === "Seed") seed = value;
    if (text === "Password start") start = +value;
    if (text === "Password length") length = +value;
  })
  .on("close", () => {
    let step = 1;

    while (seed.length < start + length) {
      let letters = seed.slice(step - 1, 2 * step - 1);
      letters = letters.split("").reverse().join("");
      seed += letters;
      step++;
    }

    console.log(seed.slice(start - 1, start + length - 1));
  });
