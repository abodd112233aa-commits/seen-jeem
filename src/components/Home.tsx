import { useState } from 'react';
import type { Game } from '../game';
import { Logo } from './Shell';

const RULES = [
  ['الفرق', 'فريقان، اكتبوا اسميهما واختاروا 6 فئات.'],
  ['الأسئلة', 'كل فئة فيها 6 أسئلة بقيمة 200 و400 و600 نقطة. اختاروا الخانة اللي تبونها.'],
  ['المؤقت', 'لكل سؤال وقت تحددونه قبل البداية (الافتراضي 60 ثانية). بعدها اضغطوا "إظهار الإجابة" واحسبوا النقاط للفريق الصحيح.'],
  ['الدور', 'يتبدل الدور بين الفريقين بعد كل سؤال.'],
  ['×2 دبل نقاط', 'فعّلوه قبل كشف الإجابة. يُستهلك حتى لو ما أجبتم.'],
  ['اتصال', 'تتصلون بشخص يساعدكم لمدة 30 ثانية.'],
  ['استبدال', 'يبدل السؤال المفتوح بسؤال ثاني بنفس القيمة.'],
  ['الفوز', 'كل وسيلة مساعدة مرة وحدة لكل فريق، والفائز صاحب أعلى نقاط.'],
];

export function Home({ game, onNewGame }: { game: Game; onNewGame: () => void }) {
  const [help, setHelp] = useState(false);
  const { started } = game.state;

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-[3rem] text-center">
      <div className="home-logo">
        <Logo />
      </div>
      <p className="text-[2rem] font-bold">تحدي الأسئلة بين فريقين</p>
      <div className="flex flex-col items-stretch gap-[1.2rem]">
        {started && (
          <button className="gold-btn w-[24rem] py-[.8rem] text-[2.4rem]" onClick={() => game.patch({ screen: 'board' })}>
            متابعة اللعبة
          </button>
        )}
        {/* دائمًا تمر على شاشة الإعداد */}
        <button
          className={started ? 'ghost-btn py-[.7rem] text-[1.8rem]' : 'gold-btn w-[24rem] py-[.8rem] text-[2.4rem]'}
          onClick={() => (started ? onNewGame() : game.patch({ screen: 'setup' }))}
        >
          ابدأ اللعبة
        </button>
        <button className="ghost-btn py-[.7rem] text-[1.8rem]" onClick={() => setHelp(true)}>شرح اللعبة</button>
      </div>

      {help && (
        <div className="fixed inset-0 z-10 grid place-items-center bg-black/50" role="dialog" aria-modal="true" aria-label="شرح اللعبة">
          <div className="panel solid w-[70rem] max-w-[92vw] p-[2.2rem]">
            <h2 className="mb-[1.2rem] text-[2.4rem] font-black text-gold">شرح اللعبة</h2>
            <dl className="grid grid-cols-2 gap-x-[2.5rem] gap-y-[1rem] text-start">
              {RULES.map(([title, text]) => (
                <div key={title}>
                  <dt className="text-[1.4rem] font-black text-gold">{title}</dt>
                  <dd className="text-[1.25rem] leading-relaxed">{text}</dd>
                </div>
              ))}
            </dl>
            <button className="gold-btn mt-[1.5rem] px-[4rem] text-[1.6rem]" onClick={() => setHelp(false)} autoFocus>→ رجوع</button>
          </div>
        </div>
      )}
    </div>
  );
}
