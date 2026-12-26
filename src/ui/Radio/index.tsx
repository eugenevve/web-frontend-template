import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Radio.module.css";
import { IRadio } from "./Radio.types";

export const Radio: FC<IRadio> = ({ label, error, disabled, ...props }) => {
  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "");
  const labelStyle = classNames(styles.label, error ? styles.error : "");

  return (
    <label className={containerStyle}>
      <input type="radio" {...props} disabled={disabled} className={styles.input} />
      <div className={styles.radio} />
      <div className={labelStyle}>{label}</div>
    </label>
  );
};
