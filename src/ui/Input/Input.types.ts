import { InputMaskProps } from "@react-input/mask";
import { InputHTMLAttributes } from "react";

export interface IInput extends InputMaskProps, InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  mask?: string;
  error?: string;
}
