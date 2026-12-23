import useDropdown from './useDropdown';

import DropdownContent from "./DropdownContent";
import DropdownBtn from './DropdownBtn';

import DropdownRegularInside from "./DropdownRegularInside";
import DropdownSmartInside from "./DropdownSmartInside";

export default function Dropdown({ children, dropdownBtn, dropdownType, dropdownStyles = '', dropdownContentStyles = '', isSmart = false, smartOptions = {}, dropdownAdditionalProps = {} }) {
  
  const hasArrow = dropdownStyles.includes('dropdown-styles-arrow');

  const { 
    show,
    mounted,
    dropdownPosition,

    dropdownRef,
    dropdownContentRef,
    dropdownBtnRef,
    
    wrapperEvents,
    buttonEvents,

    dropdownClass,
  } = useDropdown(dropdownType, isSmart, smartOptions, dropdownStyles, dropdownContentStyles, dropdownAdditionalProps);

  const finalBtn = <DropdownBtn {...dropdownBtn} buttonRef={dropdownBtnRef} events={buttonEvents} />;
  const finalContent = <DropdownContent open={show} contentRef={dropdownContentRef} hasArrow={hasArrow}>{children}</DropdownContent>;

  const dropdownProps = {
    dropdownClass,

    dropdownRef,

    btn: finalBtn,
    content: finalContent,

    ...wrapperEvents,

    // ...dropdownAdditionalProps
  };

  const DropdownInside = isSmart
    ? DropdownSmartInside
    : DropdownRegularInside;

  return (
    <DropdownInside
      {...dropdownProps}
      {...(isSmart ? { mounted, dropdownPosition } : {})}
    />
  );
}