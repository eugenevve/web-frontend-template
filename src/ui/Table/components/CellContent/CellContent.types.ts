import { ReactNode } from "react";

import { IAlign } from "../TableHeader/TableHeader.types";

export interface ICellContent {
  align?: IAlign;
  children: ReactNode;
}
