import { Error, Refresh } from '../Icons';

export default function ErrorWithReload({ title, additionalClasses = undefined }) {
  function handleReload() {
    window.location.reload();
  }

  return (
    <div className={`block-error${additionalClasses === undefined ? '' : ` ${additionalClasses}`}`}>
      <h4 className="block-error__title block-error-title">
        <span className="block-error-title__icon">
          <Error />
        </span>
        <span className="block-error-title__text">{title}</span>
      </h4>

      <p className="block-error__text">Something went wrong while loading this section.</p>

      <button className="block-error__button block-err-btn" onClick={handleReload}>
        <span className="block-err-btn__icon">
          <Refresh />
        </span>
        <span className="block-err-btn__text">Try again</span>
      </button>
    </div>
  );
}