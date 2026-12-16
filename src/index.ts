import { DocumentType } from "./enums/DocumentType.js";
import { processFactory } from "./factories/processFactory.js";
import type { IDocument } from "./interfaces/IDocument.js";
import { createInterface } from "readline";
import path from "node:path";
import fs from "node:fs/promises";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

function getDocumentType(filename: string): DocumentType {
  const ext = path.extname(filename).toLowerCase();
  switch (ext) {
    case ".txt":
      return DocumentType.TXT;
    case ".docx":
      return DocumentType.WORD;
    case ".pdf":
      return DocumentType.PDF;
    case ".xlsx":
    case ".xls":
      return DocumentType.EXCEL;
    case ".png":
    case ".jpg":
    case ".jpeg":
      return DocumentType.IMAGE;
    default:
      throw new Error(`Unsupported file extension: ${ext}`);
  }
}

rl.question("Enter Document File Name (e.g., report.txt or essay.docx): ", async (filename: string) => {
  try {
    const cleanName = filename.trim();
    const resolvedPath = path.resolve(process.cwd(), cleanName);

    const stats = await fs.stat(resolvedPath);
    const docType = getDocumentType(cleanName);

    const doc: IDocument = {
      id: Date.now(),
      name: cleanName,
      type: docType,
      size: stats.size,
      path: resolvedPath,
    };

    const processor = processFactory.getprocessor(docType);
    if (!processor) {
      console.error(`No processor found for document type: ${docType}`);
      return;
    }

    await processor.process(doc);
  } catch (error) {
    console.error("Error processing document:", error);
  } finally {
    rl.close();
  }
});
