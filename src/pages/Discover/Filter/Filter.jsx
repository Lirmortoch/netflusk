import Dropdown from '../../../components/ui/Dropdown/Dropdown';

export default function Filter({ children, btn, filterClassesBtn = undefined, additionalProps = {}, idValue }) {
  return (
    <Dropdown 
      dropdownBtn={{ classes: filterClassesBtn, text: btn }}
      dropdownStyles={`dropdown`}
      dropdownContentStyles="dropdown-styles-2"
      dropdownType='click'
      isSmart={true}
      smartOptions={{ onMiddle: true }}
      dropdownAdditionalProps={{ ...additionalProps }}
      >
        <ul className="cards-filters__select cards-filter" id={idValue}>
          { children }
        </ul>
    </Dropdown>
  );
}