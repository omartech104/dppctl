import { ImageProcessor } from "../processors/ImageProcessor.js";
import { PDFProcessor } from "../processors/PDFProcessor.js";
import { WordProcessor } from "../processors/WordProcessor.js";
import { ExcelProcessor } from "../processors/ExcelProcessor.js";
import { DocumentType } from "../enums/DocumentType.js";
export class processFactory {
  static getprocessor(type: DocumentType) {
    switch (type) {
      case DocumentType.PDF:
        return new PDFProcessor();
      case DocumentType.EXCEL:
        return new ExcelProcessor();
      case DocumentType.WORD:
        return new WordProcessor();
      case DocumentType.IMAGE:
        return new ImageProcessor();

      default:
        console.error("The type that's been inserted is not valid");
        break;
    }
  }
}
