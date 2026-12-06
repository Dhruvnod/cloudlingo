// Renders lesson text: $math$, **bold**, `code`, and blank-line paragraphs.

import katex from 'katex';
import { Fragment } from 'react';

const TOKEN = /(\$[^$]+\$|\*\*[^*]+\*\*|`[^`]+`)/g;

function renderTex(tex: string, display: boolean): string {
  return katex.renderToString(tex, { throwOnError: false, displayMode: display });
}

export function Tex({ tex, display = false }: { tex: string; display?: boolean }) {
  const Tag = display ? 'div' : 'span';
  return <Tag className={display ? 'tex-block' : undefined} dangerouslySetInnerHTML={{ __html: renderTex(tex, display) }} />;
}

export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter((p) => p !== '');
  return (
    <>
      {parts.map((part, i) => {
        if (part.length > 2 && part.startsWith('$') && part.endsWith('$')) return <Tex key={i} tex={part.slice(1, -1)} />;
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i}><Inline text={part.slice(2, -2)} /></strong>;
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) return <code key={i}>{part.slice(1, -1)}</code>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

const BULLET = /^- /;
const NUMBERED = /^\d+\. /;
const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

/** One blank-line-separated block: a bullet list, numbered list, table, or paragraph. */
function Block({ block }: { block: string }) {
  const lines = block.split('\n').filter((l) => l.trim() !== '');
  if (lines.every((l) => BULLET.test(l))) {
    return <ul>{lines.map((l, i) => <li key={i}><Inline text={l.replace(BULLET, '')} /></li>)}</ul>;
  }
  if (lines.every((l) => NUMBERED.test(l))) {
    return <ol>{lines.map((l, i) => <li key={i}><Inline text={l.replace(NUMBERED, '')} /></li>)}</ol>;
  }
  if (lines.length >= 2 && lines.every((l) => l.trim().startsWith('|'))) {
    const [head, , ...rows] = lines;
    return (
      <div className="rt-table-wrap">
        <table className="rt-table">
          <thead><tr>{cells(head).map((c, i) => <th key={i}><Inline text={c} /></th>)}</tr></thead>
          <tbody>
            {rows.map((r, i) => <tr key={i}>{cells(r).map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>)}
          </tbody>
        </table>
      </div>
    );
  }
  return <p><Inline text={block} /></p>;
}

export function RichText({ text, className }: { text: string; className?: string }) {
  return (
    <div className={className}>
      {text.split(/\n\s*\n/).map((block, i) => <Block key={i} block={block} />)}
    </div>
  );
}
