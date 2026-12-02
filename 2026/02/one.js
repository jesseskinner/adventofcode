import readline from "node:readline";

readline.createInterface(process.stdin).on("line", (program) => {
  const colors = "roygbv".repeat(program.length + 1);

  let distance = 0;

  for (let c of program) {
    distance = colors.indexOf(c, distance + 1);
  }

  console.log(distance);
});
