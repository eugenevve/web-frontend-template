import { InputHTMLAttributes } from "react";

export interface ICalendar extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}
