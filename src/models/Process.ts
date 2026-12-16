import type { IProcess } from "../interfaces/IProcess.js";
import { ProcessType } from "../enums/ProcessType.js";

export class ProcessModel implements IProcess {
  constructor(
    public id: number,
    public documentID: number,
    public status: ProcessType
  ) {}
}
