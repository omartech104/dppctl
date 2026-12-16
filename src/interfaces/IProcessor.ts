import type { IDocument } from "./IDocument.ts";

export interface IProcessor {
  process(document: IDocument): void | Promise<void>;
}
