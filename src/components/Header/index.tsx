import { ThemeButton } from "@app/theme/ThemeButton";
import { LogoIcon } from "@app/ui/Icons";
import { FC } from "react";
import { Link } from "react-router";

import styles from "./Header.module.css";

export const Header: FC = () => {
  return (
    <div className={styles.container}>
      <Link to="/">
        <LogoIcon className={styles.logo} />
      </Link>
      <ThemeButton />
    </div>
  );
};
