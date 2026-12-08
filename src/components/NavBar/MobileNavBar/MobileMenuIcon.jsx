import { useState, useRef } from "react";
import useOnClickOutside from "../../../hooks/useOnClickOutside";

export default function MobileMenuIcon({}) {
  const [active, setActive] = useState(false);
  const btnRef = useRef();

  useOnClickOutside([btnRef], () => setActive(false));

  return (
    <div className={`mobile-menu-icon${active ? ' active' : ''}`} ref={btnRef} onClick={() => setActive(prevState => !prevState)}>
      <div className="mobile-menu-icon__arrow"></div>
      <div className="mobile-menu-icon__short-line mmi-line"></div>
      <div className="mobile-menu-icon__short-line mmi-line"></div>
      <div className="mobile-menu-icon__long-line mmi-line"></div>
    </div>
  );
}