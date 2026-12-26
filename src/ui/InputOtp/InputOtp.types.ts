import { InputHTMLAttributes } from "react";

export interface IInputOtp extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  value: string;
  length?: number;
  error?: string;
}
