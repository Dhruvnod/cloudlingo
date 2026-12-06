import { RichText } from '../components/RichText';
import { Shown } from '../components/Shown';
import type { InfoStep } from '../types';

export function InfoCard({ step }: { step: InfoStep }) {
  return (
    <div className="exercise info-card">
      <div className="eyebrow">New idea</div>
      {step.title && <h2 className="info-title">{step.title}</h2>}
      <RichText className="prompt" text={step.body} />
      <Shown tex={step.tex} code={step.code} figure={step.figure} />
    </div>
  );
}
