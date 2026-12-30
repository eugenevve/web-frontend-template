import { FC } from "react";

import styles from "./TableBody.module.css";
import { CellContent } from "../CellContent";
import { ITableBody } from "./TableBody.types";

export const TableBody: FC<ITableBody> = ({ content, columnAlignments }) => (
  <tbody>
    {content.map((row, rowIndex) => (
      <tr key={rowIndex} className={styles.row}>
        {row.map((cell, cellIndex) => (
          <td key={cellIndex} className={styles.cell}>
            <CellContent align={columnAlignments[cellIndex]}>{cell}</CellContent>
          </td>
        ))}
      </tr>
    ))}
  </tbody>
);
