import { useEffect, useState } from 'react';
import { CATEGORIES } from '../data/questions';
import { nameOf, type Game, type Team } from '../game';

const CALL_DURATION = 30;

function beep() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    osc.connect(ctx.destination);
    osc.frequency.value = 660;
    osc.start();
    osc.stop(ctx.currentTime + 0.7);
    osc.onended = () => ctx.close();
  } catch {
    /* الصوت غير متاح */
  }
}

function useCountdown(initial: number, autoStart: boolean, onEnd?: () => void) {
  const [left, setLeft] = useState(initial);
  const [running, setRunning] = useState(autoStart);
  useEffect(() => {
    if (!running || left <= 0) return;
    const t = setTimeout(() => {
      setLeft(left - 1);
      if (left === 1) onEnd?.();
    }, 1000);
    return () => clearTimeout(t);
  }, [running, left, onEnd]);
  return {
    left,
    running: running && left > 0,
    toggle: () => setRunning((r) => !r),
    restart: (start = true) => {
      setLeft(initial);
      setRunning(start);
    },
  };
}

export function QuestionView({ game }: { game: Game }) {
  const s = game.state;
  const active = s.active!;
  const category = CATEGORIES.find((c) => c.id === active.categoryId)!;
  const list = category.questions[active.points];
  const question = list[active.index];

  const [revealed, setRevealed] = useState(false);
  const [calling, setCalling] = useState<Team | null>(null);
  const timer = useCountdown(s.duration, true, beep);
  const call = useCountdown(CALL_DURATION, false, beep);

  // الأسئلة الاحتياطية تبدأ من الفهرس 2
  const spare = active.index < 2 && list[2] ? (active.side === 0 ? 2 : list[3] ? 3 : 2) : null;

  const swap = (t: Team) => {
    if (spare === null) return;
    game.spend(t, 'swap');
    game.patch({ active: { ...active, index: spare } });
    setRevealed(false);
    timer.restart();
  };

  const startCall = (t: Team) => {
    game.spend(t, 'call');
    setCalling(t);
    call.restart();
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-[1rem]">
      <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-[2rem]">
        <div className="chip justify-self-start">{category.name} - {active.points} نقطة</div>
        <div className="flex items-center gap-[1rem]">
          <button className="ghost-btn" onClick={timer.toggle} disabled={timer.left === 0}>{timer.running ? 'إيقاف' : 'تشغيل'}</button>
          <div className={`clock ${timer.left <= 10 ? 'clock-low' : ''}`} style={{ '--p': timer.left / s.duration } as React.CSSProperties}>
            <span data-testid="timer">{timer.left}</span>
          </div>
          <button className="ghost-btn" onClick={() => timer.restart()}>إعادة</button>
        </div>
      </div>

      <div className={`panel flex min-h-0 flex-1 flex-col items-center justify-center gap-[1.2rem] p-[1.6rem] text-center`}>
        {/* عند كشف الإجابة تحل مكان السؤال وصورته */}
        {revealed ? (
          <div className="shrink-0">
            <div className="text-[2.2rem] font-bold text-gold">الإجابة الصحيحة :</div>
            <div className="text-[4.5rem] font-black leading-normal">{question.a}</div>
          </div>
        ) : (
          <>
            {question.image && <img src={question.image} alt="صورة السؤال" className="min-h-0 flex-1 basis-0 object-contain" />}
            <h1 className={`shrink-0 font-black leading-normal ${question.image ? 'text-[2.8rem]' : 'text-[3.8rem]'}`}>{question.q}</h1>
          </>
        )}
        {calling !== null && !revealed && (
          <div className="shrink-0 text-[1.5rem] font-bold text-violet-700">📞 اتصال {nameOf(s, calling)}: {call.left} ثانية</div>
        )}
        {!revealed && (
          <button className="gold-btn shrink-0 px-[4rem] text-[2rem]" onClick={() => setRevealed(true)}>إظهار الإجابة</button>
        )}
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-[2rem]">
        {([0, 1] as Team[]).map((t) => (
          <div key={t} className="flex items-center justify-center gap-[.7rem] text-[1.1rem]">
            <b className="max-w-[14rem] truncate">{nameOf(s, t)}:</b>
            <button className={`mini ${s.doubled[t] ? 'tool-armed' : ''}`} disabled={!s.lifelines[t].double || revealed} onClick={() => game.toggleDouble(t)}>×2 دبل</button>
            <button className="mini" disabled={!s.lifelines[t].call || revealed} onClick={() => startCall(t)}>📞 اتصال</button>
            <button className="mini" disabled={!s.lifelines[t].swap || spare === null || revealed} onClick={() => swap(t)}>⇄ استبدال</button>
          </div>
        ))}
      </div>

      {/* أزرار الاحتساب تظهر بعد كشف الإجابة */}
      <div className={`grid shrink-0 grid-cols-3 gap-[2rem] ${revealed ? '' : 'invisible'}`}>
        <button className="award team-0" onClick={() => game.finish(0)}>✓ {nameOf(s, 0)} (+{active.points * (s.doubled[0] ? 2 : 1)})</button>
        <button className="award" onClick={() => game.finish(null)}>لا أحد (0)</button>
        <button className="award team-1" onClick={() => game.finish(1)}>✓ {nameOf(s, 1)} (+{active.points * (s.doubled[1] ? 2 : 1)})</button>
      </div>
    </div>
  );
}
