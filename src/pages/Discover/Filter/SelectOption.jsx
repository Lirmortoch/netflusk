export default function SelectOption({ children, value, isCurrent = false, additionalClasses = undefined, btnClick, }) {
  return (
    <li className={`cards-select__option${isCurrent ? 'active' : ''}`}>
      <button onClick={btnClick} value={value}>
        <span>{children}</span>
        { isCurrent ? <span></span> : null }
      </button>
    </li>
  );
}