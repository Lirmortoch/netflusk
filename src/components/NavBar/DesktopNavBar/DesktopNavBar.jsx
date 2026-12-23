import { useDispatch } from "react-redux";

import Dropdown from "../../ui/Dropdown/Dropdown";
import { handleSetNotification } from "../../../store/notificationReducer";
import DesktopLink from './DesktopLink';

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
      <DesktopLink to={`/`}>Home</DesktopLink>
      <DesktopLink to={`/discover`}>Discover</DesktopLink>

      <DesktopLink to={`/search`} onClick={handleInProgress}>Search</DesktopLink>
      <Dropdown 
        dropdownBtn={{text: 'People', classes: "header-nav__links links__button",}}
        dropdownContentStyles="dropdown-styles-1"
        dropdownStyles="links dropdown dropdown-styles-arrow drop-on-middle"
        dropdownType='hover'
        >
          <ul className="links__list link-list">
            <div className="link-list__wrap">
              <li className="link-list__item">
                <DesktopLink to={`/people/popular`} onClick={handleInProgress}>Popular</DesktopLink>
              </li>
            </div>
          </ul>
      </Dropdown>
    </>
  );
}