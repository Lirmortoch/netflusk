export default function MovieShowSwitcherBtn({text, icon = null, additionalClasses = undefined, ...props}) {
  return (
    <button className={`movie-show-switcher__button mss-btn${additionalClasses && ` ${additionalClasses}`}`} {...props}>
      { icon }
      <span className="mss-btn__text">{text}</span>
    </button>
  );
}