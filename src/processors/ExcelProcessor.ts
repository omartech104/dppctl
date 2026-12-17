import type { IDocument } from "../interfaces/IDocument.js";
import type { IProcessor } from "../interfaces/IProcessor.js";
import ExcelJS from "exceljs";
import path from "path";

export class ExcelProcessor implements IProcessor {
  async process(document: IDocument): Promise<void> {
    console.log(`Processing Excel Document: ${document.name}`);
    const filePath = document.path || path.resolve(process.cwd(), document.name);

    try {
      const workbook = new ExcelJS.Workbook();
      await workbook.xlsx.readFile(filePath);

      workbook.worksheets.forEach((sheet) => {
        sheet.spliceRows(1, 0, ["[WATERMARK: PROCESSING - AUTOMATED]"]);
        const row = sheet.getRow(1);
        row.font = { bold: true, color: { argb: "FFFF0000" }, size: 14 };
      });

      const ext = path.extname(document.name);
      const base = path.basename(document.name, ext);
      const outputFilename = `${base}_watermarked${ext}`;
      const outputPath = path.resolve(path.dirname(filePath), outputFilename);

      await workbook.xlsx.writeFile(outputPath);
      console.log(`Watermarked Excel document successfully saved to: ${outputPath}`);
    } catch (error) {
      console.error(`Failed to watermark Excel document ${document.name}:`, error);
      throw error;
    }
  }
}
