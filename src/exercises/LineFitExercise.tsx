import { useEffect, useState } from 'react';
import { Scatter, Sparkline } from '../components/Plot';
import { RichText, Tex } from '../components/RichText';
import type { LineFitAnswer } from '../lib/grading';
import { bestFit, descendStep, EXPLODED, mse, snap } from '../lib/linefit';
import type { Line, LineFitStep, SliderRange } from '../types';
import type { ExerciseProps } from './types';

interface State {
  line: Line;
  lr: number;
  steps: number;
  history: number[];
}

function fmt(v: number, digits = 1): string {
  const s = v.toFixed(digits);
  return s === '-0.0' || s === '-0.00' ? s.slice(1) : s;
}

function equation(line: Line, digits: number): string {
  const b = Math.abs(line.b);
  const sign = line.b < 0 ? '-' : '+';
  return `y = ${fmt(line.w, digits)}x ${sign} ${fmt(b, digits)}`;
}

function initial(step: LineFitStep, lr?: number): State {
  const line = step.start ?? { w: 1, b: 0 };
  return { line, lr: lr ?? step.learningRates?.[0] ?? 0.01, steps: 0, history: [mse(step.points ?? [], line)] };
}

function run(step: LineFitStep, from: State, count: number): State {
  const points = step.points ?? [];
  let { line } = from;
  const history = [...from.history];
  for (let i = 0; i < count; i++) {
    line = descendStep(points, line, from.lr);
    const loss = mse(points, line);
    history.push(loss);
    if (!(loss < EXPLODED)) break;
  }
  return { ...from, line, steps: from.steps + (history.length - from.history.length), history };
}

function solution(step: LineFitStep): State {
  if (step.mode === 'descend') {
    const s = step.solution ?? { lr: step.learningRates?.[0] ?? 0.01, steps: 100 };
    return run(step, initial(step, s.lr), s.steps);
  }
  const target = step.mode === 'match' ? step.target ?? { w: 0, b: 0 } : bestFit(step.points ?? []);
  const line = { w: snap(target.w, step.wRange), b: snap(target.b, step.bRange) };
  return { ...initial(step), line };
}

function Slider({ label, range, value, disabled, onChange }: {
  label: string;
  range: SliderRange;
  value: number;
  disabled: boolean;
  onChange: (v: number) => void;
}) {
  const [min, max, stepSize] = range;
  return (
    <label className="slider">
      <span className="slider-label">
        <Tex tex={label} />
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={stepSize}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(snap(Number(e.target.value), range))}
      />
      <span className="slider-value">{fmt(value, stepSize < 0.1 ? 2 : 1)}</span>
    </label>
  );
}

export function LineFitExercise({ step, onAnswer, phase }: ExerciseProps<LineFitStep, LineFitAnswer>) {
  const [state, setState] = useState<State>(() => initial(step));
  const locked = phase === 'correct' || phase === 'revealed';
  const [slopeName, interceptName] = step.labels ?? ['w', 'b'];
  const points = step.points ?? [];
  const loss = state.history[state.history.length - 1];
  const exploded = !(loss < EXPLODED);
  // Overshooting shows up as a rising loss long before it explodes.
  const rising = !exploded && state.history.length > 1 && loss > state.history[0];
  const descend = step.mode === 'descend';
  const goal = step.maxLoss;

  useEffect(() => {
    onAnswer({ w: state.line.w, b: state.line.b, steps: state.steps, lr: state.lr });
  }, [state, onAnswer]);

  useEffect(() => {
    if (phase === 'revealed') setState(solution(step));
  }, [phase, step]);

  const setLine = (line: Line) => setState((s) => ({ ...s, line, history: [mse(points, line)] }));
  const budget = step.maxSteps;
  const canStep = (n: number) => !locked && !exploded && (budget === undefined || state.steps + n <= budget);

  return (
    <div className="exercise">
      <RichText className="prompt" text={step.prompt} />
      <div className="figure">
        <Scatter
          points={points}
          line={state.line}
          residuals={step.showResiduals}
          xRange={step.xRange}
          yRange={step.yRange}
          xLabel={step.xLabel}
          yLabel={step.yLabel}
        />
      </div>

      <div className="linefit-readout">
        <Tex tex={equation(state.line, descend ? 2 : 1)} />
        {(step.showLoss || descend) && (
          <span className={`loss ${goal !== undefined && loss <= goal ? 'is-good' : ''}`}>
            Loss (MSE): {exploded ? 'exploded!' : fmt(loss, 2)}
            {goal !== undefined && <span className="loss-goal"> · goal below {goal}</span>}
          </span>
        )}
      </div>

      {!descend && (
        <div className="sliders">
          <Slider
            label={`${slopeName}\\ \\text{(${slopeName === 'm' ? 'slope' : 'weight'})}`}
            range={step.wRange}
            value={state.line.w}
            disabled={locked}
            onChange={(w) => setLine({ ...state.line, w })}
          />
          <Slider
            label={`${interceptName}\\ \\text{(${interceptName === 'c' ? 'intercept' : 'bias'})}`}
            range={step.bRange}
            value={state.line.b}
            disabled={locked}
            onChange={(b) => setLine({ ...state.line, b })}
          />
        </div>
      )}

      {descend && (
        <div className="descend">
          <div className="descend-row">
            <span className="descend-label">Learning rate</span>
            <div className="segmented">
              {(step.learningRates ?? [state.lr]).map((lr) => (
                <button
                  key={lr}
                  type="button"
                  className={lr === state.lr ? 'is-active' : ''}
                  disabled={locked || (step.learningRates?.length ?? 1) < 2}
                  onClick={() => setState(initial(step, lr))}
                >
                  {lr}
                </button>
              ))}
            </div>
          </div>
          <div className="descend-row">
            <button type="button" className="btn btn-secondary btn-small" disabled={!canStep(1)} onClick={() => setState((s) => run(step, s, 1))}>
              Step
            </button>
            <button type="button" className="btn btn-secondary btn-small" disabled={!canStep(10)} onClick={() => setState((s) => run(step, s, 10))}>
              ×10
            </button>
            {budget === undefined && (
              <button type="button" className="btn btn-secondary btn-small" disabled={!canStep(100)} onClick={() => setState((s) => run(step, s, 100))}>
                ×100
              </button>
            )}
            <button type="button" className="btn btn-ghost btn-small" disabled={locked || state.steps === 0} onClick={() => setState(initial(step, state.lr))}>
              Reset
            </button>
          </div>
          <div className="descend-row descend-stats">
            <span>
              Steps: {state.steps}
              {budget !== undefined && ` / ${budget}`}
            </span>
            <Sparkline values={state.history.filter((v) => v < EXPLODED)} />
          </div>
          {exploded && <p className="warn">The loss exploded. Each step overshot the valley. Try a smaller learning rate.</p>}
          {rising && (
            <p className="warn">The loss is going up, not down. Each step overshoots the valley. Try a smaller learning rate.</p>
          )}
          {!exploded && !rising && budget !== undefined && state.steps >= budget && goal !== undefined && loss > goal && (
            <p className="warn">Out of steps. Press Reset or pick another learning rate.</p>
          )}
        </div>
      )}
    </div>
  );
}
