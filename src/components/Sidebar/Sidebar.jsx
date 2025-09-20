import Logo from "../PageNav/Logo";
import AppNav from "../AppNav/AppNav";
import styles from "./Sidebar.module.css";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
function Sidebar() {
  return (
    <div className={styles.sidebar}>
      <Logo />
      <AppNav />

      {/* This outlet element is basically all the code we pass into the element of a nested route */}
      {/* Technically exactly same as the children prop we did before*/}
      <Outlet />

      <Footer />
    </div>
  );
}

export default Sidebar;
