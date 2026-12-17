import type { IPStrategy } from "./IPStrategy.js";
import type { IDocument } from "../interfaces/IDocument.js";
import { processFactory } from "../factories/processFactory.js";

export class HQPStrategy implements IPStrategy {
  async process(document: IDocument): Promise<void> {
    console.log(`[High Quality Processing Strategy] Initializing high-quality enhanced processing pipeline for: ${document.name}`);
    const processor = processFactory.getprocessor(document.type);
    if (processor) {
      await processor.process(document);
    }
    console.log(`[High Quality Processing Strategy] High-quality rendering and processing finalized for: ${document.name}`);
  }
}
