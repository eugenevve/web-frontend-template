import { ReactNode } from "react";

import { IAlign } from "../TableHeader/TableHeader.types";

export interface ITableBody {
  content: ReactNode[][];
  columnAlignments: (IAlign | undefined)[];
}
