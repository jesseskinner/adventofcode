import split from "split";

const rLine =
  /^Valve ([A-Z]{2}) has flow rate=([0-9]+); tunnels? leads? to valves? ([A-Z, ]+)$/;

const valves = {};

process.stdin
  .pipe(split())
  .on("data", (line) => {
    if (!line) return;

    const m = rLine.exec(line);
    const valve = m[1];
    const rate = +m[2];
    const tunnels = m[3].split(", ");

    valves[valve] = { rate, tunnels };
  })
  .on("close", () => {
    console.log(getMax(30, "AA", []));
  });

function getMax(time, valve, opened, from) {
  let released = 0;
  for (const o of opened) {
    released += valves[o].rate;
  }

  if (time > 1) {
    const { rate, tunnels } = valves[valve];
    let max = 0;

    if (rate > 0 && !opened.includes(valve)) {
      max = getMax(time - 1, valve, [...opened, valve]);
    }

    return (
      released +
      Math.max(
        max,
        ...tunnels.map((dest) =>
          dest === from ? 0 : getMax(time - 1, dest, opened, valve),
        ),
      )
    );
  }

  return released;
}
