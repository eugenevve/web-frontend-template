import { ThemeKind } from "@app/theme/Theme.types";
import { useTheme } from "@app/theme/useTheme";
import { FC } from "react";
import { Helmet } from "react-helmet-async";

export const Head: FC = () => {
  const { resolvedTheme } = useTheme();
  const icon = resolvedTheme === ThemeKind.DARK ? "/favicons/dark" : "/favicons";

  return (
    <Helmet>
      {/* Basic */}
      <title>Project</title>
      <link rel="manifest" href="/manifest.webmanifest" />
      <meta name="description" content="Description of the project" />

      {/* Styles */}
      <meta name="theme-color" content="var(--background-secondary)" />
      <meta name="msapplication-TileColor" content="var(--background-secondary)" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no, viewport-fit=cover" />

      {/* Favicons */}
      <link rel="apple-touch-icon" href="/favicons/favicon-180-180.png" />
      <link rel="icon" type="image/png" sizes="32x32" href={`${icon}/favicon-32-32.png`} />
      <link rel="icon" type="image/png" sizes="16x16" href={`${icon}/favicon-16-16.png`} />

      {/* Share */}
      <meta property="og:url" content="/" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content="Project" />
      <meta property="og:description" content="Description of the project" />
      <meta property="og:image" content="/favicons/favicon-512-512.png" />
    </Helmet>
  );
};
