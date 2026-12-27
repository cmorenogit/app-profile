import { useEffect, useRef, useState } from 'react';
import { Bar, DemoShell, percent, Result, type DemoProps } from './DemoShell';
import { useDemo } from './useDemo';
import { useMobileDetect } from './useMobileDetect';

interface Match {
  label: string;
  score: number;
}

const MAX_BYTES = 10 * 1024 * 1024;

export function ImageDemo({ demo, t }: DemoProps) {
  const s = t.image;
  const device = useMobileDetect();
  const state = useDemo(demo, device);
  const [matches, setMatches] = useState<Match[]>([]);
  const [preview, setPreview] = useState('');
  const [problem, setProblem] = useState('');
  const [over, setOver] = useState(false);
  const picker = useRef<HTMLInputElement>(null);
  const camera = useRef<HTMLInputElement>(null);

  useEffect(() => () => URL.revokeObjectURL(preview), [preview]);

  const classify = (file?: File) => {
    if (!file || state.busy) return;
    if (!file.type.startsWith('image/')) return setProblem(s.notImage);
    if (file.size > MAX_BYTES) return setProblem(s.tooBig);
    const url = URL.createObjectURL(file);
    setProblem('');
    setMatches([]);
    setPreview(url);
    state.run(async (model) => setMatches(await model(url, { top_k: 5 })));
  };

  const input = (ref: typeof picker, capture?: 'environment') => (
    <input
      ref={ref}
      type="file"
      accept="image/*"
      capture={capture}
      hidden
      onChange={(e) => {
        classify(e.target.files?.[0]);
        e.target.value = '';
      }}
    />
  );

  return (
    <DemoShell
      demo={demo}
      t={t}
      state={state}
      how={s.how}
      running={s.running}
      fallback={state.phase === 'fallback' ? { reason: t.shell.fallback, result: null } : null}
    >
      <div
        className={`lab-drop${over ? ' over' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          classify(e.dataTransfer.files[0]);
        }}
      >
        {input(picker)}
        {input(camera, 'environment')}
        {preview && <img src={preview} alt={s.preview} />}
        <div className="lab-actions">
          {device.hasCamera && (
            <button type="button" className="pill" disabled={state.busy} onClick={() => camera.current?.click()}>{s.camera}</button>
          )}
          <button type="button" className={device.hasCamera ? 'outline' : 'pill'} disabled={state.busy} onClick={() => picker.current?.click()}>{s.choose}</button>
        </div>
        <small>{s.hint}{!device.hasCamera && `. ${s.drop}`}</small>
      </div>
      {problem && <p className="lab-error" role="alert">{problem}</p>}
      {matches.length > 0 && (
        <Result label={s.result}>
          <ol>
            {matches.map((match) => (
              <li key={match.label}>
                <p className="lab-row"><span lang="en">{match.label.split(',')[0]}</span><span>{percent(match.score)}</span></p>
                <Bar value={match.score} />
              </li>
            ))}
          </ol>
        </Result>
      )}
    </DemoShell>
  );
}
