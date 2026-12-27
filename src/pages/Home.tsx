import { Hero } from '../components/Hero';
import { ExploreGrid } from '../components/ExploreGrid';
import { NextPage } from '../components/NextPage';
import { useScrollOnPageEnter } from '../lib/router';

/** Home: the hero, then an index of every page of the site. */
export function Home() {
  useScrollOnPageEnter();
  return (
    <>
      <Hero />
      <ExploreGrid />
      <NextPage page="home" />
    </>
  );
}
