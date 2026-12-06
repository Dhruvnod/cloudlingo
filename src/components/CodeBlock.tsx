// Python code with light highlighting for keywords, numbers and comments.

const KEYWORDS = new Set([
  'for', 'in', 'range', 'print', 'def', 'return', 'import', 'from', 'if', 'else', 'while', 'zip', 'len', 'round',
]);
const TOKEN = /(#.*$|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;

function highlight(line: string) {
  return line.split(TOKEN).map((part, i) => {
    if (part.startsWith('#')) return <span key={i} className="tok-comment">{part}</span>;
    if (/^\d/.test(part)) return <span key={i} className="tok-number">{part}</span>;
    if (KEYWORDS.has(part)) return <span key={i} className="tok-keyword">{part}</span>;
    return part;
  });
}

export function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="code-block">
      <code>
        {code.split('\n').map((line, i) => (
          <div key={i}>{line === '' ? ' ' : highlight(line)}</div>
        ))}
      </code>
    </pre>
  );
}
