import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text = "I bought a boomerang that doesn't come back, which I'm slowly realizing is just a very expensive stick.";
const outputDirectory = new URL("/output/", import.meta.url);
const outputFile = new URL("entry.txt", outputDirectory);
const expected = `${text}\n`;
const expectedBytes = Buffer.from(expected, "utf8");

if (text.length < 1 || text.length > 200 || /[\r\n]/.test(text)) {
  throw new Error("Entry must be a single line of 1 to 200 characters");
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputFile, expectedBytes);
if (!readFileSync(outputFile).equals(expectedBytes)) {
  throw new Error("Written entry does not match expected output");
}
