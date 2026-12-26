import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./IconButton.module.css";
import { IIconButton } from "./IconButton.types";
import { ButtonContainer } from "../ButtonContainer";
import { ButtonKind } from "../ButtonContainer/ButtonContainer.types";

export const IconButton: FC<IIconButton> = ({
  kind = ButtonKind.PRIMARY,
  className,
  children,
  isLoading,
  ...props
}) => {
  const style = classNames(styles.container, className || "");

  return (
    <ButtonContainer type="button" {...props} kind={kind} isLoading={isLoading} icon className={style}>
      {children}
    </ButtonContainer>
  );
};
