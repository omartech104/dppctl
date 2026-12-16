import type { IDocument } from "../interfaces/IDocument.js";
import { DocumentType } from "../enums/DocumentType.js";

export class DocumentModel implements IDocument {
  constructor(
    public id: number,
    public name: string,
    public type: DocumentType,
    public size: number,
    public path: string
  ) {}
}
