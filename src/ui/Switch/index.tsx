import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Switch.module.css";
import { ISwitch } from "./Switch.types";

export const Switch: FC<ISwitch> = ({ label, error, disabled, ...props }) => {
  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "");
  const labelStyle = classNames(styles.label, error ? styles.error : "");

  return (
    <label className={containerStyle}>
      <input type="checkbox" {...props} disabled={disabled} className={styles.input} />
      <div className={styles.switch}>
        <div className={styles.thumb} />
      </div>
      <div className={labelStyle}>{label}</div>
    </label>
  );
};
