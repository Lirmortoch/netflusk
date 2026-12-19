import PageBlock from "../../components/ui/PageBlock/PageBlock";
import MovieShowSlider from "../../components/ui/MovieShowSlider/MovieShowSlider";

export default function HomePageBlock({ title, name, actions = null, moviesFnc = undefined, showsFnc = undefined, fncArgs = [], typeOfMedia}) {
  return (
    <PageBlock
      title={title}
      name={`${name} main-page__block`}
      actions={actions}
    >
      <MovieShowSlider
        name={typeOfMedia}
        moviesFnc={moviesFnc}
        showsFnc={showsFnc}
        fncArgs={fncArgs}
        sliderClasses={'main-page-block__slider'}
      />
    </PageBlock>
  );
}