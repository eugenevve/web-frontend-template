import { InputHTMLAttributes } from "react";

export interface IRadio extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: boolean;
}
