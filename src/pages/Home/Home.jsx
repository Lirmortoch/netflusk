import { lazy, Suspense } from 'react';
import { useSelector } from 'react-redux';

import HomePageBlockLoader from './HomePageBlocks/HomePageBlockLoader';
import ShowOnScroll from '../../components/ui/ShowOnScroll/ShowOnScroll';

import Trending from './HomePageBlocks/Trending';
import Popular from './HomePageBlocks/Popular';

import PageWithSwitcher from '../../layouts/PageWithSwitcher';

const NowPlaying = lazy(() => import('./HomePageBlocks/NowPlaying'));
const TopRated = lazy(() => import('./HomePageBlocks/TopRated'));
const UpcomingMovies = lazy(() => import('./HomePageBlocks/UpcomingMovies'));

export default function Home({}) {
  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);

  return (
    <PageWithSwitcher>
      <Trending moviesOrShows={moviesOrShows} />
      <Popular moviesOrShows={moviesOrShows} />
      
      <ShowOnScroll Loader={HomePageBlockLoader} visibilityCoefficient={0.25} >
        <Suspense fallback={<HomePageBlockLoader />}>
          <NowPlaying moviesOrShows={moviesOrShows} />
        </Suspense>
      </ShowOnScroll>
      {
        moviesOrShows === 'movies'
          ?  (
            <ShowOnScroll Loader={HomePageBlockLoader} visibilityCoefficient={0.25} >
              <Suspense fallback={<HomePageBlockLoader />}>
                <UpcomingMovies />
              </Suspense>
            </ShowOnScroll>
          )
          : null
      }
      <ShowOnScroll Loader={HomePageBlockLoader} visibilityCoefficient={0.25} >
        <Suspense fallback={<HomePageBlockLoader />}>
          <TopRated moviesOrShows={moviesOrShows} />
        </Suspense>
      </ShowOnScroll>
    </PageWithSwitcher>
  );
}