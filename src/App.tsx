import { FC } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

export const App: FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<></>} />
      </Routes>
    </BrowserRouter>
  );
};
