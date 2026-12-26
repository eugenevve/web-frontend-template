import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./ButtonContainer.module.css";
import { ButtonKind, IButtonContainer } from "./ButtonContainer.types";
import { Loader } from "../Loader";
import { Spinner } from "../Spinner";

export const ButtonContainer: FC<IButtonContainer> = ({
  kind = ButtonKind.PRIMARY,
  className,
  children,
  isLoading,
  icon,
  ...props
}) => {
  const style = classNames(styles.container, styles[kind], className || "");

  return (
    <button {...props} className={style} disabled={isLoading || props.disabled}>
      {isLoading && (icon ? <Spinner /> : <Loader />)}
      {!isLoading && children}
    </button>
  );
};
