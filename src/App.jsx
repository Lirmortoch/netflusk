import { lazy, Suspense, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route, useNavigate } from 'react-router-dom';

import './assets/reset.css';
import './App.css';

import Header from './components/Header/Header';
import Loader1 from './components/ui/Loaders/Loader1';

import { useAppTheme } from './hooks/useAppTheme';
import useInitSession from './hooks/useInitSession';

import Home from './pages/Home/Home';
import Discover from './pages/Discover/Discover';

const NotificationWrap = lazy(() => import('./components/ui/Notification/NotificationWrap'));

const ConfirmAccount = lazy(() => import('./components/AuthComponents/ConfirmAccount'));
const AuthCallback = lazy(() => import('./components/AuthComponents/AuthCallback'));

function App() {
  useAppTheme();
  useInitSession();

  const moviesOrShows = useSelector(({ appSettings }) => appSettings.moviesOrShows);
  useEffect(() => {
    document.body.classList.remove('movies', 'shows');
    document.body.classList.add(moviesOrShows);
  }, [moviesOrShows]);

  return (
    <>
      <div className="wrap">
        <Suspense fallback={<Loader1 />}>
          <NotificationWrap />
        </Suspense>
        
        <Header />

        <Routes>
          <Route path='/' element={<Home />} />

          <Route path='/discover' element={
            <Suspense fallback={<Loader1 />}>
              <Discover />
            </Suspense>
          } />

      
          <Route path='/confirm-account/:request_token' element={
            <Suspense fallback={<Loader1 />}>
              <ConfirmAccount />
            </Suspense>
          } />
          <Route path='/auth/callback' element={
            <Suspense fallback={<Loader1 />}>
              <AuthCallback />
            </Suspense>
          } />
        </Routes>
      </div>
    </>
  )
}

export default App