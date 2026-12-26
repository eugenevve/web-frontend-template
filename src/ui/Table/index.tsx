import { getColumnAlignments } from "@app/utils/columnAlign";
import { FC } from "react";

import styles from "./Table.module.css";
import { ITable } from "./Table.types";

export const Table: FC<ITable> = ({ header = [], content = [] }) => {
  const columnAlignments = getColumnAlignments(header);

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          {header.map((row, index) => (
            <tr key={index}>
              {row.map((column, index) => (
                <th
                  key={index}
                  className={styles.header}
                  colSpan={column.colSpan}
                  rowSpan={column.rowSpan}
                  style={{ textAlign: column.align || "center" }}
                >
                  {column.title}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {content.map((row, index) => (
            <tr key={index} className={styles.row}>
              {row.map((cell, index) => (
                <td
                  key={index}
                  className={styles.cell}
                  style={{
                    textAlign: columnAlignments[index] || "center",
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
