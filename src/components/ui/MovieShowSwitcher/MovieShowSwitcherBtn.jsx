export default function MovieShowSwitcherBtn({text, icon = null, additionalClasses = undefined, ...props}) {
  return (
    <button className={`movie-show-switcher__button mss-btn${additionalClasses && ` ${additionalClasses}`}`} {...props}>
      { icon === null ? null : <span className="mss-btn__icon">{icon}</span> }
      <span className="mss-btn__text">{text}</span>
    </button>
  );
}