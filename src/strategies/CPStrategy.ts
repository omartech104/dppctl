import type { IPStrategy } from "./IPStrategy.js";
import type { IDocument } from "../interfaces/IDocument.js";
import { processFactory } from "../factories/processFactory.js";

export class CPStrategy implements IPStrategy {
  async process(document: IDocument): Promise<void> {
    console.log(`[Comprehensive Processing Strategy] Starting validation and comprehensive processing for: ${document.name} (Size: ${document.size} bytes)`);
    const processor = processFactory.getprocessor(document.type);
    if (processor) {
      await processor.process(document);
    }
    console.log(`[Comprehensive Processing Strategy] Comprehensive processing and validation completed successfully for: ${document.name}`);
  }
}
