import type { IProcessor } from "../interfaces/IProcessor.js";
import type { IDocument } from "../interfaces/IDocument.js";

export class ImageProcessor implements IProcessor {
  process(document: IDocument): void {
    console.log(`Processing Image: ${document.type}`);
  }
}
