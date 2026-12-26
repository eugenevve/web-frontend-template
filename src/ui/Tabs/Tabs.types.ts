import { ReactNode } from "react";

export interface ITabs {
  items: ITab[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export interface ITab {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}
