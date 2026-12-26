export interface IToastContainer {
  position: ToastPosition;
  duration: number;
  maxVisible: number;
}

type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
