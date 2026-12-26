import { useEscapeKey } from "@app/hooks/useEscapeKey";
import { FC } from "react";

import styles from "./Modal.module.css";
import { IModal } from "./Modal.types";
import { ButtonKind } from "../ButtonContainer/ButtonContainer.types";
import { IconButton } from "../IconButton";
import { XmarkIcon } from "../Icons";

export const Modal: FC<IModal> = ({ title, children, onClose, style }) => {
  useEscapeKey(onClose);

  return (
    <div className={styles.overlay}>
      <div className={styles.container} style={style}>
        <div className={styles.header}>
          <div>{title}</div>
          <IconButton kind={ButtonKind.SECONDARY} onClick={onClose}>
            <XmarkIcon />
          </IconButton>
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
};
