import type { IProcessor } from "../interfaces/IProcessor.js";
import type { IDocument } from "../interfaces/IDocument.js";
import mammoth from "mammoth";
import { Document, Packer, Paragraph, TextRun, Header } from "docx";
import fs from "fs/promises";
import path from "path";

export class WordProcessor implements IProcessor {
  async process(document: IDocument): Promise<void> {
    console.log(`Processing Word Document: ${document.name}`);
    const filePath = document.path || path.resolve(process.cwd(), document.name);

    try {
      // Extract raw text from the existing docx
      const result = await mammoth.extractRawText({ path: filePath });
      const text = result.value || "";

      // Split text into paragraphs
      const lines = text.split("\n").filter((line) => line.trim().length > 0);
      const paragraphs = lines.map(
        (line) =>
          new Paragraph({
            children: [
              new TextRun({
                text: line,
              }),
            ],
          })
      );

      // If no text found, add a default paragraph
      if (paragraphs.length === 0) {
        paragraphs.push(
          new Paragraph({
            children: [
              new TextRun({
                text: "(Empty document content)",
              }),
            ],
          })
        );
      }

      // Create a new Word document with a header watermark and the content
      const doc = new Document({
        sections: [
          {
            headers: {
              default: new Header({
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: "--- WATERMARK: PROCESSING ---",
                        bold: true,
                        color: "FF0000",
                        size: 20,
                      }),
                    ],
                  }),
                ],
              }),
            },
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: "[WATERMARK: PROCESSING - AUTOMATED]",
                    bold: true,
                    color: "FF0000",
                    size: 24,
                  }),
                ],
              }),
              new Paragraph({
                children: [new TextRun({ text: "" })],
              }),
              ...paragraphs,
            ],
          },
        ],
      });

      const buffer = await Packer.toBuffer(doc);
      const ext = path.extname(document.name);
      const base = path.basename(document.name, ext);
      const outputFilename = `${base}_watermarked${ext}`;
      const outputPath = path.resolve(path.dirname(filePath), outputFilename);

      await fs.writeFile(outputPath, buffer);
      console.log(`Watermarked Word document successfully saved to: ${outputPath}`);
    } catch (error) {
      console.error(`Failed to watermark Word document ${document.name}:`, error);
      throw error;
    }
  }
}
