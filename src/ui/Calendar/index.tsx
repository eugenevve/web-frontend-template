import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Calendar.module.css";
import { ICalendar } from "./Calendar.types";
import { ErrorMessage } from "../ErrorMessage";

export const Calendar: FC<ICalendar> = ({ label, disabled, error, className, ...props }) => {
  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "", className || "");
  const inputStyle = classNames(styles.input, error ? styles.error : "", className || "");

  return (
    <label className={containerStyle}>
      {label && <div className={styles.label}>{label}</div>}
      <input {...props} type="date" disabled={disabled} className={inputStyle} />
      <ErrorMessage>{error}</ErrorMessage>
    </label>
  );
};
