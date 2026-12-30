import { FC } from "react";

import styles from "./TableHeader.module.css";
import { ITableHeader } from "./TableHeader.types";
import { CellContent } from "../CellContent";

export const TableHeader: FC<ITableHeader> = ({ header }) => (
  <thead>
    {header.map((row, index) => (
      <tr key={index}>
        {row.map((column, index) => (
          <th key={index} className={styles.header} colSpan={column.colSpan} rowSpan={column.rowSpan}>
            <CellContent align={column.align}>{column.title}</CellContent>
          </th>
        ))}
      </tr>
    ))}
  </thead>
);
