import { SelectHTMLAttributes } from "react";

export interface ISelect extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: IOption[];
  error?: string;
}

export interface IOption {
  value: string;
  label: string;
}
