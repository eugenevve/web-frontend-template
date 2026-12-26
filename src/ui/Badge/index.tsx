import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import styles from "./Badge.module.css";
import { IBadge } from "./Badge.types";
import { BadgeKind } from "./Badge.types";

export const Badge: FC<IBadge> = ({ kind = BadgeKind.PRIMARY, className, children }) => {
  const style = classNames(styles.container, styles[kind], className || "");

  return <div className={style}>{children}</div>;
};
