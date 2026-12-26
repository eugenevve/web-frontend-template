import { ButtonHTMLAttributes } from "react";

import { ButtonKind } from "../ButtonContainer/ButtonContainer.types";

export interface IButton extends ButtonHTMLAttributes<HTMLButtonElement> {
  kind?: ButtonKind;
  isLoading?: boolean;
}
