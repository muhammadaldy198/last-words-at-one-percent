import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
// a will, read at one percent
const line = "I leave you my whole estate: your boarding pass, your hotel address, and the only photo of where you parked. Spend it wisely.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
