import { useState } from 'react';
import { SUMMARY_EXAMPLE, SUMMARY_FALLBACK } from '../../data/playground';
import { DemoShell, Examples, Result, type DemoProps } from './DemoShell';
import { useDemo } from './useDemo';
import { useMobileDetect } from './useMobileDetect';

const MIN_WORDS = 15;

export function SummaryDemo({ demo, t }: DemoProps) {
  const s = t.summary;
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const state = useDemo(demo, useMobileDetect());
  const words = text.trim().split(/\s+/).filter(Boolean).length;

  const summarize = (value: string) => {
    setSummary('');
    return state.run(async (model) => {
      const [output] = await model(value, { max_new_tokens: 80, min_length: 10 });
      setSummary(output.summary_text.trim());
    });
  };

  return (
    <DemoShell
      demo={demo}
      t={t}
      state={state}
      how={s.how}
      running={s.running}
      fallback={
        state.phase === 'fallback'
          ? {
              reason: t.shell.fallback,
              result: (
                <Result label={s.result}>
                  <p>{SUMMARY_EXAMPLE}</p>
                  <p className="lab-answer small">{SUMMARY_FALLBACK}</p>
                </Result>
              ),
            }
          : null
      }
    >
      <Examples
        label={t.shell.example}
        items={[s.sample]}
        disabled={state.busy}
        onPick={() => {
          setText(SUMMARY_EXAMPLE);
          summarize(SUMMARY_EXAMPLE);
        }}
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          summarize(text.trim());
        }}
      >
        <label htmlFor="summary-text">{s.label}</label>
        <textarea id="summary-text" aria-describedby="summary-words" rows={6} maxLength={2000} value={text} placeholder={s.placeholder} onChange={(e) => setText(e.target.value)} />
        <small id="summary-words">{s.words(words)}{words > 0 && words < MIN_WORDS && s.needMore}</small>
        <button type="submit" className="pill" disabled={state.busy || words < MIN_WORDS}>{s.run}</button>
      </form>
      {summary && (
        <Result label={s.result}>
          <p className="lab-answer small">{summary}</p>
        </Result>
      )}
    </DemoShell>
  );
}
