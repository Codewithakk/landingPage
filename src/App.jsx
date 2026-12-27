import { useState } from 'react';
import Loader from './sections/Loader';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Intro from './sections/Intro';
import Categories from './sections/Categories';
import Companies from './sections/Companies';
import Why from './sections/Why';
import Presence from './sections/Presence';
import Closing from './sections/Closing';
import Footer from './sections/Footer';

export default function App() {
  // Shared between the category cards and the company filter: picking a category highlights its companies.
  const [filter, setFilter] = useState(null);
  return (
    <>
      <Loader />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Intro />
        <Categories onPick={setFilter} />
        <Companies filter={filter} setFilter={setFilter} />
        <Why />
        <Presence />
        <Closing />
      </main>
      <Footer onPick={setFilter} />
    </>
  );
}
