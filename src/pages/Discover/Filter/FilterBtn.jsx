export default function FilterBtn({ title, text, defaultVal = false }) {
  return (
    <>
      <div className='cards-filter-btn__title'>{title}</div>
      <div className='cards-filter-btn__caret'></div>
      <div className={`cards-filter-btn__text${defaultVal ? ' default-val-color' : ''}`}>
        {text}
      </div>
    </>
  );
}