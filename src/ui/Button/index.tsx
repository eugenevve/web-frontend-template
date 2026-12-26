import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Button.module.css";
import { IButton } from "./Button.types";
import { ButtonContainer } from "../ButtonContainer";
import { ButtonKind } from "../ButtonContainer/ButtonContainer.types";

export const Button: FC<IButton> = ({ kind = ButtonKind.PRIMARY, className, children, isLoading, ...props }) => {
  const style = classNames(styles.container, className || "");

  return (
    <ButtonContainer type="button" {...props} kind={kind} isLoading={isLoading} className={style}>
      {children}
    </ButtonContainer>
  );
};
