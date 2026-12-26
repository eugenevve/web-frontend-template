import { toastStore } from "@app/redux/toastStore";
import { classNames } from "@app/utils/classNames";
import type { FC } from "react";
import { useSyncExternalStore } from "react";

import styles from "./ToastContainer.module.css";
import type { IToastContainer } from "./ToastContainer.types";
import { Toast } from "../Toast";

export const ToastContainer: FC<IToastContainer> = ({ position, duration, maxVisible }) => {
  const toasts = useSyncExternalStore(toastStore.subscribe, toastStore.getSnapshot);

  return (
    <div className={classNames(styles.container, styles[position])}>
      {toasts.slice(-maxVisible).map((item) => (
        <Toast key={item.id} item={item} duration={duration} />
      ))}
    </div>
  );
};
