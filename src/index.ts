import { Document } from "./models/Document.js";
import { Process } from "./models/Process.js";
import { PDFProcessor } from "./processors/PDFProcessor.js";
import { WordProcessor } from "./processors/WordProcessor.js";

console.log("=== DOCUMENTS ===");
console.log(Document);

console.log("=== PROCESSES ===");
console.log(Process);

const pdfProcess = new PDFProcessor();
pdfProcess.process(Document[0]!);

const wordProcessor = new WordProcessor();
wordProcessor.process(Document[4]!);
