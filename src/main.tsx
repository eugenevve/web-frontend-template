import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import { Provider } from "react-redux";

import { App } from "./App.tsx";
import { store } from "./redux/store.ts";
import { ThemeProvider } from "./theme/ThemeProvider.tsx";
import { ToastContainer } from "./ui/ToastContainer/index.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <App />
        <ToastContainer position="bottom-right" duration={5000} maxVisible={5} />
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
