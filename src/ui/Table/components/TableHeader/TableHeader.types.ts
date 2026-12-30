export interface ITableHeader {
  header: IHeader[][];
}

export interface IHeader {
  title: string;
  align?: IAlign;
  colSpan?: number;
  rowSpan?: number;
}

export type IAlign = "left" | "center" | "right";
