import { Link } from "react-router-dom";
import Dropdown from "../ui/Dropdown/Dropdown";

import { handleSetNotification } from "../../store/notificationReducer";
import { useDispatch } from "react-redux";

export default function DesktopNavBar({}) {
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
    <>
      <Link to={`/`} className="header-nav__links">Home</Link>
      <Link to={``} className="header-nav__links" onClick={handleInProgress}>Discover</Link>

      <Link to={``} className="header-nav__links" onClick={handleInProgress}>Search</Link>
      <Dropdown 
        dropdownBtn={{text: 'People', classes: "header-nav__links links__button",}}
        dropdownContentStyles="dropdown-styles-1"
        dropdownStyles="links dropdown dropdown-styles-arrow drop-on-middle"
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
    </>
  );
}