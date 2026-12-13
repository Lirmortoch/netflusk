export default function DropdownContent({ children, open, contentRef, hasArrow = false }) {
  const dropDownClass = `dropdown__content${open ? ' open' : ''}`;

  if (hasArrow) {
    return (
      <div className={dropDownClass} ref={contentRef} >
        <div className="dropdown-content__arrow-block">{children}</div>
      </div>  
    );
  }

  return (
    <div className={dropDownClass} ref={contentRef} >
      {children}
    </div>
  );
}