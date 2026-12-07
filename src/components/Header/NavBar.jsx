import { Link } from "react-router-dom";

import useMediaQuery from "../../hooks/useMediaQuery.js";
import Dropdown from "../ui/Dropdown/Dropdown.jsx";

export default function NavBar() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  console.log(isMobile)

  if (isMobile) {
    return (
      <nav className="header__nav header-nav">
        <Dropdown 
          dropdownBtn={{text: 'Mobile Menu', classes: "header-nav__links links__button",}}
          dropdownContentStyles="dropdown-styles-2"
          dropdownStyles="links dropdown"
          dropdownType='hover'
          >
            <ul className="links__list link-list">
              <div className="link-list__wrap">
                <li className="link-list__item">
                  <Link to={`/`} className="header-nav__links">Home</Link>
                </li>
                <li className="link-list__item">
                  <Link to={``} className="header-nav__links">Discover</Link>
                </li>

                <li className="link-list__item">
                  <Link to={``} className="header-nav__links">Search</Link>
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
                            <Link to={``}>Popular</Link>
                          </li>
                        </div>
                      </ul>
                  </Dropdown>
                </li>
              </div>
            </ul>
        </Dropdown>
      </nav>
    );
  }

  return (
    <nav className="header__nav header-nav">
      <Link to={`/`} className="header-nav__links">Home</Link>
      <Link to={``} className="header-nav__links">Discover</Link>

      <Link to={``} className="header-nav__links">Search</Link>
      <Dropdown 
        dropdownBtn={{text: 'People', classes: "header-nav__links links__button",}}
        dropdownContentStyles="dropdown-styles-1"
        dropdownStyles="links dropdown"
        dropdownType='hover'
        >
          <ul className="links__list link-list">
            <div className="link-list__wrap">
              <li className="link-list__item">
                <Link to={``}>Popular</Link>
              </li>
            </div>
          </ul>
      </Dropdown>
    </nav>
  );
}