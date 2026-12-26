import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Textarea.module.css";
import { ITextarea } from "./Textarea.types";
import { ErrorMessage } from "../ErrorMessage";

export const Textarea: FC<ITextarea> = ({ label, disabled, error, className, ...props }) => {
  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "", className || "");
  const inputStyle = classNames(styles.input, error ? styles.error : "", className || "");

  return (
    <label className={containerStyle}>
      {label && <div className={styles.label}>{label}</div>}
      <textarea {...props} disabled={disabled} className={inputStyle} />
      <ErrorMessage>{error}</ErrorMessage>
    </label>
  );
};
