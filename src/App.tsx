import { Intro } from './components/Intro.tsx';

export function App() {
  return (
    <main>
      <div className="mx-auto grid max-w-page gap-11 px-gutter py-section split:grid-cols-2 split:items-center split:gap-columns">
        <Intro />
      </div>
    </main>
  );
}
