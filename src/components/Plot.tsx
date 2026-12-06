// SVG graphs: a scatter plot with a line, and the loss curve ("valley").

import { useId } from 'react';
import type { Line, Pt, Range } from '../types';
import { gradient, mse } from '../lib/linefit';

const W = 340;
const H = 230;
const PAD = { l: 40, r: 12, t: 12, b: 36 };

function niceStep(span: number): number {
  for (const s of [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]) if (span / s <= 6) return s;
  return span / 5;
}

function ticks([min, max]: Range): number[] {
  const step = niceStep(max - min);
  const out: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) out.push(Number(v.toFixed(6)));
  return out;
}

interface Frame {
  sx: (x: number) => number;
  sy: (y: number) => number;
}

function frame([x0, x1]: Range, [y0, y1]: Range): Frame {
  return {
    sx: (x) => PAD.l + ((x - x0) / (x1 - x0)) * (W - PAD.l - PAD.r),
    sy: (y) => H - PAD.b - ((y - y0) / (y1 - y0)) * (H - PAD.t - PAD.b),
  };
}

function Axes({ xRange, yRange, xLabel, yLabel, f }: { xRange: Range; yRange: Range; xLabel?: string; yLabel?: string; f: Frame }) {
  const left = PAD.l;
  const right = W - PAD.r;
  const top = PAD.t;
  const bottom = H - PAD.b;
  return (
    <g className="axes">
      {ticks(xRange).map((x) => (
        <g key={`x${x}`}>
          <line className={x === 0 ? 'axis-zero' : 'grid'} x1={f.sx(x)} x2={f.sx(x)} y1={top} y2={bottom} />
          <text className="tick" x={f.sx(x)} y={bottom + 14} textAnchor="middle">{x}</text>
        </g>
      ))}
      {ticks(yRange).map((y) => (
        <g key={`y${y}`}>
          <line className={y === 0 ? 'axis-zero' : 'grid'} x1={left} x2={right} y1={f.sy(y)} y2={f.sy(y)} />
          <text className="tick" x={left - 6} y={f.sy(y) + 4} textAnchor="end">{y}</text>
        </g>
      ))}
      <rect className="frame" x={left} y={top} width={right - left} height={bottom - top} />
      {xLabel && <text className="axis-label" x={(left + right) / 2} y={H - 4} textAnchor="middle">{xLabel}</text>}
      {yLabel && (
        <text className="axis-label" transform={`translate(11 ${(top + bottom) / 2}) rotate(-90)`} textAnchor="middle">
          {yLabel}
        </text>
      )}
    </g>
  );
}

export interface ScatterProps {
  points?: Pt[];
  line?: Line;
  residuals?: boolean;
  xRange: Range;
  yRange: Range;
  xLabel?: string;
  yLabel?: string;
}

export function Scatter({ points = [], line, residuals, xRange, yRange, xLabel, yLabel }: ScatterProps) {
  const clip = 'clip' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const f = frame(xRange, yRange);
  const [x0, x1] = xRange;
  return (
    <svg className="plot" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={line ? `Line y = ${line.w}x + ${line.b}` : 'Scatter plot'}>
      <defs>
        <clipPath id={clip}>
          <rect x={PAD.l} y={PAD.t} width={W - PAD.l - PAD.r} height={H - PAD.t - PAD.b} />
        </clipPath>
      </defs>
      <Axes xRange={xRange} yRange={yRange} xLabel={xLabel} yLabel={yLabel} f={f} />
      <g clipPath={`url(#${clip})`}>
        {line && residuals &&
          points.map(([x, y], i) => (
            <line key={`r${i}`} className="residual" x1={f.sx(x)} x2={f.sx(x)} y1={f.sy(y)} y2={f.sy(line.w * x + line.b)} />
          ))}
        {line && (
          <line className="fit-line" x1={f.sx(x0)} y1={f.sy(line.w * x0 + line.b)} x2={f.sx(x1)} y2={f.sy(line.w * x1 + line.b)} />
        )}
        {points.map(([x, y], i) => (
          <circle key={`p${i}`} className="point" cx={f.sx(x)} cy={f.sy(y)} r={5} />
        ))}
      </g>
    </svg>
  );
}

export interface LossCurveProps {
  points: Pt[];
  b: number;
  wRange: Range;
  marker?: number;
  tangent?: boolean;
}

export function LossCurve({ points, b, wRange, marker, tangent }: LossCurveProps) {
  const clip = 'clip' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [w0, w1] = wRange;
  const samples = Array.from({ length: 81 }, (_, i) => w0 + ((w1 - w0) * i) / 80);
  const losses = samples.map((w) => mse(points, { w, b }));
  const yMax = Math.ceil(Math.max(...losses) / 100) * 100;
  const f = frame(wRange, [0, yMax]);
  const path = samples.map((w, i) => `${i === 0 ? 'M' : 'L'}${f.sx(w).toFixed(1)},${f.sy(losses[i]).toFixed(1)}`).join(' ');

  let tangentLine = null;
  if (marker !== undefined && tangent) {
    const slope = gradient(points, { w: marker, b }).dw;
    const at = mse(points, { w: marker, b });
    const dx = 1.2;
    tangentLine = (
      <line className="tangent" x1={f.sx(marker - dx)} y1={f.sy(at - slope * dx)} x2={f.sx(marker + dx)} y2={f.sy(at + slope * dx)} />
    );
  }

  return (
    <svg className="plot" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Loss for each value of w">
      <defs>
        <clipPath id={clip}>
          <rect x={PAD.l} y={PAD.t} width={W - PAD.l - PAD.r} height={H - PAD.t - PAD.b} />
        </clipPath>
      </defs>
      <Axes xRange={wRange} yRange={[0, yMax]} xLabel="w" yLabel="loss (MSE)" f={f} />
      <g clipPath={`url(#${clip})`}>
        <path className="curve" d={path} />
        {tangentLine}
        {marker !== undefined && <circle className="marker" cx={f.sx(marker)} cy={f.sy(mse(points, { w: marker, b }))} r={7} />}
      </g>
    </svg>
  );
}

/** A tiny loss-history chart on a log scale, for gradient descent. */
export function Sparkline({ values }: { values: number[] }) {
  const w = 120;
  const h = 32;
  if (values.length < 2) return <svg className="sparkline" viewBox={`0 0 ${w} ${h}`} />;
  const logs = values.map((v) => Math.log10(Math.max(v, 1e-3)));
  const lo = Math.min(...logs);
  const hi = Math.max(...logs);
  const span = hi - lo || 1;
  const d = logs
    .map((v, i) => `${i === 0 ? 'M' : 'L'}${((i / (logs.length - 1)) * (w - 4) + 2).toFixed(1)},${(h - 3 - ((v - lo) / span) * (h - 6)).toFixed(1)}`)
    .join(' ');
  return (
    <svg className="sparkline" viewBox={`0 0 ${w} ${h}`} aria-label="Loss history">
      <path d={d} />
    </svg>
  );
}
