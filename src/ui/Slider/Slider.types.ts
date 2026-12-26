import { InputHTMLAttributes } from "react";

export interface ISlider extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: boolean;
}
