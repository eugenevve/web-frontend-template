import { IAlign, IHeader } from "@app/ui/Table/components/TableHeader/TableHeader.types";

export const getColumnAlignments = (header: IHeader[][]): IAlign[] => {
  const grid: (IHeader | undefined)[][] = [];

  header.forEach((row, rowIndex) => {
    row.reduce((columnIndex, column) => {
      while (grid[rowIndex]?.[columnIndex]) columnIndex++;

      const colSpan = column.colSpan ?? 1;
      const rowSpan = column.rowSpan ?? 1;

      for (let r = 0; r < rowSpan; r++) {
        for (let c = 0; c < colSpan; c++) {
          (grid[rowIndex + r] ??= [])[columnIndex + c] = column;
        }
      }

      return columnIndex + colSpan;
    }, 0);
  });

  return (grid[header.length - 1] ?? []).map((column) => column?.align ?? "center");
};
