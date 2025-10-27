import { Activity } from "react";
import zurichSantanderLogo from "../../assets/zurich-santander-logo.svg";
import "./style/Header.css";
import { Logout } from "../Logout";

const Header = ({ userName }: { userName?: string }) => {
  const userInfo = userName ? userName : null;

  return (
    <header className="main-header">
      <div className="logo-container">
        <img
          src={zurichSantanderLogo}
          alt="Zurich Santander Logo"
          className="logo"
        />
      </div>
      <Activity mode={userInfo ? "visible" : "hidden"}>
        <div className="profile-container">
          <span className="user-name">{userInfo}</span>
          <Logout/>
        </div>
      </Activity>
    </header>
  );
};

export default Header;
