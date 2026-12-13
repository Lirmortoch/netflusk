import { createPortal } from "react-dom";

export default function DropdownSmartInside({ mounted, dropdownPosition, dropdownClass, dropdownRef, btn, content, ...wrapperProps }) {
  return (
    <>
      { btn }

      {mounted && createPortal(
        <div
          className={dropdownClass}
          ref={dropdownRef}
          style={{...dropdownPosition}}
          {...wrapperProps}
        >
          { content }
        </div>,
        document.getElementById('smart-dropdown')
      )}
    </>
  );
}