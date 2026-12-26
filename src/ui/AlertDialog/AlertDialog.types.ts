import { ReactNode } from "react";

export interface IAlertDialog {
  title: string;
  children: ReactNode;
  onCancel?: () => void;
  onAccept: () => void;
}
