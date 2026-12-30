import { ReactNode } from "react";

import { IHeader } from "./components/TableHeader/TableHeader.types";

export interface ITable {
  header: IHeader[][];
  content: ReactNode[][];
}
