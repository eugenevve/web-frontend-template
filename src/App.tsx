import { Head } from "@app/components/Head";
import { FC } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import { SplashScreen } from "./components/SplashScreen";
import { useOnlineStatus } from "./hooks/useOnline";
import { FormPage } from "./pages/FormPage";
import { HomePage } from "./pages/HomePage";
import { NonVirtualPage } from "./pages/NonVirtualPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OfflinePage } from "./pages/OfflinePage";
import { TablesPage } from "./pages/TablesPage";
import { VirtualPage } from "./pages/VirtualPage";

export const App: FC = () => {
  const isOnline = useOnlineStatus();

  if (!isOnline) {
    return <OfflinePage />;
  }

  return (
    <>
      <Head />
      <SplashScreen />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tables" element={<TablesPage />} />
          <Route path="/form" element={<FormPage />} />
          <Route path="/virtual" element={<VirtualPage />} />
          <Route path="/non-virtual" element={<NonVirtualPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};
