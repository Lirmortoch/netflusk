import { Link } from "react-router-dom";
import Dropdown from "../../ui/Dropdown/Dropdown"

import MobileMenuIcon from "./MobileMenuIcon";

export default function MobileNavBar({}) {
  return ( 
    <Dropdown 
      dropdownBtn={{ classes: "header-nav__links", text: <MobileMenuIcon /> }}
      dropdownContentStyles="dropdown-styles-2"
      dropdownStyles="links dropdown"
      dropdownType='click'
      isSmart={true}
      >
        <ul className="links__list link-list">
          <div className="link-list__wrap">
            <li className="link-list__item">
              <Link to={`/`} className="header-nav__links">Home</Link>
            </li>
            <li className="link-list__item">
              <Link to={`in-progress`} className="header-nav__links">Discover</Link>
            </li>

            <li className="link-list__item">
              <Link to={`in-progress`} className="header-nav__links">Search</Link>
            </li>

            <li className="link-list__item">
              <Dropdown
                dropdownBtn={{text: 'People', classes: "header-nav__links links__button",}}
                dropdownContentStyles="dropdown-styles-1"
                dropdownStyles="links dropdown"
                dropdownType='hover'
                >
                  <ul className="links__list link-list">
                    <div className="link-list__wrap">
                      <li className="link-list__item">
                        <Link to={`in-progress`}>Popular</Link>
                      </li>
                    </div>
                  </ul>
              </Dropdown>
            </li>
          </div>
        </ul>
    </Dropdown>
  );
}