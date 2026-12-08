import readline from "node:readline";

const instructions = [];
const columns = ["X"];

function column(x) {
  const index = columns.indexOf(x);
  if (index === -1) {
    columns.push(x);
    return columns.length - 1;
  }
  return index;
}

readline
  .createInterface(process.stdin)
  .on("line", (line) => {
    const [from, to] = line.split(" is ");

    if (to.startsWith("at ")) {
      instructions.push([
        "at",
        column(from),
        ...to.slice(3).split(",").map(Number),
      ]);
    } else if (to.startsWith("between ")) {
      const [_, a, b] = /^between ([A-Z]+) and ([A-Z]+)$/.exec(to);
      instructions.push(["between", column(from), column(a), column(b)]);
    } else {
      let [_, dx, dy, a] = /^([-+0-9]+),([-+0-9]+) from ([A-Z]+)$/.exec(to);
      dx = parseInt(dx);
      dy = parseInt(dy);
      instructions.push(["from", column(from), column(a), dx, dy]);
    }
  })
  .on("close", () => {
    const xColumn = columns.length;
    const yColumn = columns.length + 1;

    const m = instructions.map((i) => {
      const row = Array.from(Array(columns.length + 2), () => 0);
      const [type, from, ...details] = i;

      row[from] = 1;

      if (type === "at") {
        const [x, y] = details;
        row[xColumn] = x;
        row[yColumn] = y;
      } else if (type === "between") {
        const [a, b] = details;
        row[a] = -0.5;
        row[b] = -0.5;
      } else {
        const [a, dx, dy] = details;
        row[a] = -1;
        row[xColumn] = dx;
        row[yColumn] = dy;
      }

      return row;
    });

    const numRows = m.length;
    const numColumns = m[0].length;

    for (let r = 0, c = 0; r < numRows; r++) {
      let row = m[r];

      while (!row[c]) {
        // swap with a row that has a coefficient
        for (let r1 = r + 1; r1 < numRows; r1++) {
          const row1 = m[r1];
          if (row1[c]) {
            // switch this row with ours
            m[r] = row1;
            m[r1] = row;
            row = row1;
            break;
          }
        }
        if (!row[c]) c++;
      }

      // normalize by dividing row by value if not 1
      if (row[c] !== 1) {
        const value = row[c];
        for (let c = 0; c < numColumns; c++) {
          row[c] /= value;
        }
      }

      // make sure this is the only coefficient in this column
      for (let r1 = r + 1; r1 < numRows; r1++) {
        const row1 = m[r1];
        if (row1[c]) {
          const value = row1[c];
          for (let c = 0; c < numColumns; c++) {
            row1[c] -= row[c] * value;
          }
        }
      }
    }

    // now solve first row
    const row = m[0];
    for (let c = 1; c < numColumns - 2; c++) {
      const column = row[c];
      if (column) {
        // find pivot
        const pivot = m.findLast((row) => row[c] === 1);
        for (let c1 = 0; c1 < numColumns; c1++) {
          row[c1] -= column * pivot[c1];
        }
      }
    }

    console.log(m[0].slice(-2).join(","));
  });
