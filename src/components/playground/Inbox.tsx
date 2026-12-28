import { useState } from 'react';
import { RotateCcw, Undo2 } from 'lucide-react';
import type { Copy } from '../../i18n/playground';
import { sortMessage, teach, words, type Message, type Topic } from '../../lib/inbox';

const teams: Topic[] = ['payment', 'delivery'];

export function Inbox({ t }: { t: Copy['train'] }) {
  const [text, setText] = useState(t.samples[0]);
  const [history, setHistory] = useState<Message[][]>(() => [
    teams.flatMap((topic) => t[`${topic}Seeds`].map((value) => ({ text: value, topic }))),
  ]);
  const [previous, setPrevious] = useState('');
  const examples = history[history.length - 1];
  const { topic, clues } = sortMessage(examples, text);
  const name = topic ? t[topic] : t.none;

  function update(value: string) {
    setText(value);
    setPrevious('');
  }

  function learn(team: Topic) {
    const next = teach(examples, { text: text.trim(), topic: team });
    if (next === examples) return;
    setHistory([...history, next]);
    setPrevious(name);
  }

  return (
    <div className="lab-board night lab-training">
      <label htmlFor="inbox-text">{t.label}</label>
      <textarea
        id="inbox-text"
        maxLength={180}
        rows={2}
        value={text}
        placeholder={t.own}
        onChange={(e) => update(e.target.value)}
      />
      <div className="lab-actions">
        {t.samples.map((sample, i) => (
          <button className="lab-text" key={sample} aria-pressed={text === sample} onClick={() => update(sample)}>
            {t.example} {i + 1}
          </button>
        ))}
      </div>
      <div className="lab-answer" role="status" aria-atomic="true">
        <p className="tag">{t.topic}</p>
        <strong>{name}</strong>
        {clues.length > 0 && (
          <p>
            {t.words} · {clues.join(', ')}
          </p>
        )}
        {!topic && <p>{!text.trim() ? t.empty : clues.length ? t.unclear : t.unknown}</p>}
        {previous && (
          <p className="lab-feedback">
            {t.taught} {t.prior} · {previous} → {t.after} · {name}
          </p>
        )}
      </div>
      {previous && text === t.samples[0] && (
        <button className="lab-text lab-followup" onClick={() => update(t.followUp)}>
          {t.tryNext} →
        </button>
      )}
      <fieldset>
        <legend>{t.teach}</legend>
        <div className="lab-actions">
          {teams.map((team) => (
            <button className="outline" key={team} disabled={!words(text).length} onClick={() => learn(team)}>
              {t[team]}
            </button>
          ))}
          {history.length > 1 && (
            <button
              className="lab-text"
              onClick={() => {
                setHistory(history.slice(0, -1));
                setPrevious('');
              }}
            >
              <Undo2 />
              {t.undo}
            </button>
          )}
        </div>
      </fieldset>
      <details>
        <summary>
          {t.seed} · {examples.length}
        </summary>
        <div className="lab-seeds">
          {teams.map((team) => (
            <div key={team}>
              <b>{t[team]}</b>
              <ul>
                {examples
                  .filter(({ topic }) => topic === team)
                  .map((m) => (
                    <li key={m.text}>{m.text}</li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <button
          className="lab-text"
          onClick={() => {
            setHistory([history[0]]);
            update(t.samples[0]);
          }}
        >
          <RotateCcw />
          {t.reset}
        </button>
      </details>
    </div>
  );
}
