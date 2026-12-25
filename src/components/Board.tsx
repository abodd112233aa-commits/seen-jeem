import { CATEGORIES, POINTS, type Category } from '../data/questions';
import { cellKey, type Game } from '../game';

function Column({ game, category, side }: { game: Game; category: Category; side: 0 | 1 }) {
  return (
    <div className="grid min-h-0 grid-rows-3 gap-[.6rem]">
      {POINTS.map((p) => {
        const done = game.state.used.includes(cellKey(category.id, p, side));
        return (
          <button
            key={p}
            className={`cell team-${side}`}
            disabled={done || !category.questions[p][side]}
            aria-label={`${category.name} ${p}${done ? ' (تم)' : ''}`}
            onClick={() => game.open(category.id, p, side)}
          >
            <span>{p}</span>
            {done && <i>✓</i>}
          </button>
        );
      })}
    </div>
  );
}

export function Board({ game }: { game: Game }) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-[1.2rem]">
      {game.state.selected.map((id) => {
        const c = CATEGORIES.find((x) => x.id === id)!;
        return (
          <section key={id} className="panel cat min-h-0 p-[.5rem]">
            <div className="cat-grid">
            <Column game={game} category={c} side={0} />
            <figure className="art">
              {!c.hasTitle && <figcaption>{c.name}</figcaption>}
              <div className="relative min-h-0 flex-1">
                <img src={c.image} alt={c.name} className="absolute inset-0 h-full w-full object-cover" />
              </div>
            </figure>
            <Column game={game} category={c} side={1} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
