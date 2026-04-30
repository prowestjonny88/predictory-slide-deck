import { slides } from "./slides";

function DeckIndex() {
  return (
    <main className="deck-index">
      <h1>Predictory Slide Deck</h1>
      <p>Use /slide/1 to /slide/15 for export routes, or /deck for stacked preview.</p>
      <ul>
        {slides.map((slide) => (
          <li key={slide.key}>
            <a href={`/slide/${slide.id}`}>
              {slide.id}. {slide.title}
            </a>
          </li>
        ))}
      </ul>
      <a href="/deck">Open stacked deck preview</a>
    </main>
  );
}

function SingleSlide({ id }: { id: number }) {
  const entry = slides.find((slide) => slide.id === id);
  if (!entry) {
    return (
      <main className="deck-index">
        <h1>Slide not found</h1>
        <a href="/">Back to index</a>
      </main>
    );
  }

  const SlideComponent = entry.Component;
  return (
    <main className="single-slide-root">
      <SlideComponent />
    </main>
  );
}

function StackedDeck() {
  return (
    <main className="deck-preview">
      {slides.map((entry) => {
        const SlideComponent = entry.Component;
        return (
          <section key={entry.key} className="deck-preview-item">
            <header>
              <span>
                {entry.id}. {entry.title}
              </span>
              <a href={`/slide/${entry.id}`}>Open</a>
            </header>
            <div className="deck-preview-canvas">
              <SlideComponent />
            </div>
          </section>
        );
      })}
    </main>
  );
}

export function DeckApp() {
  const path = window.location.pathname;
  const match = path.match(/^\/slide\/(\d+)$/);

  if (match) {
    return <SingleSlide id={Number(match[1])} />;
  }

  if (path === "/deck") {
    return <StackedDeck />;
  }

  return <DeckIndex />;
}
