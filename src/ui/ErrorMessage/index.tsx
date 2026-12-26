import { FC } from "react";

import styles from "./ErrorMessage.module.css";
import { IErrorMessage } from "./ErrorMessage.types";

export const ErrorMessage: FC<IErrorMessage> = ({ children }) => {
  if (!children) return null;

  return <label className={styles.container}>{children}</label>;
};
