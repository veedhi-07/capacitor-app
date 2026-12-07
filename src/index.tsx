import React from "react";
import ReactDOM from "react-dom/client";
// @ts-ignore Ionic CSS is resolved by the bundler, not TypeScript.
import "@ionic/react/css/core.css";
// @ts-ignore Ionic CSS is resolved by the bundler, not TypeScript.
import "@ionic/react/css/normalize.css";
// @ts-ignore Ionic CSS is resolved by the bundler, not TypeScript.
import "@ionic/react/css/structure.css";
// @ts-ignore Ionic CSS is resolved by the bundler, not TypeScript.
import "@ionic/react/css/typography.css";
// @ts-ignore Ionic CSS is resolved by the bundler, not TypeScript.
import "./App.css";
// @ts-ignore Ionic CSS is resolved by the bundler, not TypeScript.
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
