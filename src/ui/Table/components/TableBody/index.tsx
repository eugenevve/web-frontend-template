import { FC } from "react";

import styles from "./TableBody.module.css";
import { CellContent } from "../CellContent";
import { ITableBody } from "./TableBody.types";

export const TableBody: FC<ITableBody> = ({ content, columnAlignments }) => (
  <tbody>
    {content.map((row, index) => (
      <tr key={index} className={styles.row}>
        {row.map((cell, index) => (
          <td key={index} className={styles.cell}>
            <CellContent align={columnAlignments[index]}>{cell}</CellContent>
          </td>
        ))}
      </tr>
    ))}
  </tbody>
);
