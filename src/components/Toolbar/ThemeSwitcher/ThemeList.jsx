import { useSelector, useDispatch } from "react-redux";

import { handleSetTheme } from "../../../store/appReducer.js";
import { wordToRegularCase } from '../../../utils/utils.js'

export default function ThemeList({ themesList, themeIcons }) {
  const theme = useSelector(({ appSettings }) => appSettings.theme);
  const dispatch = useDispatch();

  return (
    <div>
      <ul className="theme-switcher__list themes-list">
        {themesList.map((item, i) => (
          <li key={i + item[0]} className={`themes-list__item${item === theme ? ' current' : ''}`}>
            <button onClick={() => dispatch(handleSetTheme(item))} className="theme-item">
              <div className="theme-item__icon">{themeIcons[item]}</div>
              <p className="theme-item__text">{wordToRegularCase(item)}</p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}