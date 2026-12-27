import { Check } from "../../../components/ui/Icons";

export default function SelectOption({ children, isCurrent = false, ...props }) {
  return (
    <li className={`cards-select__option select-option`}>
      <button className={`select-option__btn${isCurrent ? ' active' : ''}`} {...props}>
        <span className="select-option__text">{children}</span>
        { isCurrent 
          ? <span className="select-option__icon"><Check /></span> 
          : null 
        }
      </button>
    </li>
  );
}