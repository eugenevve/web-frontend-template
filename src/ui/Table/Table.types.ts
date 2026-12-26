import { ReactNode } from "react";

export interface ITable {
  header?: IHeader[][];
  content?: ReactNode[][];
}

export interface IHeader {
  title: string;
  align?: IAlign;
  colSpan?: number;
  rowSpan?: number;
}

export type IAlign = "left" | "center" | "right";
