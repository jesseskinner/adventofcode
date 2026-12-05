import readline from "node:readline";

readline.createInterface(process.stdin).on("line", (buttons) => {
  buttons = buttons.split(" ").map(createButton);

  const combos = buttons.flatMap((b1) =>
    buttons.flatMap((b2) => buttons.map((b3) => [b1, b2, b3])),
  );

  const numbers = new Set([0]);

  while (true) {
    const count = numbers.size;

    for (let n of numbers) {
      for (let b of buttons) {
        const result = b(n);
        if (String(result).length <= 4) {
          numbers.add(result);
        }
      }
    }

    if (numbers.size === count) break;
  }

  console.log([...numbers].reduce((t, n) => t + n, 0));
});

function createButton(b) {
  b = b.slice(1, -1);

  if (/^\d+$/.test(b)) {
    return (n) => +`${n || ""}${b}`;
  }

  if (/^\*\d+$/.test(b)) {
    b = +b.slice(1);
    return (n) => n * b;
  }

  if (/^\/\d+$/.test(b)) {
    b = +b.slice(1);
    return (n) => Math.floor(n / b);
  }

  if (/^\d+->\d+$/.test(b)) {
    let [x, y] = b.split("->");
    return (n) => +String(n).replaceAll(x, y);
  }

  if (b === "oct") {
    return (n) => +n.toString(8);
  }

  if (b === "bksp") {
    return (n) => +String(n).slice(0, -1);
  }

  throw new Error("Unknown button: " + b);
}
