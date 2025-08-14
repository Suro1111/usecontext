import { useContext } from "react";
import { myContext } from "../../App";


import "./WebSitePage.css";

export const WebSitePage = () => {
  const context = useContext(myContext)
  return (
    <div className="webBox">
      {context.webSitePageData.map((w, i) => {
        return (
          <a href={w.link} key={i} target="_blank">
            <i className={w.logo}></i>
          </a>
        );
      })}
    </div>
  );
};
