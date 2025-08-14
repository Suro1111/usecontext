import { useContext, useState } from "react";

import "./ProgramingLessons.css";

import { SectionTitleInfo } from "../SectionTitleInfo/SectionTitleInfo";
import lessonsImg from "../../../assets/images/lessons.svg";
import { ViewButton } from "./ViewButton/ViewButton";
import { myContext } from "../../../App";

export const ProgramingLessons = () => {
  const [cur, setCur] = useState(0);
  const context = useContext(myContext);
  console.log(context);

  return (
    <section id="programingLessons" ref={context.lessonsRef}>
      <SectionTitleInfo
        title="Ծրագրավորման"
        titleBold="դասընթացներ"
        desq="Ծրագրավորման դասընթացներ նախատեսված սկսնակների համար"
      />
      <div className="container">
        <div className="parentBox">
          <div className="boxSlider">
            {context.dataLessons[cur].map((d, i) => {
              return (
                <div className="display" key={i}>
                  <img src={d.image} alt="img" />
                  <h3 className="orange">{d.title}</h3>
                  <h3 className="lesson">{d.lesson}</h3>
                  <ViewButton />
                  <div className="itemBox">
                    <p>{d.time}</p>
                    <p>{d.gin}</p>
                  </div>
                </div>
              );
            })}
            <div className="radio">
              {context.dataLessons.map((d, i) => (
                <input
                  type="radio"
                  key={i}
                  name="inp"
                  checked={cur === i}
                  onChange={() => setCur(i)}
                />
              ))}
            </div>
          </div>
          <img src={lessonsImg} alt="lessonsImg" className="lessonsImg" />
        </div>
      </div>
    </section>
  );
};
