import { nameOf, type Game } from '../game';

export function Result({ game, onReset }: { game: Game; onReset: () => void }) {
  const s = game.state;
  const [a, b] = s.scores;
  return (
    <div className="panel flex min-h-0 flex-1 flex-col items-center justify-center gap-[1.5rem] text-center">
      <div className="text-[8rem] leading-none">🏆</div>
      <h1 className="text-[4.5rem] font-black text-gold">{a === b ? 'تعادل!' : `الفائز: ${nameOf(s, a > b ? 0 : 1)}`}</h1>
      <p className="text-[2.2rem] font-bold">{nameOf(s, 0)}: {a} &nbsp;|&nbsp; {nameOf(s, 1)}: {b}</p>
      <div className="flex gap-[1.5rem]">
        <button className="gold-btn px-[4rem] text-[1.8rem]" onClick={onReset}>لعبة جديدة</button>
        <button className="ghost-btn" onClick={() => game.patch({ screen: 'board' })}>العودة للوحة وتعديل النقاط</button>
      </div>
    </div>
  );
}
