import Dropdown from "../../ui/Dropdown/Dropdown"

import { handleSetNotification } from "../../../store/notificationReducer";
import { useDispatch } from "react-redux";

import MobileMenuIcon from "./MobileMenuIcon";
import MobileLink from "./MobileLink";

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
            <MobileLink to={`/`} onClick={handleInProgress}>Home</MobileLink>

            <MobileLink to={`/discover`} >Discover</MobileLink>
                        
            <MobileLink to={`/search`} onClick={handleInProgress}>Search</MobileLink>

            <li className="link-list__item">
              <Dropdown
                dropdownBtn={{text: 'People', classes: "header-nav__links links__button",}}
                dropdownContentStyles="dropdown-styles-1"
                dropdownStyles="links dropdown"
                dropdownType='hover'
                >
                  <ul className="links__list link-list">
                    <div className="link-list__wrap">
                      <MobileLink to={`/people/popular`} onClick={handleInProgress}>Popular</MobileLink>
                    </div>
                  </ul>
              </Dropdown>
            </li>
          </div>
        </ul>
    </Dropdown>
  );
}