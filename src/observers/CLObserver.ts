// Console Logger Observer

import type { IPObserver } from "./IPObserver.js"

export class CLObserver implements IPObserver {
  update(message: string): void {
      console.log(`Log: ${message}`);
      
  }
}
