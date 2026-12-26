import { classNames } from "@app/utils/classNames";
import { InputMask } from "@react-input/mask";
import { FC } from "react";

import styles from "./Input.module.css";
import { IInput } from "./Input.types";
import { ErrorMessage } from "../ErrorMessage";

export const Input: FC<IInput> = ({ label, mask, disabled, error, className, ...props }) => {
  const Component = mask ? InputMask : "input";

  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "", className || "");
  const inputStyle = classNames(styles.input, error ? styles.error : "", className || "");

  return (
    <label className={containerStyle}>
      {label && <div className={styles.label}>{label}</div>}
      <Component {...props} mask={mask} disabled={disabled} className={inputStyle} />
      <ErrorMessage>{error}</ErrorMessage>
    </label>
  );
};
