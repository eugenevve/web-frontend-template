import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Slider.module.css";
import { ISlider } from "./Slider.types";

export const Slider: FC<ISlider> = ({ label, error, disabled, ...props }) => {
  const containerStyle = classNames(styles.container, disabled ? styles.disabled : "");
  const labelStyle = classNames(styles.label, error ? styles.error : "");

  return (
    <label className={containerStyle}>
      <div className={labelStyle}>{label}</div>
      <input type="range" {...props} disabled={disabled} className={styles.input} />
    </label>
  );
};
