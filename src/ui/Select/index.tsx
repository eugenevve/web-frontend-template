import { ChevronIcon } from "@app/ui/Icons";
import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Select.module.css";
import { ISelect } from "./Select.types";
import { ErrorMessage } from "../ErrorMessage";

export const Select: FC<ISelect> = ({ disabled, label, options, error, className, ...props }) => {
  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "", className || "");
  const inputStyle = classNames(styles.select, error ? styles.error : "", className || "");

  return (
    <label className={containerStyle}>
      {label && <div className={styles.label}>{label}</div>}
      <div className={styles.content}>
        <select {...props} disabled={disabled} className={inputStyle}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronIcon className={styles.icon} />
      </div>
      <ErrorMessage>{error}</ErrorMessage>
    </label>
  );
};
