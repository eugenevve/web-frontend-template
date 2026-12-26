import { ReactNode } from "react";

export interface IAlert {
  status: AlertStatus;
  title: string;
  children: ReactNode;
  onClose?: () => void;
}

export enum AlertStatus {
  SUCCESS = "success",
  ERROR = "error",
  WARNING = "warning",
  INFO = "info",
}

export interface IIcon {
  className?: string;
}
