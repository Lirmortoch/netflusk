import { Arrow } from "../../../components/ui/Icons";

export default function FilterBtn({ title, text, defaultVal = false }) {
  return (
    <>
      <div className='cards-filter-btn__title'>{title}</div>
      <div className='cards-filter-btn__caret'><Arrow /></div>
      <div className={`cards-filter-btn__text${defaultVal ? ' default-val-color' : ''}`}>
        {text}
      </div>
    </>
  );
}