import { useRef, type PointerEvent } from 'react';
import { Eraser, Undo2 } from 'lucide-react';
import {
  classifyDigit,
  counterexample,
  drawings,
  type Point,
  type Stroke,
  type recognize,
} from '../../lib/digits';
import type { Copy } from '../../i18n/playground';

export function Ink({ lines }: { lines: Stroke[] }) {
  return lines.map((line, i) => (
    <polyline
      key={i}
      points={line.join(' ')}
      stroke="currentColor"
      strokeWidth="13"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ));
}

function Pixels({ pixels }: { pixels: number[] }) {
  return (
    <svg viewBox="0 0 8 8" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
      {pixels.map(
        (v, k) => v > 0 && <rect key={k} x={k % 8} y={Math.floor(k / 8)} width="1" height="1" opacity={v / 16} />,
      )}
    </svg>
  );
}

export function Counterexample({ t }: { t: Copy['draw'] }) {
  const prediction = classifyDigit(counterexample.pixels);
  return (
    <details className="lab-miss">
      <summary>{t.error}</summary>
      <div>
        <Pixels pixels={counterexample.pixels} />
        <p>{t.miss(prediction.digit, counterexample.label, prediction.count)}</p>
      </div>
      <p>{t.lesson}</p>
    </details>
  );
}

function point(e: PointerEvent<SVGSVGElement>): Point {
  const box = e.currentTarget.getBoundingClientRect();
  const unit = (n: number) => Math.max(0, Math.min(256, Math.round((n / box.width) * 256)));
  return [unit(e.clientX - box.left), unit(e.clientY - box.top)];
}

interface Props {
  t: Copy['draw'];
  lines: Stroke[];
  change: (lines: Stroke[]) => void;
  result: ReturnType<typeof recognize>;
}

export function Drawing({ t, lines, change, result }: Props) {
  const live = useRef<SVGPolylineElement>(null);
  const pointer = useRef<number | null>(null);
  const path = useRef<Stroke>([]);
  const digit = result?.digit;
  const headline = digit ?? (result ? t.uncertain : t.waiting);
  const caption =
    result && digit != null ? t.votes(result.count, digit) : result ? t.split : lines.length ? t.short : t.empty;

  function start(e: PointerEvent<SVGSVGElement>) {
    if (e.button !== 0 || pointer.current !== null) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointer.current = e.pointerId;
    path.current = [point(e)];
  }

  function move(e: PointerEvent<SVGSVGElement>) {
    if (pointer.current !== e.pointerId || path.current.length >= 1024) return;
    path.current.push(point(e));
    live.current?.setAttribute('points', path.current.join(' '));
  }

  function finish(e: PointerEvent<SVGSVGElement>) {
    if (pointer.current !== e.pointerId) return;
    pointer.current = null;
    live.current?.removeAttribute('points');
    if (e.type === 'pointerup') {
      const line = [...path.current, point(e)];
      if (line.some(([x, y]) => Math.hypot(x - line[0][0], y - line[0][1]) > 2)) {
        change([...lines.slice(-31), line]);
      }
    }
  }

  return (
    <div className="lab-board night lab-drawing">
      <div>
        <div className="lab-pad">
          <svg
            viewBox="0 0 256 256"
            role="img"
            aria-label={t.pad}
            aria-describedby="draw-tip"
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={finish}
            onPointerCancel={finish}
            onLostPointerCapture={finish}
          >
            {lines.length === 1 && lines[0] === drawings.three[0] && (
              <polyline
                points={drawings.eight[1].join(' ')}
                stroke="currentColor"
                opacity=".55"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="4 8"
                fill="none"
              />
            )}
            <Ink lines={lines} />
            <polyline
              ref={live}
              stroke="currentColor"
              strokeWidth="13"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
          {!lines.length && <span>{t.pad}</span>}
        </div>
        <div className="lab-tools">
          <button disabled={!lines.length} onClick={() => change(lines.slice(0, -1))}>
            <Undo2 />
            {t.undo}
          </button>
          <button disabled={!lines.length} onClick={() => change([])}>
            <Eraser />
            {t.clear}
          </button>
        </div>
      </div>
      <div className="lab-reading">
        <div role="status" aria-atomic="true">
          <p className="tag">{t.read}</p>
          <strong className={digit != null ? 'lab-digit' : 'lab-unknown'}>{headline}</strong>
          <p>{caption}</p>
        </div>
        {result && (
          <div
            className="lab-votes"
            role="img"
            aria-label={`${t.voteLabels} · ${result.neighbors.map((n) => n.label).join(', ')}`}
          >
            {result.neighbors.map(({ pixels, label }, i) => (
              <div key={i} aria-hidden="true">
                <Pixels pixels={pixels} />
                {label}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="lab-examples" role="group" aria-label={t.examples}>
        <span>{t.examples}</span>
        {Object.entries(drawings).map(([id, strokes], index) => (
          <button
            key={id}
            aria-pressed={lines.length === strokes.length && lines.every((line, i) => line === strokes[i])}
            onClick={() => change(strokes)}
          >
            {[3, 8, 1, 7][index]}
          </button>
        ))}
      </div>
    </div>
  );
}
