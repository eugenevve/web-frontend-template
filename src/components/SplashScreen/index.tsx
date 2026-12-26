import iosPWASplash from "@app/utils/iosPWASplash";
import { FC, useEffect } from "react";

export const SplashScreen: FC = () => {
  useEffect(() => {
    iosPWASplash("/favicons/favicon-512-512.png", "#FFFFFF");
  }, []);
  return null;
};
