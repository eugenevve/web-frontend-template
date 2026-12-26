import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./InputOtp.module.css";
import { IInputOtp } from "./InputOtp.types";
import { ErrorMessage } from "../ErrorMessage";

export const InputOtp: FC<IInputOtp> = ({ label, length = 6, value, disabled, error, className, ...props }) => {
  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "", className || "");
  const cellsStyle = classNames(styles.cells, error ? styles.error : "", className || "");
  const inputStyle = classNames(styles.input, error ? styles.error : "", className || "");
  const activeIndex = Math.min(value.length, length - 1);

  return (
    <label className={containerStyle}>
      {label && <div className={styles.label}>{label}</div>}
      <div className={styles.content}>
        <div className={cellsStyle} style={{ gridTemplateColumns: `repeat(${length}, 1fr)` }}>
          {Array.from({ length }, (_, index) => (
            <div key={index} className={classNames(styles.cell, index === activeIndex ? styles.active : "")}>
              {value[index] || ""}
            </div>
          ))}
        </div>
        <input
          {...props}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]*"
          maxLength={length}
          value={value}
          disabled={disabled}
          className={inputStyle}
        />
      </div>
      <ErrorMessage>{error}</ErrorMessage>
    </label>
  );
};
