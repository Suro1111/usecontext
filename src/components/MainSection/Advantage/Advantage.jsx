import { useContext, useState } from "react";

import advantageLogo from "../../../assets/images/advantage.svg";
import { SectionTitleInfo } from "../SectionTitleInfo/SectionTitleInfo";
import { RegisterButton } from "../../RegisterButton/RegisterButton";
import { OpenCloseFunction } from "./OpenCloseFunction/OpenCloseFunction";

import "./Advantage.css";
import { myContext } from "../../../App";

export const Advantage = () => {
  const [openItemId, setOpenItemId] = useState(null);
  const context = useContext(myContext);
  function handleItemClick(itemId) {
    setOpenItemId(openItemId === itemId ? null : itemId);
  }

  return (
    <section id="advantage" ref={context.advantageRef}>
      <SectionTitleInfo
        title="Ինչո՞ւ սովորել"
        titleBold="մեզ մոտ"
        desq="Մեզ մոտ ծրագրավորում սովորելը ձեռնտու է"
      />
      <div className="container">
        <div className="containerBox">
          <img src={advantageLogo} alt="advantageLogo" />
          <div className="box">
            {context.adventageData.map((item) => {
              return (
                <OpenCloseFunction
                  item={item}
                  key={item.id}
                  isOpen={openItemId === item.id}
                  onItemClick={handleItemClick}
                />
              );
            })}
          </div>
        </div>
      </div>
      <RegisterButton adventageData={context.adventageData} />
    </section>
  );
};
