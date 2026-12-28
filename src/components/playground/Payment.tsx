import { useState } from 'react';
import { Check, Mail, Undo2 } from 'lucide-react';
import type { Copy } from '../../i18n/playground';
import type { Stroke } from '../../lib/digits';
import { credit, orders, review, type Decision } from '../../lib/order';
import { Ink } from './Drawing';

interface Props {
  t: Copy['pay'];
  lines: Stroke[];
  digit: number | null;
}

export function Payment({ t, lines, digit }: Props) {
  const proposal = review(digit, 'pending').order;
  const [selected, setSelected] = useState(proposal ? digit : null);
  const [decision, setDecision] = useState<Decision>('pending');
  const [open, setOpen] = useState(false);
  const { order, approved, balance } = review(selected, decision);
  const pending = decision === 'pending';
  const wrong = approved && order?.id !== 428;

  return (
    <div className="lab-board night lab-payment">
      <div className="lab-receipt">
        <div>
          <p className="tag">{t.tagSlip}</p>
          <strong>${credit}</strong>
        </div>
        <svg viewBox="0 0 256 256" role="img" aria-label={`${t.read} · ${digit ?? '?'}`}>
          <Ink lines={lines} />
        </svg>
        <div>
          <p className="tag">{t.proposed}</p>
          <strong>{proposal ? `#${proposal.id}` : t.none}</strong>
        </div>
      </div>
      {!proposal && <p>{t.missing}</p>}
      <button className="lab-text" aria-expanded={open} aria-controls="customer" onClick={() => setOpen(!open)}>
        <Mail />
        {open ? t.hide : t.message}
      </button>
      <p id="customer" hidden={!open}>
        {t.quote}
      </p>
      <fieldset disabled={!pending}>
        <legend>{t.select}</legend>
        <div className="lab-options">
          {orders.map(({ id, due }) => (
            <label key={id}>
              <input
                type="radio"
                name="order"
                value={id}
                checked={order?.id === id}
                onChange={() => setSelected(id % 10)}
              />
              <strong>#{id}</strong>
              <span>
                {t.due} <b>${order?.id === id ? balance : due}</b>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div role="status" aria-atomic="true">
        {!pending && (
          <p className={wrong ? 'lab-warning' : 'lab-feedback'}>
            {approved ? (wrong ? t.mistake : t.ok) : t.rejected}
            {approved && order && (
              <span>
                {t.before} ${order.due} − ${credit} = ${balance}
              </span>
            )}
          </p>
        )}
      </div>
      <div className="lab-actions">
        {pending ? (
          <>
            <button className="pill" disabled={!order} onClick={() => setDecision('approved')}>
              {t.confirm}
              <Check />
            </button>
            <button className="outline" onClick={() => setDecision('rejected')}>
              {t.decline}
            </button>
          </>
        ) : (
          <button className="outline" onClick={() => setDecision('pending')}>
            <Undo2 />
            {approved ? t.undo : t.retry}
          </button>
        )}
      </div>
    </div>
  );
}
