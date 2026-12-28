import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { playgroundStrings } from '../../i18n/playground';
import type { Lang } from '../../i18n/utils';
import { drawings, recognize, type Stroke } from '../../lib/digits';
import { Counterexample, Drawing } from './Drawing';
import { Payment } from './Payment';
import { Inbox } from './Inbox';

const steps = ['draw', 'pay', 'train'] as const;
type Step = (typeof steps)[number];

export function PlaygroundApp({ lang }: { lang: Lang }) {
  const t = playgroundStrings[lang];
  const [step, setStep] = useState<Step>('draw');
  const [lines, setLines] = useState<Stroke[]>(drawings.three);
  const [revision, setRevision] = useState(0);
  const result = useMemo(() => recognize(lines), [lines]);
  const nav = useRef<HTMLDivElement>(null);
  const focusTitle = useRef(false);

  useEffect(() => {
    function sync() {
      const id = window.location.hash.slice(1);
      if (steps.some((s) => s === id)) setStep(id as Step);
      else if (!id) setStep('draw');
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    const link = document.querySelector<HTMLAnchorElement>('.lab-nav [hreflang]');
    if (link) link.hash = step;
    if (focusTitle.current) {
      focusTitle.current = false;
      document.getElementById(`title-${step}`)?.focus({ preventScroll: true });
    }
  }, [step]);

  function go(id: Step, focus = false) {
    if (step !== id) window.history.pushState(null, '', `#${id}`);
    focusTitle.current = focus;
    setStep(id);
    nav.current?.scrollIntoView({ block: 'start' });
  }

  function change(next: Stroke[]) {
    setLines(next);
    setRevision((v) => v + 1);
  }

  return (
    <div className="lab">
      <div className="lab-steps" ref={nav} role="group" aria-label={t.group}>
        {steps.map((id, i) => (
          <button key={id} onClick={() => go(id)} aria-pressed={step === id} aria-controls={`experiment-${id}`}>
            <span aria-hidden="true">0{i + 1}</span>
            <span className="lab-full">{t.nav[i]}</span>
            <span className="lab-short">{t.shortNav[i]}</span>
          </button>
        ))}
      </div>
      {steps.map((id, index) => {
        const s = t[id];
        return (
          <section
            key={id}
            className="lab-scene"
            id={`experiment-${id}`}
            hidden={step !== id}
            aria-labelledby={`title-${id}`}
          >
            <div className="lab-lead">
              <p className="tag">{s.tag}</p>
              <h2 id={`title-${id}`} tabIndex={-1}>
                {s.heading}
              </h2>
              <p>{s.intro}</p>
              <p className="lab-tip" id={`${id}-tip`}>
                {s.tip}
              </p>
            </div>
            {id === 'draw' && <Drawing t={t.draw} result={result} lines={lines} change={change} />}
            {id === 'pay' && <Payment key={revision} t={t.pay} lines={lines} digit={result?.digit ?? null} />}
            {id === 'train' && <Inbox t={t.train} />}
            <div className="lab-controls">
              <div className="lab-actions">
                <button className="pill dark" onClick={() => go(steps[(index + 1) % steps.length], true)}>
                  {id === 'draw' ? t.draw.next : id === 'pay' ? t.pay.next : t.again}
                  {id === 'train' ? <RotateCcw /> : <ArrowRight />}
                </button>
                {id === 'pay' && (
                  <button className="lab-text" onClick={() => go('draw', true)}>
                    <ArrowLeft />
                    {t.pay.edit}
                  </button>
                )}
              </div>
              {id === 'draw' && <Counterexample t={t.draw} />}
              <details>
                <summary>{t.more}</summary>
                <p>{s.how}</p>
                <p>{s.caution}</p>
                {id === 'draw' && (
                  <p>
                    {t.draw.source}{' '}
                    <a href="https://doi.org/10.24432/C50P49" lang="en">
                      Optical Recognition of Handwritten Digits
                    </a>
                    , E. Alpaydin &amp; C. Kaynak (1998), UCI ·{' '}
                    <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
                  </p>
                )}
              </details>
            </div>
          </section>
        );
      })}
      <div className="lab-end">
        <p>{t.local}</p>
        <a className="link tint" href={`${lang === 'es' ? '/es' : '/'}#agentes`}>
          {t.profile} <ArrowRight />
        </a>
      </div>
    </div>
  );
}
