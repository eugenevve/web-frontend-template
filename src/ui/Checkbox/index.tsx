import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Checkbox.module.css";
import { ICheckbox } from "./Checkbox.types";
import { CheckIcon } from "../Icons";

export const Checkbox: FC<ICheckbox> = ({ label, error, disabled, ...props }) => {
  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "");
  const labelStyle = classNames(styles.label, error ? styles.error : "");

  return (
    <label className={containerStyle}>
      <input type="checkbox" {...props} disabled={disabled} className={styles.input} />
      <div className={styles.checkbox}>{props.checked && <CheckIcon className={styles.check} />}</div>
      <div className={labelStyle}>{label}</div>
    </label>
  );
};
