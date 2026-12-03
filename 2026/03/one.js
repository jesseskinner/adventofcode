import readline from "node:readline";

const map = [];

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    map.push(line.split(""));
  })
  .on("close", () => {
    let squares = 0;

    for (let y = 0; y < map.length; y++) {
      const row = map[y];
      for (let x = 0; x < row.length; x++) {
        if (row[x] === "#") {
          for (
            let i = Math.min(map.length - y, map[0].length - x) - 1;
            i > 0;
            i--
          ) {
            if (
              row[x + i] === "#" &&
              map[y + i][x] === "#" &&
              map[y + i][x + i] === "#"
            ) {
              squares++;
            }
          }
        }
      }
    }

    console.log(squares);
  });
