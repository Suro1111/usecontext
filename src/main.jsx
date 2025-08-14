import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import {
  webSitePageData,
  dataLessons,
  adventageData,
} from "./db/db.js";

createRoot(document.getElementById("root")).render(
  <App
    dataLessons={dataLessons}
    adventageData={adventageData}
    webSitePageData={webSitePageData}
  />
);
