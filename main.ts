import { mkdir, writeFile } from "node:fs/promises";

const opening = "Sorry this excuse is late too — ";
const explanation = "it got stuck explaining to my calendar why 9:00 now means whenever the meeting already started.";
const excuse = opening + explanation;

if (excuse === "") {
  throw new Error("Excuse must not be empty.");
}
if (excuse.length < 1 || excuse.length > 160) {
  throw new Error("Excuse must contain 1–160 characters.");
}
if (/[\r\n]/.test(excuse)) {
  throw new Error("Excuse must not contain newlines.");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", excuse, "utf8");
