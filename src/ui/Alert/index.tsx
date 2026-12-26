import { classNames } from "@app/utils/classNames";
import { FC } from "react";

import { InfoIcon, AcceptIcon, WarningIcon, ErrorIcon, XmarkIcon } from "../Icons";
import styles from "./Alert.module.css";
import { AlertStatus, IAlert, IIcon } from "./Alert.types";

const Icons: Record<AlertStatus, FC<IIcon>> = {
  [AlertStatus.SUCCESS]: AcceptIcon,
  [AlertStatus.ERROR]: ErrorIcon,
  [AlertStatus.WARNING]: WarningIcon,
  [AlertStatus.INFO]: InfoIcon,
};

export const Alert: FC<IAlert> = ({ status, title, children, onClose }) => {
  const Icon = Icons[status];

  return (
    <div className={classNames(styles.container, styles[status])}>
      <Icon className={styles.icon} />
      <div className={styles.content}>
        <div className={styles.header}>
          {title}
          {onClose && <XmarkIcon onClick={onClose} className={styles.closeIcon} />}
        </div>
        <div className={styles.section}>{children}</div>
      </div>
    </div>
  );
};
