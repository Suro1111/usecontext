import { Nav } from "./components/Nav/Nav";
import { Header } from "./components/Header/Header";
import { MainSection } from "./components/MainSection/MainSection";
import { useRef, createContext } from "react";

export const myContext = createContext(null);

export const App = ({ webSitePageData, dataLessons, adventageData }) => {
  const lessonsRef = useRef(null);
  const advantageRef = useRef(null);

  const scroolRef = (arg) => arg.current.scrollIntoView({ behavior: "smooth" });

  const navLink = [
    { title: "Դասընթացներ", ref: lessonsRef },
    { title: "Առավելություններ", ref: advantageRef },
    { title: "Թրեյներներ", ref: lessonsRef },
    { title: "Մեր մասին", ref: lessonsRef },
  ];

  return (
    <>
      <myContext.Provider
        value={{
          navLink,
          scroolRef,
          webSitePageData,
          dataLessons,
          adventageData,
          lessonsRef,
          advantageRef
        }}
      >
        <Nav />
        <Header webSitePageData={webSitePageData} />
        <MainSection
        />
      </myContext.Provider>
    </>
  );
};
