import type { IDocument } from "../interfaces/IDocument.js";
import type { IProcessor } from "../interfaces/IProcessor.js";
import { Jimp, loadFont } from "jimp";
import { SANS_32_BLACK } from "jimp/fonts";
import path from "path";

export class ImageProcessor implements IProcessor {
  async process(document: IDocument): Promise<void> {
    console.log(`Processing Image Document: ${document.name}`);
    const filePath = document.path || path.resolve(process.cwd(), document.name);

    try {
      const image = await Jimp.read(filePath);
      const font = await loadFont(SANS_32_BLACK);
      image.print({
        font,
        x: 20,
        y: 20,
        text: "[WATERMARK: PROCESSING]",
      });

      const ext = path.extname(document.name);
      const base = path.basename(document.name, ext);
      const outputFilename = `${base}_watermarked${ext}`;
      const outputPath = path.resolve(path.dirname(filePath), outputFilename);

      await image.write(outputPath);
      console.log(`Watermarked Image document successfully saved to: ${outputPath}`);
    } catch (error) {
      console.error(`Failed to watermark Image document ${document.name}:`, error);
      throw error;
    }
  }
}
