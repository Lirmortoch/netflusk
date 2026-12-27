import { useState } from 'react';
import Dropdown from '../../../components/ui/Dropdown/Dropdown';

export default function Filter({ children, btn, filterClassesBtn = undefined, additionalProps = {}, idValue }) {
  const [clicked, setClicked] = useState(false);
  function handleToggleClick() {
    setClicked(prevState => !prevState);
  }

  const btnClass = `${filterClassesBtn !== undefined ? filterClassesBtn : ''}${clicked ? ' active' : ''}`;
  const dropProps = {
    additionalFuncs: [{ val: handleToggleClick, isAsync: false }],
    ...additionalProps
  }
  
  return (
    <Dropdown 
      dropdownBtn={{ classes: btnClass, text: btn }}
      dropdownStyles={`dropdown`}
      dropdownContentStyles="dropdown-styles-2"
      dropdownType='click'
      isSmart={true}
      smartOptions={{ onMiddle: true, moreSpaceToTop: {isTrue: true, val: 5} }}
      dropdownAdditionalProps={{ ...dropProps }}
      >
        <ul className="cards-filters__select cards-filter" id={idValue}>
          { children }
        </ul>
    </Dropdown>
  );
}