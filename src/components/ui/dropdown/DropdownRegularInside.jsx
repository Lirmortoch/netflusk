export default function DropdownRegularInside({ dropdownStyles, dropdownClass, dropdownRef, btn, content, ...wrapperProps }) {
  return (
    <div className={dropdownClass} ref={dropdownRef} {...wrapperProps}>
      { btn }

      { content } 
    </div>
  );
}