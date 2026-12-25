import type { ReactNode } from 'react';
import { nameOf, TEAM_LABEL, type Game, type Team } from '../game';

export function Logo() {
  // فقاعتا كلام: سين (السؤال) وجيم (الجواب)
  return (
    <div className="logo" role="img" aria-label="سين جيم">
      <span className="bubble bubble-sin">
        سين<i>؟</i>
      </span>
      <span className="bubble bubble-jeem">
        جيم<i>✓</i>
      </span>
    </div>
  );
}

function TeamBadge({ game, team }: { game: Game; team: Team }) {
  const s = game.state;
  const on = s.turn === team;
  return (
    <div className={`badge team-${team} ${on ? 'badge-on' : ''}`}>
      <div className="min-w-0 text-center">
        <div className="truncate text-[1.5rem] font-bold leading-tight">
          {on ? '▶ دور ' : ''}
          {s.names[team].trim() ? nameOf(s, team) : TEAM_LABEL[team]}
        </div>
        <div className="text-[2.6rem] font-black leading-none text-gold tabular-nums" data-testid={`score-${team}`}>
          {s.scores[team]}
        </div>
      </div>
    </div>
  );
}

export function TopBar({ game }: { game: Game }) {
  return (
    <header className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-[2rem]">
      <TeamBadge game={game} team={0} />
      <Logo />
      <TeamBadge game={game} team={1} />
    </header>
  );
}

export function Screen({ children, onBack }: { children: ReactNode; onBack?: () => void }) {
  return (
    <main className="screen">
      <div className="frame" aria-hidden />
      {onBack && (
        <button className="back" onClick={onBack}>→ رجوع</button>
      )}
      <div className="relative flex h-full w-full min-h-0 flex-col gap-[1.2rem] px-[2.6rem] py-[1.8rem]">{children}</div>
    </main>
  );
}
