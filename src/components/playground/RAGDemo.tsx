import { useRef, useState } from 'react';
import { RAG_EXAMPLES, RAG_NOTES } from '../../data/playground';
import { Bar, DemoShell, Examples, percent, Result, type DemoProps } from './DemoShell';
import { useDemo } from './useDemo';
import { useMobileDetect } from './useMobileDetect';

interface Note {
  text: string;
  similarity: number;
}

/** The vectors are normalized, so the dot product is the cosine similarity. */
const similarity = (a: number[], b: number[]) => a.reduce((sum, value, i) => sum + value * b[i], 0);

export function RAGDemo({ demo, t }: DemoProps) {
  const s = t.rag;
  const [question, setQuestion] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [vector, setVector] = useState<number[]>([]);
  const index = useRef<number[][] | null>(null);
  const state = useDemo(demo, useMobileDetect());

  const search = (value: string) => {
    setNotes([]);
    return state.run(async (model) => {
      const embed = async (texts: string[]): Promise<number[][]> =>
        (await model(texts, { pooling: 'mean', normalize: true })).tolist();
      index.current ??= await embed(RAG_NOTES);
      const [query] = await embed([value]);
      setVector(query.slice(0, 20));
      setNotes(
        RAG_NOTES.map((text, i) => ({ text, similarity: similarity(query, index.current![i]) }))
          .sort((a, b) => b.similarity - a.similarity)
          .slice(0, 3),
      );
    });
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
        items={RAG_EXAMPLES}
        disabled={state.busy}
        onPick={(i) => {
          setQuestion(RAG_EXAMPLES[i]);
          search(RAG_EXAMPLES[i]);
        }}
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          search(question.trim());
        }}
      >
        <label htmlFor="rag-question">{s.label}</label>
        <input id="rag-question" type="text" maxLength={200} value={question} placeholder={s.placeholder} onChange={(e) => setQuestion(e.target.value)} />
        <button type="submit" className="pill" disabled={state.busy || !question.trim()}>{s.run}</button>
      </form>
      {notes.length > 0 && (
        <Result label={s.result}>
          <ol>
            {notes.map((note) => (
              <li key={note.text}>
                <p lang="en">{note.text}</p>
                <p className="lab-row"><span>{s.similarity}</span><span>{percent(note.similarity)}</span></p>
                <Bar value={note.similarity} />
              </li>
            ))}
          </ol>
          <p className="lab-vector-label">{s.vector}</p>
          <div className="lab-vector" aria-hidden="true">
            {vector.map((value, i) => (
              <span key={i} className={value < 0 ? 'negative' : undefined} style={{ opacity: Math.min(0.15 + Math.abs(value) * 6, 1) }} />
            ))}
          </div>
        </Result>
      )}
    </DemoShell>
  );
}
