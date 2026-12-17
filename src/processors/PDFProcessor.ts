import type { IDocument } from "../interfaces/IDocument.js";
import type { IProcessor } from "../interfaces/IProcessor.js";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import fs from "fs/promises";
import path from "path";

export class PDFProcessor implements IProcessor {
  async process(document: IDocument): Promise<void> {
    console.log(`Processing PDF Document: ${document.name}`);
    const filePath = document.path || path.resolve(process.cwd(), document.name);

    try {
      const existingPdfBytes = await fs.readFile(filePath);
      const pdfDoc = await PDFDocument.load(existingPdfBytes);
      const helveticaBoldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

      const pages = pdfDoc.getPages();
      for (const page of pages) {
        const { width, height } = page.getSize();
        const watermarkText = "[WATERMARK: PROCESSING - AUTOMATED]";
        const fontSize = 24;
        const textWidth = helveticaBoldFont.widthOfTextAtSize(watermarkText, fontSize);

        page.drawText(watermarkText, {
          x: width / 2 - textWidth / 2,
          y: height - 50,
          size: fontSize,
          font: helveticaBoldFont,
          color: rgb(1, 0, 0),
          opacity: 0.7,
        });
      }

      const pdfBytes = await pdfDoc.save();
      const ext = path.extname(document.name);
      const base = path.basename(document.name, ext);
      const outputFilename = `${base}_watermarked${ext}`;
      const outputPath = path.resolve(path.dirname(filePath), outputFilename);

      await fs.writeFile(outputPath, pdfBytes);
      console.log(`Watermarked PDF document successfully saved to: ${outputPath}`);
    } catch (error) {
      console.error(`Failed to watermark PDF document ${document.name}:`, error);
      throw error;
    }
  }
}
