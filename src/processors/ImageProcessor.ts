import type { IDocument } from "../interfaces/IDocument.js";
import type { IProcessor } from "../interfaces/IProcessor.js";

export class ImageProcessor implements IProcessor {
  process(document: IDocument): void {
    console.log(`Processing Image: ${document.name}`);
  }
}
