import type { IProcessor } from "../interfaces/IProcessor.js";
import type { IDocument } from "../interfaces/IDocument.js";

export class WordProcessor implements IProcessor {
  process(document: IDocument): void {
    console.log(`Processing Word: ${document.name}`);
  }
}
