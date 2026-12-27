import type { ReactNode } from 'react';
import type { Demo } from '../../data/playground';
import type { PlaygroundStrings } from '../../i18n/playground';
import type { DemoState } from './useDemo';

export interface DemoProps {
  demo: Demo;
  t: PlaygroundStrings;
}

interface ShellProps extends DemoProps {
  state: DemoState;
  how: string;
  running: string;
  /** Replaces the demo when the device cannot run it. */
  fallback?: { reason: string; result: ReactNode } | null;
  children: ReactNode;
}

const mb = (bytes: number) => (bytes / 1e6).toFixed(0);

export function DemoShell({ demo, t, state, how, running, fallback, children }: ShellProps) {
  const { phase, bytes } = state;
  const { shell } = t;
  const label = { downloading: shell.downloading, preparing: shell.preparing, running }[phase as string];
  return (
    <>
      <p className="tag">
        {shell.model} {demo.name} · {shell.size(demo.sizeMB)}
      </p>
      <h2>{t.demos[demo.id].title}</h2>
      <p>{how}</p>
      {demo.english && shell.english && <p className="lab-note">{shell.english}</p>}
      {fallback ? (
        <>
          <p className="lab-note">{fallback.reason}</p>
          {fallback.result}
        </>
      ) : (
        <div className="lab-body">{children}</div>
      )}
      <div className="lab-status" role="status">
        {label && <p>{label}</p>}
        {phase === 'loadError' && <p className="lab-error">{shell.loadError}</p>}
        {phase === 'runError' && <p className="lab-error">{shell.runError}</p>}
      </div>
      {phase === 'downloading' && (
        <div className="lab-progress">
          <progress aria-label={shell.downloading} max={bytes.total || 1} value={bytes.loaded} />
          {bytes.total > 0 && <span aria-hidden="true">{mb(bytes.loaded)} / {mb(bytes.total)} MB</span>}
        </div>
      )}
    </>
  );
}

export function Examples({ label, items, disabled, onPick }: { label: string; items: string[]; disabled: boolean; onPick: (index: number) => void }) {
  return (
    <div className="lab-examples" role="group" aria-label={label}>
      <span>{label}</span>
      {items.map((item, i) => (
        <button key={item} type="button" className="outline" disabled={disabled} onClick={() => onPick(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}

export function Result({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="lab-result" role="status">
      <p className="tag">{label}</p>
      {children}
    </div>
  );
}

export function Bar({ value }: { value: number }) {
  return (
    <span className="lab-bar" aria-hidden="true">
      <span style={{ width: `${Math.max(0, value) * 100}%` }} />
    </span>
  );
}

export const percent = (value: number) => `${(value * 100).toFixed(1)} %`;
