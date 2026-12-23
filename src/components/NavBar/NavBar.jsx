import useMediaQuery from "../../hooks/useMediaQuery.js";

import DesktopNavBar from "./DesktopNavBar/DesktopNavBar.jsx";
import MobileNavBar from "./MobileNavBar/MobileNavBar.jsx";

export default function NavBar() {
  const isMobile = useMediaQuery('(max-width: 767px)');

  return (
    <nav className="header__nav header-nav">
      { isMobile ? <MobileNavBar/> : <DesktopNavBar/> }
    </nav>
  );
}