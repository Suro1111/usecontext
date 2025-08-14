import { useContext } from "react";
import "./NavLink.css";
import { myContext } from "../../../App";

export const NavLink = () => {
  let context = useContext(myContext);
  return (
    <ul>
      {context.navLink.map((n) => (
        <li key={n.title} onClick={() => context.scroolRef(n.ref)}>
          {n.title}
        </li>
      ))}
    </ul>
  );
};
