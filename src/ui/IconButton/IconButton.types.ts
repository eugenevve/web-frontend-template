import { ButtonHTMLAttributes } from "react";

import { ButtonKind } from "../ButtonContainer/ButtonContainer.types";

export interface IIconButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  kind?: ButtonKind;
  isLoading?: boolean;
}
