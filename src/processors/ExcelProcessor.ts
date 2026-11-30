import type { IDocument } from "../interfaces/IDocument.js";
import type { IProcessor } from "../interfaces/IProcessor.js";

export class ExcelProcessor implements IProcessor {
  process(document: IDocument): void {
    console.log(`Processing Excel: ${document.name}`);
  }
}
