import { Suspense, memo, useEffect, useRef } from 'react';
import { markOnView } from '../../utils/marker';
import { widgets } from './widgets';

// Splitting on this leaves HTML at the even positions and widget names at the odd ones
const WIDGET_PATTERN = /<div data-widget="([a-z0-9-]+)"><\/div>/;

// The HTML is generated at build time from Markdown files in this repository.
// memo: a re-render would rewrite the HTML and wipe the marks drawn on it.
const Prose = memo(function Prose({ html }) {
  const ref = useRef(null);

  // Bold phrases get a hand-drawn highlighter in place of the flat one from CSS
  useEffect(() => {
    const phrases = [...ref.current.querySelectorAll('strong')].filter(phrase => !phrase.closest('blockquote'));
    phrases.forEach(phrase => (phrase.style.background = 'none'));
    const removeMarks = markOnView(phrases, { type: 'highlight', color: '#FFE500' });
    return () => {
      removeMarks();
      phrases.forEach(phrase => (phrase.style.background = ''));
    };
  }, [html]);

  return <div ref={ref} className="prose-brutal" dangerouslySetInnerHTML={{ __html: html }} />;
});

const ArticleBody = ({ html }) => (
  <div className="min-h-screen">
    {html.split(WIDGET_PATTERN).map((part, index) => {
      if (index % 2 === 0) {
        return <Prose key={index} html={part} />;
      }

      const Widget = widgets[part];
      return (
        Widget && (
          <Suspense key={index} fallback={<p className="my-12 font-mono text-sm text-nb-muted">Loading…</p>}>
            <Widget />
          </Suspense>
        )
      );
    })}
  </div>
);

export default ArticleBody;
