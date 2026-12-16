import { TxtProcessor } from "./processors/TxtProcessor.js";
import { WordProcessor } from "./processors/WordProcessor.js";
import { DocumentType } from "./enums/DocumentType.js";
import { Document, Packer, Paragraph, TextRun } from "docx";
import path from "path";
import fs from "fs/promises";

async function runTests() {
  console.log("Running watermarking tests...");

  // 1. Test TxtProcessor
  const txtPath = path.resolve("src/report.txt");
  const txtProcessor = new TxtProcessor();
  await txtProcessor.process({
    id: 1,
    name: "report.txt",
    type: DocumentType.TXT,
    size: 100,
    path: txtPath,
  });

  // 2. Test WordProcessor: create a sample docx first
  const sampleDocxPath = path.resolve("src/sample_essay.docx");
  const sampleDoc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: "This is a sample essay about design principles and software architecture.",
              }),
            ],
          }),
        ],
      },
    ],
  });
  const buffer = await Packer.toBuffer(sampleDoc);
  await fs.writeFile(sampleDocxPath, buffer);
  console.log("Created sample docx at:", sampleDocxPath);

  // Now watermark the Word document
  const wordProcessor = new WordProcessor();
  await wordProcessor.process({
    id: 2,
    name: "sample_essay.docx",
    type: DocumentType.WORD,
    size: 500,
    path: sampleDocxPath,
  });

  console.log("Word document watermarked successfully!");
  console.log("All watermarking tests completed successfully!");
}

runTests().catch(console.error);
