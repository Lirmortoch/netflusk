import { Link } from "react-router-dom";
import Dropdown from "../../ui/Dropdown/Dropdown"

import { handleSetNotification } from "../../../store/notificationReducer";
import { useDispatch } from "react-redux";

import MobileMenuIcon from "./MobileMenuIcon";

export default function MobileNavBar({}) {
  const dispatch = useDispatch();

  function handleInProgress() {
    dispatch(handleSetNotification({
      type: 'in-progress',
      title: 'Work in progress',
      message: `Work in progress: will be ready as soon as possible!`,
      isSet: true,
    }));
  }
  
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
              <Link to={`/`} className="header-nav__links" onClick={handleInProgress}>Home</Link>
            </li>
            <li className="link-list__item">
              <Link to={``} className="header-nav__links" onClick={handleInProgress}>Discover</Link>
            </li>

            <li className="link-list__item">
              <Link to={``} className="header-nav__links" onClick={handleInProgress}>Search</Link>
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
                        <Link to={``} onClick={handleInProgress}>Popular</Link>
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