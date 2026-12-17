// process notifier
import type { IPObserver } from "./IPObserver.js";

export class PNotifier {
  private observers: IPObserver[] = [];

  subscribe(observer: IPObserver): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: IPObserver): void {
    this.observers = this.observers.filter(
      item => item !== observer
    )
  }

  notify(message: string): void {
    this.observers.forEach(observer => observer.update(message))
  }
}
