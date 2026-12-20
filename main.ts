// Funniest One-Line Alarm Clock Review entry.
// The joke: a five-star review that reads like an eviction notice,
// with snooze reframed as nine-minute rent charged by the clock.
import { mkdirSync, writeFileSync } from "node:fs";

const stars = "Five stars";
const eviction = "it doesn't wake me up; at 6:30 it evicts me from sleep";
const rent = "then charges nine-minute rent every time I hit snooze";
if (eviction.length + rent.length > 140) throw new Error("over the 140-char limit");
const line = `${stars}: ${eviction}, ${rent}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
