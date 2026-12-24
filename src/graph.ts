import { html, svg, nothing, TemplateResult } from 'lit';
import { ACTION_COLORS, WORKING_ACTIONS } from './const';

export interface HistoryState {
  s: string;
  a?: Record<string, any>;
  lu: number;
}

export interface Setpoint {
  t?: number;
  lo?: number;
  hi?: number;
}

export interface GraphSeries {
  start: number;
  end: number;
  temp: Array<[number, number | undefined]>;
  sp: Array<[number, Setpoint]>;
  bands: Array<{ from: number; to: number; action: string }>;
}

export interface GraphNow {
  temp?: number;
  sp: Setpoint;
  action?: string;
  off: boolean;
}

export interface GraphOptions {
  width: number;
  height: number;
  lang: string;
  time?: { timeZone?: string; hour12?: boolean };
  digits: number;
  hover?: number;
  dualColors: { lo: string; hi: string };
}

export const GRAPH_RIGHT = 32;
const AXIS = 16;
const INACTIVE = new Set(['off', 'unavailable', 'unknown']);

const num = (v: unknown): number | undefined => {
  if (v === null || v === undefined || v === '') return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

const setpointOf = (a: Record<string, any>): Setpoint => ({
  t: num(a.temperature),
  lo: num(a.target_temp_low),
  hi: num(a.target_temp_high),
});

export function buildSeries(
  climate: HistoryState[] | undefined,
  sensor: HistoryState[] | undefined,
  start: number,
  end: number,
  now: GraphNow,
): GraphSeries {
  const at = (s: HistoryState) => Math.min(end, Math.max(start, s.lu * 1000));
  const points: Array<{ t: number; s: string; a: Record<string, any> }> = [];
  let attrs: Record<string, any> = {};
  for (const s of climate ?? []) {
    if (s.a) attrs = s.a;
    points.push({ t: at(s), s: s.s, a: attrs });
  }

  const temp: GraphSeries['temp'] = sensor
    ? sensor.map((s) => [at(s), num(s.s)])
    : points.map((p) => [p.t, INACTIVE.has(p.s) && p.s !== 'off' ? undefined : num(p.a.current_temperature)]);
  temp.push([end, now.temp]);

  const sp: GraphSeries['sp'] = points.map((p) => [p.t, INACTIVE.has(p.s) ? {} : setpointOf(p.a)]);
  sp.push([end, now.off ? {} : now.sp]);

  const bands: GraphSeries['bands'] = [];
  const working = (s: string, action: unknown) => !INACTIVE.has(s) && typeof action === 'string' && WORKING_ACTIONS.has(action);
  const seq = points.map((p) => ({ t: p.t, action: working(p.s, p.a.hvac_action) ? (p.a.hvac_action as string) : undefined }));
  seq.push({ t: end, action: !now.off && now.action && WORKING_ACTIONS.has(now.action) ? now.action : undefined });
  for (let i = 0; i < seq.length - 1; i++) {
    const action = seq[i].action;
    if (!action) continue;
    const last = bands[bands.length - 1];
    if (last && last.action === action && Math.abs(last.to - seq[i].t) < 1) last.to = seq[i + 1].t;
    else bands.push({ from: seq[i].t, to: seq[i + 1].t, action });
  }
  return { start, end, temp, sp, bands };
}

function lastAt<T>(list: Array<[number, T]>, t: number): T | undefined {
  let v: T | undefined;
  for (const [x, val] of list) {
    if (x > t) break;
    v = val;
  }
  return v;
}

export function renderGraph(g: GraphSeries, o: GraphOptions): TemplateResult {
  const W = Math.max(60, o.width);
  const H = o.height;
  const plotW = W - GRAPH_RIGHT;
  const span = Math.max(1, g.end - g.start);
  const nf = new Intl.NumberFormat(o.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const spf = new Intl.NumberFormat(o.lang, { minimumFractionDigits: o.digits, maximumFractionDigits: o.digits });
  const multiDay = span > 24 * 3600e3;
  const tf = new Intl.DateTimeFormat(o.lang, {
    ...(multiDay ? { weekday: 'short', hour: '2-digit' } : { hour: '2-digit', minute: '2-digit' }),
    ...o.time,
  });

  const values: number[] = [];
  for (const [, v] of g.temp) if (v !== undefined) values.push(v);
  for (const [, s] of g.sp) for (const v of [s.t, s.lo, s.hi]) if (v !== undefined) values.push(v);
  if (values.length < 2) {
    return html`<div class="graph empty">${o.lang.startsWith('it') ? 'Nessun dato storico' : 'No history'}</div>`;
  }
  const lo = Math.floor(Math.min(...values) - 0.3);
  const hi = Math.ceil(Math.max(...values) + 0.3);
  const x = (t: number) => ((t - g.start) / span) * plotW;
  const y = (v: number) => H - ((v - lo) / Math.max(0.5, hi - lo)) * H;

  let tempPath = '';
  let open = false;
  for (const [t, v] of g.temp) {
    if (v === undefined) {
      open = false;
      continue;
    }
    tempPath += `${open ? 'L' : 'M'}${x(t).toFixed(1)} ${y(v).toFixed(1)}`;
    open = true;
  }

  const step = (key: keyof Setpoint) => {
    let d = '';
    let prev: number | undefined;
    for (let i = 0; i < g.sp.length - 1; i++) {
      const v = g.sp[i][1][key];
      if (v === undefined) {
        prev = undefined;
        continue;
      }
      d += prev === undefined ? `M${x(g.sp[i][0]).toFixed(1)} ${y(v).toFixed(1)}` : `V${y(v).toFixed(1)}`;
      d += `H${x(g.sp[i + 1][0]).toFixed(1)}`;
      prev = v;
    }
    return d;
  };
  const spPath = step('t');
  const loPath = step('lo');
  const hiPath = step('hi');

  const ticks = [0, 1 / 3, 2 / 3, 1].map((f, i) => {
    const anchor = i === 0 ? 'start' : i === 3 ? 'end' : 'middle';
    const label = i === 3 ? (o.lang.startsWith('it') ? 'ora' : 'now') : tf.format(new Date(g.start + f * span));
    return svg`<text class="tick" x=${(f * plotW).toFixed(1)} y=${H + 12} text-anchor=${anchor}>${label}</text>`;
  });

  let hover: unknown = nothing;
  let tip: unknown = nothing;
  if (o.hover !== undefined) {
    const t = Math.min(g.end, Math.max(g.start, o.hover));
    const hx = x(t);
    const tv = lastAt(g.temp, t);
    const sv = lastAt(g.sp, t) ?? {};
    const band = g.bands.find((b) => b.from <= t && t <= b.to);
    const spText =
      sv.lo !== undefined && sv.hi !== undefined && sv.t === undefined
        ? `${spf.format(sv.lo)}–${spf.format(sv.hi)}°`
        : sv.t !== undefined
          ? `${spf.format(sv.t)}°`
          : '—';
    hover = svg`<line class="cursor" x1=${hx} x2=${hx} y1="0" y2=${H}></line>`;
    const left = Math.min(W - 80, Math.max(80, hx));
    tip = html`<div class="gtip" style="left:${left}px">
      ${tf.format(new Date(t))} · <b>${tv === undefined ? '—' : `${nf.format(tv)}°`}</b> ·
      ${o.lang.startsWith('it') ? 'setpoint' : 'target'} ${spText}${band
        ? html` · <span style="color:${ACTION_COLORS[band.action]}">●</span>`
        : nothing}
    </div>`;
  }

  const it = o.lang.startsWith('it');
  return html`<div class="graph">
    <svg width="100%" height=${H + AXIS} viewBox="0 0 ${W} ${H + AXIS}" preserveAspectRatio="none">
      ${g.bands.map((b) => {
        const bx = x(b.from);
        const bw = Math.max(1.5, x(b.to) - bx);
        const c = ACTION_COLORS[b.action];
        return svg`<rect class="band" x=${bx} y="0" width=${bw} height=${H} style="fill:${c}"></rect>
          <rect class="strip" x=${bx} y=${H - 3} width=${bw} height="3" rx="1.5" style="fill:${c}"></rect>`;
      })}
      <line class="grid" x1="0" x2=${plotW} y1=${y(hi)} y2=${y(hi)}></line>
      <line class="grid" x1="0" x2=${plotW} y1=${y(lo)} y2=${y(lo)}></line>
      ${spPath ? svg`<path class="sp" d=${spPath}></path>` : nothing}
      ${loPath ? svg`<path class="sp" d=${loPath} style="stroke:${o.dualColors.lo}"></path>` : nothing}
      ${hiPath ? svg`<path class="sp" d=${hiPath} style="stroke:${o.dualColors.hi}"></path>` : nothing}
      <path class="temp" d=${tempPath}></path>
      <text class="tick" x=${plotW + 6} y=${y(hi) + 4}>${hi}°</text>
      <text class="tick" x=${plotW + 6} y=${y(lo)}>${lo}°</text>
      ${ticks} ${hover}
    </svg>
    ${tip}
    <div class="legend">
      <span><i class="l-temp"></i>${it ? 'Temperatura' : 'Temperature'}</span>
      ${spPath || loPath || hiPath ? html`<span><i class="l-sp"></i>Setpoint</span>` : nothing}
      ${g.bands.length ? html`<span><i class="l-band"></i>${it ? 'In funzione' : 'Running'}</span>` : nothing}
    </div>
  </div>`;
}
