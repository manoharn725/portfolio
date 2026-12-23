import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/Theme/ThemeContext";
import AntdProvider from "./theme/AntdProvider";
import "./styles/main.scss";
import App from "./App";

const el = document.getElementById("root");

const root = ReactDOM.createRoot(el);

root.render(
  <React.StrictMode>
    <ThemeProvider>
      <AntdProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AntdProvider>
    </ThemeProvider>
  </React.StrictMode>
);
