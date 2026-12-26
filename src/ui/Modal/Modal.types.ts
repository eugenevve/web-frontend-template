import { ReactNode, CSSProperties } from "react";

export interface IModal {
  title: string;
  children: ReactNode;
  onClose: () => void;
  style?: CSSProperties;
}
