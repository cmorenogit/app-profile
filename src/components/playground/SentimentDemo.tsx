import { useState } from 'react';
import { SENTIMENT_EXAMPLES } from '../../data/playground';
import { Bar, DemoShell, Examples, percent, Result, type DemoProps } from './DemoShell';
import { useDemo } from './useDemo';
import { useMobileDetect } from './useMobileDetect';

interface Tone {
  label: string;
  score: number;
}

export function SentimentDemo({ demo, t }: DemoProps) {
  const s = t.sentiment;
  const [text, setText] = useState('');
  const [tone, setTone] = useState<Tone | null>(null);
  const state = useDemo(demo, useMobileDetect());

  const analyze = (value: string) => {
    setTone(null);
    return state.run(async (model) => setTone((await model(value))[0]));
  };

  return (
    <DemoShell
      demo={demo}
      t={t}
      state={state}
      how={s.how}
      running={s.running}
      fallback={state.phase === 'fallback' ? { reason: t.shell.fallback, result: null } : null}
    >
      <Examples
        label={t.shell.example}
        items={SENTIMENT_EXAMPLES}
        disabled={state.busy}
        onPick={(i) => {
          setText(SENTIMENT_EXAMPLES[i]);
          analyze(SENTIMENT_EXAMPLES[i]);
        }}
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          analyze(text.trim());
        }}
      >
        <label htmlFor="sentiment-text">{s.label}</label>
        <textarea id="sentiment-text" rows={3} maxLength={500} value={text} placeholder={s.placeholder} onChange={(e) => setText(e.target.value)} />
        <button type="submit" className="pill" disabled={state.busy || !text.trim()}>{s.run}</button>
      </form>
      {tone && (
        <Result label={s.result}>
          <p className="lab-answer">{s.labels[tone.label] ?? tone.label}</p>
          <p className="lab-row"><span>{s.confidence}</span><span>{percent(tone.score)}</span></p>
          <Bar value={tone.score} />
        </Result>
      )}
    </DemoShell>
  );
}
