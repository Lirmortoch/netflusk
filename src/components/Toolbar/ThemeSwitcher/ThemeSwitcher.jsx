import { useSelector } from "react-redux";

import Dropdown from "../../ui/Dropdown/Dropdown.jsx";

import ThemeButton from './ThemeButton.jsx';
import ThemeList from "./ThemeList.jsx";
import { SunIcon, MoonIcon, SystemSettingsIcon } from "./Icons.jsx";

// Theme switcher
export default function ThemeSwitcher() {
  const theme = useSelector(({ appSettings }) => appSettings.theme);

  const themeIcons = {
    'light': <SunIcon />,
    'dark': <MoonIcon />,
    'system': <SystemSettingsIcon />,
  }
  const themesList = Object.keys(themeIcons);
  
  return (
    <Dropdown 
      dropdownBtn={{ classes: "theme-switcher__button", text: <ThemeButton icon={themeIcons[theme]} />}}
      dropdownStyles="dropdown theme-switcher dropdown-styles-arrow"
      dropdownContentStyles="dropdown-styles-2"
      dropdownType='click'
      isSmart={true}
      smartOptions={{ onMiddle: true }}
      >
        <ThemeList themesList={themesList} themeIcons={themeIcons} />
    </Dropdown>
  );
}