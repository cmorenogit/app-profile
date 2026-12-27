import { Fragment, useState } from 'react';
import { DEMOS, type DemoId } from '../../data/playground';
import { playgroundStrings } from '../../i18n/playground';
import type { Lang } from '../../i18n/utils';
import type { DemoProps } from './DemoShell';
import { ImageDemo } from './ImageDemo';
import { RAGDemo } from './RAGDemo';
import { SentimentDemo } from './SentimentDemo';
import { SummaryDemo } from './SummaryDemo';
import { WhisperDemo } from './WhisperDemo';

const VIEWS: Record<DemoId, (props: DemoProps) => React.JSX.Element> = {
  sentiment: SentimentDemo,
  summary: SummaryDemo,
  image: ImageDemo,
  rag: RAGDemo,
  whisper: WhisperDemo,
};

/** The open demo sits right after its button: below it on phones, beside the list on wide screens. */
export function PlaygroundApp({ lang }: { lang: Lang }) {
  const t = playgroundStrings[lang];
  const [active, setActive] = useState<DemoId>('sentiment');

  const open = (id: DemoId, button: HTMLButtonElement) => {
    if (id === active) return;
    setActive(id);
    // Closing a demo above moves the page; keep the pressed button in view.
    requestAnimationFrame(() => {
      if (button.getBoundingClientRect().top < 0) button.scrollIntoView({ block: 'start' });
    });
  };

  return (
    <div className="lab" role="group" aria-label={t.list}>
      {DEMOS.map((demo) => {
        const View = VIEWS[demo.id];
        const isOpen = demo.id === active;
        return (
          <Fragment key={demo.id}>
            <button type="button" className="lab-pick" aria-expanded={isOpen} aria-controls={isOpen ? 'demo' : undefined} onClick={(e) => open(demo.id, e.currentTarget)}>
              <span className="lab-name">{t.demos[demo.id].title}</span>
              <span className="lab-about">{t.demos[demo.id].description}</span>
            </button>
            {isOpen && (
              <section id="demo" className="lab-panel night" aria-label={t.demos[demo.id].title}>
                <View demo={demo} t={t} />
              </section>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
