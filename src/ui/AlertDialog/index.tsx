import { useEscapeKey } from "@app/hooks/useEscapeKey";
import { FC } from "react";

import styles from "./AlertDialog.module.css";
import { IAlertDialog } from "./AlertDialog.types";
import { Button } from "../Button";
import { ButtonKind } from "../ButtonContainer/ButtonContainer.types";

export const AlertDialog: FC<IAlertDialog> = ({ title, children, onCancel, onAccept }) => {
  useEscapeKey(onCancel || onAccept);

  return (
    <div className={styles.overlay}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div>{title}</div>
          <div className={styles.section}>{children}</div>
        </div>
        <div className={styles.actions}>
          {onCancel && (
            <Button onClick={onCancel} kind={ButtonKind.SECONDARY}>
              Cancel
            </Button>
          )}
          <Button onClick={onAccept}>Continue</Button>
        </div>
      </div>
    </div>
  );
};
