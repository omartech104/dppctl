import type { IDocument } from "../interfaces/IDocument.js";

export interface IPStrategy {
  process(document: IDocument): Promise<void> | void;
}
