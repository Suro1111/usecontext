import { NavLink } from "./NavLink/NavLink";
import { RegisterButton } from "../RegisterButton/RegisterButton";

import logo from "../../assets/images/logo.png";
import hamburger from "../../assets/images/hamburger.png";

import "./Nav.css";

export const Nav = () => {
  return (
    <nav id="navTop">
      <div className="container">
        <div className="navBlock">
          <a href="#" className="logo">
            <img src={logo} alt="logoSmartCode" />
          </a>
          <NavLink />
          <RegisterButton />
          <img src={hamburger} alt="hamburger" className="hamburger" />
        </div>
      </div>
    </nav>
  );
};
