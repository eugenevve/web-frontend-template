import { toast } from "@app/redux/toastStore";
import { FC, useEffect, useState } from "react";

import { Alert } from "../Alert";
import styles from "./Toast.module.css";
import type { IToast } from "./Toast.types";

export const Toast: FC<IToast> = ({ item, duration }) => {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || duration <= 0) return;

    const timer = setTimeout(() => {
      toast.dismiss(item.id);
    }, duration);

    return () => clearTimeout(timer);
  }, [item.id, duration, paused]);

  return (
    <div className={styles.container} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Alert status={item.status} title={item.title} onClose={() => toast.dismiss(item.id)}>
        {item.description}
      </Alert>
    </div>
  );
};
