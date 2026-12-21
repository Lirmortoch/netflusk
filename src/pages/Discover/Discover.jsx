import PageWithSwitcher from "../../layouts/PageWithSwitcher";

import Filters from "./Filters";


export default function Discover({}) {
  

  return (
    <PageWithSwitcher>
      <section className="page__cards movie-show-cards cards">
        <Filters />
      </section>
    </PageWithSwitcher>
  );
}