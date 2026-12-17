import { TxtProcessor } from "./processors/TxtProcessor.js";
import { WordProcessor } from "./processors/WordProcessor.js";
import { ExcelProcessor } from "./processors/ExcelProcessor.js";
import { PDFProcessor } from "./processors/PDFProcessor.js";
import { ImageProcessor } from "./processors/ImageProcessor.js";
import { FPStrategy } from "./strategies/FPStrategy.js";
import { CPStrategy } from "./strategies/CPStrategy.js";
import { HQPStrategy } from "./strategies/HQPStrategy.js";
import { PContext } from "./strategies/PContext.js";
import { DocumentType } from "./enums/DocumentType.js";
import { Document, Packer, Paragraph, TextRun } from "docx";
import ExcelJS from "exceljs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Jimp } from "jimp";
import path from "path";
import fs from "fs/promises";

async function runTests() {
  console.log("Running comprehensive watermarking tests for all processors...");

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

  // 2. Test WordProcessor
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
  const docxBuffer = await Packer.toBuffer(sampleDoc);
  await fs.writeFile(sampleDocxPath, docxBuffer);

  const wordProcessor = new WordProcessor();
  await wordProcessor.process({
    id: 2,
    name: "sample_essay.docx",
    type: DocumentType.WORD,
    size: 500,
    path: sampleDocxPath,
  });

  // 3. Test ExcelProcessor
  const sampleExcelPath = path.resolve("src/sample_sheet.xlsx");
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Data");
  sheet.addRow(["Item", "Value"]);
  sheet.addRow(["Alpha", 100]);
  sheet.addRow(["Beta", 200]);
  await workbook.xlsx.writeFile(sampleExcelPath);

  const excelProcessor = new ExcelProcessor();
  await excelProcessor.process({
    id: 3,
    name: "sample_sheet.xlsx",
    type: DocumentType.EXCEL,
    size: 300,
    path: sampleExcelPath,
  });

  // 4. Test PDFProcessor
  const samplePdfPath = path.resolve("src/sample_doc.pdf");
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 400]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  page.drawText("Hello PDF Document for testing watermarking.", {
    x: 50,
    y: 300,
    size: 16,
    font,
    color: rgb(0, 0, 0),
  });
  const pdfBytes = await pdfDoc.save();
  await fs.writeFile(samplePdfPath, pdfBytes);

  const pdfProcessor = new PDFProcessor();
  await pdfProcessor.process({
    id: 4,
    name: "sample_doc.pdf",
    type: DocumentType.PDF,
    size: 1200,
    path: samplePdfPath,
  });

  // 5. Test ImageProcessor
  const sampleImagePath = path.resolve("src/sample_image.png");
  const image = new Jimp({ width: 400, height: 300, color: 0xffffffff });
  await image.write(sampleImagePath);

  const imageProcessor = new ImageProcessor();
  await imageProcessor.process({
    id: 5,
    name: "sample_image.png",
    type: DocumentType.IMAGE,
    size: 800,
    path: sampleImagePath,
  });

  // 6. Test Processing Strategies with PContext
  console.log("Testing processing strategies...");
  const testDoc = {
    id: 6,
    name: "report.txt",
    type: DocumentType.TXT,
    size: 150,
    path: txtPath,
  };

  const context = new PContext(new FPStrategy());
  await context.executeStrategy(testDoc);

  context.setStrategy(new CPStrategy());
  await context.executeStrategy(testDoc);

  context.setStrategy(new HQPStrategy());
  await context.executeStrategy(testDoc);

  console.log("All processor and strategy tests completed successfully!");
}

runTests().catch((err) => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
