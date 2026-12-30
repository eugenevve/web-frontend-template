import { FC } from "react";

import styles from "./CellContent.module.css";
import { ICellContent } from "./CellContent.types";

export const CellContent: FC<ICellContent> = ({ align, children }) => (
  <div className={styles.container} data-align={align}>
    <div className={styles.content}>{children}</div>
  </div>
);
