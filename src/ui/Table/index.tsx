import { getColumnAlignments } from "@app/utils/columnAlign";
import { FC } from "react";

import { TableBody } from "./components/TableBody";
import { TableHeader } from "./components/TableHeader";
import styles from "./Table.module.css";
import { ITable } from "./Table.types";

export const Table: FC<ITable> = ({ header = [], content = [] }) => {
  const columnAlignments = getColumnAlignments(header);

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <TableHeader header={header} />
        <TableBody content={content} columnAlignments={columnAlignments} />
      </table>
    </div>
  );
};
