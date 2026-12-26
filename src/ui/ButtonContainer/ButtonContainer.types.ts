import { ButtonHTMLAttributes } from "react";

export interface IButtonContainer extends ButtonHTMLAttributes<HTMLButtonElement> {
  kind?: ButtonKind;
  isLoading?: boolean;
  icon?: boolean;
}

export enum ButtonKind {
  PRIMARY = "primary",
  SECONDARY = "secondary",
}
