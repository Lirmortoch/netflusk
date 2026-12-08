export default function MovieShowTemplate({ name = undefined }) {
  return (
    <section className={`page-block${name !== undefined ? ` ${name}` : ''}`}>
      <div className={`page-block__header loader-elem`}></div>

      <div className={`slider horizontal-slider main-page-block__slider page-block__slider movie-show-slider`}>
        <ul className="slider__wrap loader-elem"></ul>
      </div>
    </section>
  );
}