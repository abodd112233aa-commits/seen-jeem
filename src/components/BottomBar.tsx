import { nameOf, type Game, type Team } from '../game';

function TeamTools({ game, team }: { game: Game; team: Team }) {
  const s = game.state;
  const l = s.lifelines[team];
  return (
    <div className={`team-${team} flex min-w-0 items-center justify-between gap-[1rem] ${team === 1 ? 'flex-row-reverse' : ''}`}>
      <div className="min-w-0 text-center">
        <div className="max-w-[16rem] truncate text-[1.1rem] font-bold">{nameOf(s, team)}</div>
        <div className="flex items-center justify-center gap-[.7rem]">
          <button className="round-btn" onClick={() => game.adjust(team, -100)} aria-label={`خصم ${nameOf(s, team)}`}>−</button>
          <span className="w-[5rem] text-[1.6rem] font-black tabular-nums">{s.scores[team]}</span>
          <button className="round-btn" onClick={() => game.adjust(team, 100)} aria-label={`إضافة ${nameOf(s, team)}`}>+</button>
        </div>
      </div>
      <div className="flex gap-[.6rem]">
        <button className={`tool ${s.doubled[team] ? 'tool-armed' : ''}`} disabled={!l.double} onClick={() => game.toggleDouble(team)}>
          <span>×2</span>دبل نقاط
        </button>
        <button className="tool" disabled={!l.call} onClick={() => game.spend(team, 'call')}>
          <span>📞</span>اتصال
        </button>
        {/* الاستبدال يتم من شاشة السؤال */}
        <div className={`tool ${l.swap ? '' : 'tool-off'}`} title="يُستخدم من شاشة السؤال">
          <span>⇄</span>استبدال
        </div>
      </div>
    </div>
  );
}

export function BottomBar({ game, onReset }: { game: Game; onReset: () => void }) {
  const s = game.state;
  const round = Math.min(Math.floor(s.used.length / 2) + 1, s.selected.length * 3);
  return (
    <footer className="panel grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-[2rem] px-[1.4rem] py-[.6rem]">
      <TeamTools game={game} team={0} />
      <div className="text-center">
        <div className="text-[1.7rem] font-black leading-tight text-gold">سين جيم</div>
        <div className="text-[1rem]">الجولة {round}</div>
        <div className="flex gap-[.6rem] text-[.9rem]">
          <button className="link" onClick={() => game.patch({ screen: 'home' })}>الرئيسية</button>
          <button className="link" onClick={() => game.patch({ screen: 'setup' })}>تعديل الفرق</button>
          <button className="link" onClick={onReset}>إعادة ضبط</button>
          <button className="link" onClick={() => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())?.catch(() => {})}>ملء الشاشة</button>
        </div>
      </div>
      <TeamTools game={game} team={1} />
    </footer>
  );
}
