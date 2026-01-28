/*for (let i = 1; i <= 15; i++) {
  let spaces = " ".repeat(i);
  console.log(spaces + "HELLO WORLD");
}*/
import uppercase from "uppercase";

import fs from "fs";

let output = "";

for (let i = 1; i <= 15; i++) {
  let spaces = " ".repeat(i);
  if (i % 2 == 0) output += spaces + "hello world\n";
  else output += spaces + uppercase("hello world\n");
}

fs.writeFileSync("hello.txt", output);

console.log("הקובץ hello.txt נוצר בהצלחה!");
