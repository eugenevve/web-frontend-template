import type { IToastItem } from "@app/redux/toastStore";

export interface IToast {
  item: IToastItem;
  duration: number;
}
