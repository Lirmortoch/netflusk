import { Link } from "react-router-dom";
import Dropdown from "../ui/Dropdown/Dropdown";

export default function DesktopNavBar({}) {
  return (
    <>
      <Link to={`/`} className="header-nav__links">Home</Link>
      <Link to={`in-progress`} className="header-nav__links">Discover</Link>

      <Link to={`in-progress`} className="header-nav__links">Search</Link>
      <Dropdown 
        dropdownBtn={{text: 'People', classes: "header-nav__links links__button",}}
        dropdownContentStyles="dropdown-styles-1"
        dropdownStyles="links dropdown dropdown-styles-arrow drop-on-middle"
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
    </>
  );
}