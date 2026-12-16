import { ImageProcessor } from "../processors/ImageProcessor.js";
import { PDFProcessor } from "../processors/PDFProcessor.js";
import { WordProcessor } from "../processors/WordProcessor.js";
import { ExcelProcessor } from "../processors/ExcelProcessor.js";
import { TxtProcessor } from "../processors/TxtProcessor.js";
import { DocumentType } from "../enums/DocumentType.js";
import type { IProcessor } from "../interfaces/IProcessor.js";

export class processFactory {
  static getprocessor(type: DocumentType): IProcessor | undefined {
    switch (type) {
      case DocumentType.PDF:
        return new PDFProcessor();
      case DocumentType.EXCEL:
        return new ExcelProcessor();
      case DocumentType.WORD:
        return new WordProcessor();
      case DocumentType.IMAGE:
        return new ImageProcessor();
      case DocumentType.TXT:
        return new TxtProcessor();
      default:
        console.error("The type that's been inserted is not valid");
        return undefined;
    }
  }
}
