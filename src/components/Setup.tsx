import { CATEGORIES } from '../data/questions';
import { TEAM_LABEL, type Game } from '../game';
import { Logo } from './Shell';

const PRESETS = [30, 45, 60, 90];

export function Setup({ game, onReset }: { game: Game; onReset: () => void }) {
  const { names, selected, started, duration } = game.state;
  const setDuration = (v: number) => game.patch({ duration: Math.min(180, Math.max(15, v)) });

  const toggle = (id: string) => {
    if (started) return;
    if (selected.includes(id)) game.patch({ selected: selected.filter((x) => x !== id) });
    else if (selected.length < 6) game.patch({ selected: [...selected, id] });
  };

  const team = (i: 0 | 1) => (
    <label className={`team-card team-${i}`}>
      <span>{TEAM_LABEL[i]}</span>
      <input
        className="field"
        maxLength={20}
        placeholder={`اكتب اسم ${TEAM_LABEL[i]}`}
        value={names[i]}
        onChange={(e) => {
          const next: [string, string] = [...names];
          next[i] = e.target.value;
          game.patch({ names: next });
        }}
      />
    </label>
  );

  return (
    <>
      <header className="flex shrink-0 justify-center">
        <Logo />
      </header>

      <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-stretch gap-[1.5rem]">
        {team(0)}
        <section className="panel flex flex-col items-center justify-center gap-[.6rem] px-[1.6rem] py-[.8rem]" aria-label="وقت السؤال">
          <h2 className="text-[1.4rem] font-black">⏱ وقت السؤال</h2>
          <div className="flex items-center gap-[1rem]">
            <button className="step" onClick={() => setDuration(duration - 15)} disabled={duration <= 15} aria-label="تقليل الوقت">−</button>
            <div className="w-[9rem] text-center text-[2.4rem] font-black tabular-nums text-gold">
              {duration} <small className="text-[1.1rem]">ثانية</small>
            </div>
            <button className="step" onClick={() => setDuration(duration + 15)} disabled={duration >= 180} aria-label="زيادة الوقت">+</button>
          </div>
          <div className="flex gap-[.5rem]">
            {PRESETS.map((v) => (
              <button key={v} className={`preset ${duration === v ? 'preset-on' : ''}`} aria-pressed={duration === v} onClick={() => setDuration(v)}>
                {v}
              </button>
            ))}
          </div>
        </section>
        {team(1)}
      </div>

      <h2 className="shrink-0 text-center text-[1.6rem] font-black">
        {started ? 'الفئات مقفلة أثناء اللعبة' : <>اختر فئات المسابقة <span className="text-gold">({selected.length} من 6)</span></>}
      </h2>
      <div className="picks flex min-h-0 flex-1 items-center justify-center gap-[.8rem]">
        {CATEGORIES.map((c) => {
          const on = selected.includes(c.id);
          return (
            <button key={c.id} className={`pick ${on ? 'pick-on' : ''}`} aria-pressed={on} onClick={() => toggle(c.id)}>
              <img src={c.image} alt="" />
              <span>
                {c.name}
                <b>{on ? '✓' : ''}</b>
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex shrink-0 items-center justify-center gap-[1.5rem]">
        <button className="gold-btn px-[5rem] text-[1.8rem]" disabled={selected.length !== 6} onClick={game.start}>
          {started ? 'العودة إلى اللعبة' : 'ابدأ اللعبة'}
        </button>
        {started && <button className="ghost-btn" onClick={onReset}>إعادة ضبط</button>}
      </div>
    </>
  );
}
