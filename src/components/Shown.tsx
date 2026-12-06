// The formula, code and figure that can sit above any step.

import type { Figure } from '../types';
import { CodeBlock } from './CodeBlock';
import { LossCurve, Scatter } from './Plot';
import { Tex } from './RichText';

export function FigureView({ figure }: { figure: Figure }) {
  return (
    <div className="figure">
      {figure.kind === 'scatter' ? <Scatter {...figure} /> : <LossCurve {...figure} />}
    </div>
  );
}

export function Shown({ tex, code, figure }: { tex?: string; code?: string; figure?: Figure }) {
  return (
    <>
      {tex && <Tex tex={tex} display />}
      {code && <CodeBlock code={code} />}
      {figure && <FigureView figure={figure} />}
    </>
  );
}
