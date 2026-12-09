import { Document } from "./models/Document.js";
import { Process } from "./models/Process.js";
import { PDFProcessor } from "./processors/PDFProcessor.js";
import { WordProcessor } from "./processors/WordProcessor.js";

import { createInterface } from "readline";
import { readFile } from "node:fs/promises";
import path, { basename } from "node:path";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter File Name: ", async (filename: string) => {
  // console.log(`You entered ${filename}`);
  try {
    const cleanName = filename.trim();
    const resolvedPath = path.resolve(import.meta.dirname, cleanName);
    const content = await readFile(resolvedPath, "utf-8");
    console.log(content);
  } catch (error) {
    const err = error as NodeJS.ErrnoException;
    if (err.code === "ENOENT") {
      console.error(`File not found: ${filename.trim()}`);
    } else {
      console.error("Failed to read file:", error);
    }
  } finally {
    rl.close();
  }
});
// console.log("=== DOCUMENTS ===");
// console.log(Document);
//
// console.log("=== PROCESSES ===");
// console.log(Process);
//
// const pdfProcess = new PDFProcessor();
// pdfProcess.process(Document[0]!);
//
// const wordProcessor = new WordProcessor();
// wordProcessor.process(Document[3]!);
