import { Error, Refresh } from '../Icons';

export default function MediaSliderError({ title }) {
  function handleReload() {
    window.location.reload();
  }

  return (
    <div className="slider__error slider-error">
      <h4 className="slider-error__title slider-err-title">
        <span className="slider-err-title__icon">
          <Error />
        </span>
        <span className="slider-err-title__text">{title}</span>
      </h4>

      <p className="slider-error__text">Something went wrong while loading this section.</p>

      <button className="slider-error__button slider-err-btn" onClick={handleReload}>
        <span className="slider-err-btn__icon">
          <Refresh />
        </span>
        <span className="slider-err-btn__text">Try again</span>
      </button>
    </div>
  );
}