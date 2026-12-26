import { ReactNode } from "react";

export interface IBadge {
  kind?: BadgeKind;
  className?: string;
  children?: ReactNode;
}

export enum BadgeKind {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  SUCCESS = "success",
  WARNING = "warning",
  ERROR = "error",
}
