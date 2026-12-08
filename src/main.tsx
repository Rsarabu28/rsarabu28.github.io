import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/inter-tight/wght-italic.css";
import "./styles.css";
import App from "./App";
import { StandaloneArticleContext } from "./siteLinks";

const root = document.getElementById("root")!;
const standaloneArticle = root.hasAttribute("data-standalone-article");
const Router = standaloneArticle ? BrowserRouter : HashRouter;

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <StandaloneArticleContext.Provider value={standaloneArticle}>
      <Router basename={standaloneArticle ? import.meta.env.BASE_URL : undefined}>
        <App />
      </Router>
    </StandaloneArticleContext.Provider>
  </React.StrictMode>,
);
