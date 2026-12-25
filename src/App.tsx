import { useState } from 'react';
import { Board } from './components/Board';
import { BottomBar } from './components/BottomBar';
import { Home } from './components/Home';
import { QuestionView } from './components/QuestionView';
import { Result } from './components/Result';
import { Setup } from './components/Setup';
import { Screen, TopBar } from './components/Shell';
import { useGame } from './game';

export default function App() {
  const game = useGame();
  const [confirming, setConfirming] = useState<'reset' | 'new' | null>(null);
  const { screen, active } = game.state;
  const askReset = () => setConfirming('reset');

  // زر الرجوع: خطوة واحدة للخلف حسب الشاشة الحالية
  const back =
    screen === 'home' ? undefined
    : screen === 'setup' ? () => game.patch({ screen: 'home' })
    : active ? game.cancel
    : screen === 'result' ? () => game.patch({ screen: 'board' })
    : () => game.patch({ screen: 'setup' });

  return (
    <Screen onBack={back}>
      {screen === 'home' ? (
        <Home game={game} onNewGame={() => setConfirming('new')} />
      ) : screen === 'setup' ? (
        <Setup game={game} onReset={askReset} />
      ) : (
        <>
          <TopBar game={game} />
          {active ? (
            <QuestionView key={`${active.categoryId}-${active.points}-${active.side}`} game={game} />
          ) : screen === 'result' ? (
            <Result game={game} onReset={askReset} />
          ) : (
            <>
              <Board game={game} />
              <BottomBar game={game} onReset={askReset} />
            </>
          )}
        </>
      )}
      {confirming && (
        <div className="fixed inset-0 z-20 grid place-items-center bg-black/70" role="dialog" aria-modal="true">
          <div className="panel bg-navy p-[2.5rem] text-center">
            <p className="mb-[1.5rem] text-[2rem] font-black">{confirming === 'new' ? 'بدء لعبة جديدة ومسح النقاط الحالية؟' : 'مسح اللعبة الحالية والنقاط؟'}</p>
            <div className="flex justify-center gap-[1.5rem]">
              <button className="gold-btn px-[3rem] text-[1.5rem]" onClick={() => { if (confirming === 'new') game.newGame(); else game.reset(); setConfirming(null); }}>نعم، امسح</button>
              <button className="ghost-btn" onClick={() => setConfirming(null)}>تراجع</button>
            </div>
          </div>
        </div>
      )}
    </Screen>
  );
}
