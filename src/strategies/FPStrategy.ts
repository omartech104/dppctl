import type { IPStrategy } from "./IPStrategy.js";
import type { IDocument } from "../interfaces/IDocument.js";
import { processFactory } from "../factories/processFactory.js";

export class FPStrategy implements IPStrategy {
  async process(document: IDocument): Promise<void> {
    console.log(`[Fast Processing Strategy] Executing fast processing for: ${document.name}`);
    const processor = processFactory.getprocessor(document.type);
    if (processor) {
      await processor.process(document);
    }
    console.log(`[Fast Processing Strategy] Completed fast processing for: ${document.name}`);
  }
}
