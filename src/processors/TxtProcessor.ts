import type { IDocument } from "../interfaces/IDocument.js";
import type { IProcessor } from "../interfaces/IProcessor.js";
import fs from "fs/promises";
import path from "path";

export class TxtProcessor implements IProcessor {
  async process(document: IDocument): Promise<void> {
    console.log(`Processing Text Document: ${document.name}`);
    const filePath = document.path || path.resolve(process.cwd(), document.name);
    
    try {
      const content = await fs.readFile(filePath, "utf-8");
      const watermarkText = "\n\n========================================\n[WATERMARK: PROCESSING - AUTOMATED]\n========================================\n";
      const watermarkedContent = content + watermarkText;

      const ext = path.extname(document.name);
      const base = path.basename(document.name, ext);
      const outputFilename = `${base}_watermarked${ext}`;
      const outputPath = path.resolve(path.dirname(filePath), outputFilename);

      await fs.writeFile(outputPath, watermarkedContent, "utf-8");
      console.log(`Watermarked TXT document successfully saved to: ${outputPath}`);
    } catch (error) {
      console.error(`Failed to watermark TXT document ${document.name}:`, error);
      throw error;
    }
  }
}
