// One-line CAPTCHA joke told in the machine's own voice.
// No network, randomness, clock, or input is used; the line never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Please prove you are human by identifying every traffic light; I will be over here, a robot, judging you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
