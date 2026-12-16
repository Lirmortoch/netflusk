import MovieShowSwitcher from "../components/ui/MovieShowSwitcher/MovieShowSwitcher";

export default function PageWithSwitcher({ children }) {
  return (
    <main className='page main-page'>
        
      <MovieShowSwitcher />

      <div className="page__wrap main-page__wrap">
        { children }
      </div>
    </main>
  );
}