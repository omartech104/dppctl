import type { IPStrategy } from "./IPStrategy.js";
import type { IDocument } from "../interfaces/IDocument.js";

export class PContext {
  constructor(private strategy: IPStrategy) {}

  setStrategy(strategy: IPStrategy): void {
    this.strategy = strategy;
  }

  async executeStrategy(document: IDocument): Promise<void> {
    await this.strategy.process(document);
  }
}
