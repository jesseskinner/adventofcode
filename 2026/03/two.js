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
          for (let x1 = map[0].length - x - 1; x1 > 0; x1--) {
            for (let y1 = map.length - y - 1; y1 >= 0; y1--) {
              if (
                map[y + y1]?.[x + x1] === "#" &&
                map[y + y1 + x1]?.[x + x1 - y1] === "#" &&
                map[y + x1]?.[x - y1] === "#"
              ) {
                squares++;
              }
            }
          }
        }
      }
    }

    console.log(squares);
  });
