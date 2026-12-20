// One five-star one-line alarm clock review (122 characters, 23 words): a 6:30 eviction from sleep, with nine-minute snooze rent. A tiny Node program writes it to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Five stars: it doesn't wake me up; at 6:30 it evicts me from sleep, then charges nine-minute rent every time I hit snooze.";
try { mkdirSync("/output", { recursive: true }); writeFileSync("/output/entry.txt", line); } catch {}
console.log(line);
