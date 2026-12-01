import * as fs from "node:fs";

const complaint =
  "You scroll videos of other cats for an hour, then act surprised when I sit on the phone you clearly love more than me.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", complaint, "utf8");
