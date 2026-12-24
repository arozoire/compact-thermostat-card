import { LitElement, html, css, nothing, unsafeCSS, PropertyValues, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { keyed } from 'lit/directives/keyed.js';
import { styleMap } from 'lit/directives/style-map.js';
import pkg from '../package.json';
import {
  ACTION_COLORS,
  ACTION_ICONS,
  CARD_TYPE,
  CLIMATE_FEATURE_PRESET_MODE,
  DEBOUNCE_MS,
  DRAG_THRESHOLD_PX,
  UNDO_MS,
  DEFAULT_GRAPH_HOURS,
  GRAPH_BLOCK,
  GRAPH_HEIGHT,
  GRAPH_HEIGHT_COMPACT,
  HISTORY_REFRESH_MS,
  EDITOR_TYPE,
  FALLBACK_LABELS,
  MODE_COLORS,
  MODE_ICONS,
  PENDING_TIMEOUT_MS,
  PRESET_ICONS,
  ROW_HEIGHT,
  ROW_HEIGHT_COMPACT,
  TITLE_HEIGHT,
  UNAVAILABLE_COLOR,
  WORKING_ACTIONS,
} from './const';
import type {
  CardConfig,
  EntityConfig,
  HassEntity,
  HomeAssistant,
  PendingMode,
  PendingSetpoint,
  SetpointKey,
  UndoState,
} from './types';
import { buildSeries, GRAPH_RIGHT, HistoryState, renderGraph } from './graph';
import './editor';

interface RowModel {
  id: string;
  conf: EntityConfig;
  stateObj?: HassEntity;
  name: string;
  icon: string;
  unavailable: boolean;
  locked: boolean;
  mode: string;
  action?: string;
  color: string;
  current?: number;
  dual: boolean;
  hasSetpoint: boolean;
  target?: number;
  low?: number;
  high?: number;
  step: number;
  min: number;
  max: number;
  barMin: number;
  barMax: number;
  pending?: PendingSetpoint;
  modePending?: PendingMode;
  offset?: { ref: number; delta: number };
}

const near = (a: number | undefined, b: number | undefined) =>
  a !== undefined && b !== undefined && Math.abs(a - b) < 0.01;

const num = (v: unknown): number | undefined => {
  if (v === null || v === undefined || v === '') return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

@customElement(CARD_TYPE)
export class CompactThermostatCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @state() private _config?: CardConfig;
  @state() private _menu?: string;
  @state() private _drag?: { entity: string; key: SetpointKey };
  @state() private _sel: Record<string, SetpointKey> = {};
  @state() private _width = 0;
  @state() private _hover?: { entity: string; t: number };
  @state() private _undo?: UndoState;

  private _press?: { entity: string; pointerId: number; x: number; y: number };
  private _pending = new Map<string, PendingSetpoint>();
  private _modePending = new Map<string, PendingMode>();
  private _formatters = new Map<string, Intl.NumberFormat>();
  private _history = new Map<string, HistoryState[]>();
  private _histKey?: string;
  private _histAt = 0;
  private _histLoading = false;
  private _resize?: ResizeObserver;

  static getConfigElement() {
    return document.createElement(EDITOR_TYPE);
  }

  static getStubConfig(hass: HomeAssistant) {
    const entities = Object.keys(hass.states)
      .filter((id) => id.startsWith('climate.'))
      .slice(0, 3)
      .map((entity) => ({ entity }));
    return { entities };
  }

  setConfig(config: CardConfig) {
    if (!config || !Array.isArray(config.entities) || config.entities.length === 0) {
      throw new Error('Specifica almeno un\'entità in "entities"');
    }
    const entities = config.entities.map((e) => (typeof e === 'string' ? { entity: e } : { ...e }));
    for (const e of entities) {
      if (!e.entity || !e.entity.startsWith('climate.')) {
        throw new Error(`Entità non valida: ${e.entity ?? '(vuota)'} — serve un'entità climate.*`);
      }
    }
    this._config = { ...config, entities };
  }

  private get _height() {
    const c = this._config;
    if (!c) return ROW_HEIGHT;
    const row = c.compact ? ROW_HEIGHT_COMPACT : ROW_HEIGHT;
    const graphs = c.entities.filter((e) => this._graphOn(e)).length;
    return (c.title ? TITLE_HEIGHT : 0) + c.entities.length * row + graphs * GRAPH_BLOCK;
  }

  getCardSize() {
    return Math.ceil(this._height / 50);
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto', min_columns: 6 };
  }

  override connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this._onDocumentClick, true);
  }

  override disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('click', this._onDocumentClick, true);
    for (const p of this._pending.values()) clearTimeout(p.timer);
    clearTimeout(this._undo?.timer);
    this._undo = undefined;
    this._resize?.disconnect();
    this._resize = undefined;
  }

  protected override updated() {
    if (!this._resize) {
      const rows = this.shadowRoot?.querySelector('.rows');
      if (rows) {
        this._resize = new ResizeObserver((entries) => {
          const w = Math.round(entries[0].contentRect.width);
          if (w !== this._width) this._width = w;
        });
        this._resize.observe(rows);
      }
    }
    if (!this._width) {
      const w = Math.round(this.shadowRoot?.querySelector('.rows')?.clientWidth ?? 0);
      if (w) this._width = w;
    }
    this._loadHistory();
  }

  private _graphOn(conf: EntityConfig) {
    return this._config?.show_graph !== false && conf.graph !== false;
  }

  private get _hours() {
    const h = Number(this._config?.graph_hours);
    return Number.isFinite(h) && h > 0 ? Math.min(h, 24 * 14) : DEFAULT_GRAPH_HOURS;
  }

  private _loadHistory() {
    if (!this.hass?.callWS || !this._config || this._histLoading) return;
    const ids = new Set<string>();
    for (const e of this._config.entities) {
      if (!this._graphOn(e)) continue;
      ids.add(e.entity);
      if (e.current_sensor) ids.add(e.current_sensor);
    }
    if (!ids.size) return;
    const key = `${[...ids].sort().join(',')}|${this._hours}`;
    if (key === this._histKey && Date.now() - this._histAt < HISTORY_REFRESH_MS) return;
    this._histLoading = true;
    this._histKey = key;
    const end = new Date();
    const start = new Date(end.getTime() - this._hours * 3600e3);
    this.hass
      .callWS<Record<string, HistoryState[]>>({
        type: 'history/history_during_period',
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: [...ids],
        include_start_time_state: true,
        significant_changes_only: false,
        minimal_response: false,
        no_attributes: false,
      })
      .then((res) => {
        this._history = new Map(Object.entries(res ?? {}));
      })
      .catch((err) => console.warn(`${CARD_TYPE}: storico non disponibile`, err))
      .finally(() => {
        this._histLoading = false;
        this._histAt = Date.now();
        this.requestUpdate();
      });
  }

  private _onGraphPointer(ev: PointerEvent, id: string) {
    const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    const plotW = r.width - GRAPH_RIGHT;
    if (plotW <= 0) return;
    const f = Math.min(1, Math.max(0, (ev.clientX - r.left) / plotW));
    const span = this._hours * 3600e3;
    this._hover = { entity: id, t: Date.now() - span + f * span };
  }

  private _renderGraph(m: RowModel) {
    if (!this._graphOn(m.conf)) return nothing;
    const height = this._config?.compact ? GRAPH_HEIGHT_COMPACT : GRAPH_HEIGHT;
    let body: unknown;
    if (!this._histAt || !this._width) {
      body = html`<div class="graph empty" style="height:${height + 30}px"></div>`;
    } else {
      const end = Date.now();
      const sensorHist = m.conf.current_sensor ? this._history.get(m.conf.current_sensor) : undefined;
      const series = buildSeries(this._history.get(m.id), sensorHist, end - this._hours * 3600e3, end, {
        temp: m.current,
        sp: m.dual ? { lo: m.low, hi: m.high } : { t: m.target },
        action: m.action,
        off: m.locked,
      });
      body = renderGraph(series, {
        width: this._width - 24,
        height,
        lang: this._lang,
        time: this._timeOptions,
        digits: m.step < 1 ? 1 : 0,
        hover: this._hover?.entity === m.id ? this._hover.t : undefined,
        dualColors: { lo: MODE_COLORS.heat, hi: MODE_COLORS.cool },
      });
    }
    return html`<div
      class="gwrap"
      @pointermove=${(ev: PointerEvent) => this._onGraphPointer(ev, m.id)}
      @pointerdown=${(ev: PointerEvent) => this._onGraphPointer(ev, m.id)}
      @pointerleave=${() => (this._hover = undefined)}
    >
      ${body}
    </div>`;
  }

  private _onDocumentClick = (ev: Event) => {
    if (!this._menu) return;
    const inside = ev
      .composedPath()
      .some((n) => n instanceof HTMLElement && (n.classList.contains('menu') || n.classList.contains('mode')));
    if (!inside) this._menu = undefined;
  };

  protected override willUpdate(changed: PropertyValues) {
    if (changed.has('hass') && this.hass) this._reconcile();
  }

  private _reconcile() {
    const now = Date.now();
    for (const [id, p] of this._pending) {
      if (p.timer || p.sentAt === undefined || this._drag?.entity === id) continue;
      const attrs = this.hass!.states[id]?.attributes ?? {};
      const done = Object.entries(p.values).every(([k, v]) => near(num(attrs[k]), v));
      if (done || now - p.sentAt > PENDING_TIMEOUT_MS) this._pending.delete(id);
    }
    for (const [id, m] of this._modePending) {
      const st = this.hass!.states[id];
      const reached = m.kind === 'hvac_mode' ? st?.state === m.value : st?.attributes.preset_mode === m.value;
      if (reached || now - m.at > PENDING_TIMEOUT_MS) this._modePending.delete(id);
    }
  }

  private get _lang() {
    return this.hass?.locale?.language ?? this.hass?.language ?? 'it';
  }

  private get _timeOptions() {
    const loc = this.hass?.locale;
    const tz = loc?.time_zone === 'server' ? this.hass?.config?.time_zone : undefined;
    let hour12: boolean | undefined;
    if (loc?.time_format === 'am_pm') hour12 = true;
    else if (loc?.time_format === '24') hour12 = false;
    else if (loc?.time_format === 'system') {
      const hc = new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hourCycle;
      hour12 = hc === 'h11' || hc === 'h12';
    }
    const opts: { timeZone?: string; hour12?: boolean } = {};
    if (tz) {
      try {
        new Intl.DateTimeFormat(undefined, { timeZone: tz });
        opts.timeZone = tz;
      } catch {
        /* fuso non valido: resta quello del dispositivo */
      }
    }
    if (hour12 !== undefined) opts.hour12 = hour12;
    return opts;
  }

  private get _unit() {
    return this.hass?.config?.unit_system?.temperature ?? '°C';
  }

  private _fmt(v: number, digits: number) {
    const key = `${this._lang}|${digits}`;
    let f = this._formatters.get(key);
    if (!f) {
      f = new Intl.NumberFormat(this._lang, { minimumFractionDigits: digits, maximumFractionDigits: digits });
      this._formatters.set(key, f);
    }
    return f.format(v);
  }

  private _label(key: string, translate: () => string | undefined) {
    if (this._lang.startsWith('it') && FALLBACK_LABELS[key]) return FALLBACK_LABELS[key];
    try {
      const t = translate();
      if (t && t !== key) return t;
    } catch {
      /* formatter non disponibile */
    }
    return FALLBACK_LABELS[key] ?? key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' ');
  }

  private _modeLabel(st: HassEntity, mode: string) {
    return this._label(mode, () => this.hass!.formatEntityState?.(st, mode));
  }

  private _presetLabel(st: HassEntity, preset: string) {
    try {
      const t = this.hass!.formatEntityAttributeValue?.(st, 'preset_mode', preset);
      if (t && t !== preset) return t;
    } catch {
      /* formatter non disponibile */
    }
    return preset.charAt(0).toUpperCase() + preset.slice(1).replace(/_/g, ' ');
  }

  private _statusLabel(m: RowModel) {
    if (m.unavailable) return FALLBACK_LABELS.unavailable;
    const st = m.stateObj!;
    let label = m.action
      ? this._label(m.action, () => this.hass!.formatEntityAttributeValue?.(st, 'hvac_action', m.action))
      : this._modeLabel(st, m.mode);
    const preset = st.attributes.preset_mode;
    if (preset && preset !== 'none') label += ` · ${this._presetLabel(st, preset)}`;
    return label;
  }

  private _model(conf: EntityConfig): RowModel {
    const id = conf.entity;
    const st = this.hass!.states[id];
    const a = st?.attributes ?? {};
    const unavailable = !st || st.state === 'unavailable' || st.state === 'unknown';
    const pending = this._pending.get(id);
    const modePending = this._modePending.get(id);
    const mode = st?.state ?? 'unavailable';
    const action: string | undefined = unavailable ? undefined : a.hvac_action ?? undefined;

    let current = num(a.current_temperature);
    if (conf.current_sensor) {
      const sensor = num(this.hass!.states[conf.current_sensor]?.state);
      if (sensor !== undefined) current = sensor;
    }

    const pick = (k: SetpointKey) => pending?.values[k] ?? num(a[k]);
    const low = pick('target_temp_low');
    const high = pick('target_temp_high');
    const target = pick('temperature');
    const dual = low !== undefined && high !== undefined && (mode === 'heat_cool' || target === undefined);

    const min = num(a.min_temp) ?? 7;
    const max = num(a.max_temp) ?? 35;
    let barMin = conf.bar_min ?? min;
    let barMax = conf.bar_max ?? max;
    if (barMax <= barMin) [barMin, barMax] = [min, max];

    let color = UNAVAILABLE_COLOR;
    if (!unavailable) color = (action && ACTION_COLORS[action]) || MODE_COLORS[mode] || UNAVAILABLE_COLOR;

    return {
      id,
      conf,
      stateObj: st,
      name: conf.name ?? a.friendly_name ?? id,
      icon: conf.icon ?? a.icon ?? 'mdi:thermostat',
      unavailable,
      locked: unavailable || mode === 'off',
      mode,
      action,
      color,
      current,
      dual,
      hasSetpoint: !unavailable && (dual || target !== undefined),
      target,
      low,
      high,
      step: num(a.target_temp_step) ?? (this._unit === '°F' ? 1 : 0.5),
      min,
      max,
      barMin,
      barMax,
      pending,
      modePending,
      offset: unavailable ? undefined : this._offset(mode, current, target, low, high, dual, num(a.target_temp_step) ?? 0.5),
    };
  }

  private _offset(
    mode: string,
    current: number | undefined,
    target: number | undefined,
    low: number | undefined,
    high: number | undefined,
    dual: boolean,
    step: number,
  ): RowModel['offset'] {
    if (current === undefined) return undefined;
    const tol = step / 2;
    if (dual && low !== undefined && high !== undefined) {
      if (current > high + tol) return { ref: high, delta: current - high };
      if (current < low - tol) return { ref: low, delta: current - low };
      return undefined;
    }
    if (target === undefined) return undefined;
    if (mode === 'heat' && current > target + tol) return { ref: target, delta: current - target };
    if (mode === 'cool' && current < target - tol) return { ref: target, delta: current - target };
    return undefined;
  }

  private _keyFor(m: RowModel): SetpointKey {
    return m.dual ? this._sel[m.id] ?? 'target_temp_low' : 'temperature';
  }

  private _setValue(m: RowModel, key: SetpointKey, raw: number) {
    let v = Math.round(raw / m.step) * m.step;
    v = Math.min(m.max, Math.max(m.min, Math.round(v * 100) / 100));
    if (key === 'target_temp_low' && m.high !== undefined) v = Math.min(v, m.high - m.step);
    if (key === 'target_temp_high' && m.low !== undefined) v = Math.max(v, m.low + m.step);
    let p = this._pending.get(m.id);
    if (!p) {
      const a = m.stateObj?.attributes ?? {};
      p = {
        values: {},
        prev: { temperature: num(a.temperature), target_temp_low: num(a.target_temp_low), target_temp_high: num(a.target_temp_high) },
      };
      this._pending.set(m.id, p);
    }
    const before = key === 'temperature' ? m.target : key === 'target_temp_low' ? m.low : m.high;
    if (before !== undefined && !near(before, v)) this._haptic();
    p.values[key] = v;
    if (m.dual) {
      p.values.target_temp_low ??= m.low;
      p.values.target_temp_high ??= m.high;
    }
  }

  private _schedule(id: string) {
    const p = this._pending.get(id);
    if (!p) return;
    clearTimeout(p.timer);
    p.sentAt = undefined;
    p.timer = window.setTimeout(() => this._send(id), DEBOUNCE_MS);
    this.requestUpdate();
  }

  private _send(id: string, undoable = true) {
    const p = this._pending.get(id);
    if (!p || !this.hass) return;
    p.timer = undefined;
    p.sentAt = Date.now();
    const data: Record<string, unknown> = { entity_id: id };
    if (p.values.temperature !== undefined) data.temperature = p.values.temperature;
    if (p.values.target_temp_low !== undefined) data.target_temp_low = p.values.target_temp_low;
    if (p.values.target_temp_high !== undefined) data.target_temp_high = p.values.target_temp_high;
    if (undoable) this._offerUndo(id, p);
    else if (this._undo?.entity === id) this._clearUndo();
    this.hass.callService('climate', 'set_temperature', data).catch((err) => {
      console.error(`${CARD_TYPE}: set_temperature fallito`, err);
      this._pending.delete(id);
      this.requestUpdate();
    });
    window.setTimeout(() => {
      if (this._pending.get(id) === p && p.sentAt !== undefined) {
        this._pending.delete(id);
        this.requestUpdate();
      }
    }, PENDING_TIMEOUT_MS);
    this.requestUpdate();
  }

  private _haptic() {
    window.dispatchEvent(new CustomEvent('haptic', { detail: 'selection' }));
  }

  private _offerUndo(id: string, p: PendingSetpoint) {
    const keep = this._undo?.entity === id ? this._undo.prev : undefined;
    const prev: Partial<Record<SetpointKey, number>> = {};
    for (const k of Object.keys(p.values) as SetpointKey[]) {
      const v = keep?.[k] ?? p.prev?.[k];
      if (v !== undefined) prev[k] = v;
    }
    const changed = (Object.keys(prev) as SetpointKey[]).some((k) => !near(prev[k], p.values[k]!));
    clearTimeout(this._undo?.timer);
    if (!changed || Object.keys(prev).length !== Object.keys(p.values).length) {
      this._undo = undefined;
      return;
    }
    const undo: UndoState = { entity: id, prev, values: { ...p.values } };
    undo.timer = window.setTimeout(() => {
      if (this._undo === undo) this._undo = undefined;
    }, UNDO_MS);
    this._undo = undo;
  }

  private _clearUndo() {
    clearTimeout(this._undo?.timer);
    this._undo = undefined;
  }

  private _doUndo() {
    const u = this._undo;
    if (!u) return;
    this._clearUndo();
    const old = this._pending.get(u.entity);
    if (old) clearTimeout(old.timer);
    this._pending.set(u.entity, { values: { ...u.prev } });
    this._haptic();
    this._send(u.entity, false);
  }

  private _step(row: RowModel, dir: 1 | -1) {
    const m = this._model(row.conf);
    if (m.locked || !m.hasSetpoint) return;
    const key = this._keyFor(m);
    const base = key === 'temperature' ? m.target : key === 'target_temp_low' ? m.low : m.high;
    if (base === undefined) return;
    this._setValue(m, key, base + dir * m.step);
    this._schedule(m.id);
  }

  private _valueAt(bar: HTMLElement, x: number, m: RowModel) {
    const r = bar.getBoundingClientRect();
    const frac = r.width > 0 ? Math.min(1, Math.max(0, (x - r.left) / r.width)) : 0;
    return m.barMin + frac * (m.barMax - m.barMin);
  }

  private _onBarDown(ev: PointerEvent, m: RowModel) {
    if (m.locked || !m.hasSetpoint || ev.button > 0) return;
    if (ev.pointerType === 'mouse') {
      ev.preventDefault();
      this._startDrag(ev, m);
      return;
    }
    this._press = { entity: m.id, pointerId: ev.pointerId, x: ev.clientX, y: ev.clientY };
  }

  private _startDrag(ev: PointerEvent, m: RowModel) {
    const bar = ev.currentTarget as HTMLElement;
    const v = this._valueAt(bar, ev.clientX, m);
    let key: SetpointKey = 'temperature';
    if (m.dual) {
      key = Math.abs(v - m.low!) <= Math.abs(v - m.high!) ? 'target_temp_low' : 'target_temp_high';
      this._sel = { ...this._sel, [m.id]: key };
    }
    const p = this._pending.get(m.id);
    if (p) clearTimeout(p.timer);
    if (p) p.timer = undefined;
    try {
      bar.setPointerCapture(ev.pointerId);
    } catch {
      /* pointer già rilasciato */
    }
    this._drag = { entity: m.id, key };
    this._setValue(m, key, v);
    this.requestUpdate();
  }

  private _onBarMove(ev: PointerEvent, m: RowModel) {
    const press = this._press;
    if (press?.entity === m.id && press.pointerId === ev.pointerId) {
      const dx = Math.abs(ev.clientX - press.x);
      const dy = Math.abs(ev.clientY - press.y);
      if (dy > DRAG_THRESHOLD_PX && dy >= dx) {
        this._press = undefined;
      } else if (dx > DRAG_THRESHOLD_PX && dx > dy) {
        this._press = undefined;
        ev.preventDefault();
        this._startDrag(ev, m);
      }
      return;
    }
    if (this._drag?.entity !== m.id) return;
    this._setValue(this._model(m.conf), this._drag.key, this._valueAt(ev.currentTarget as HTMLElement, ev.clientX, m));
    this.requestUpdate();
  }

  private _onBarUp(m: RowModel) {
    if (this._press?.entity === m.id) this._press = undefined;
    if (this._drag?.entity !== m.id) return;
    this._drag = undefined;
    this._schedule(m.id);
  }

  private _onBarKey(ev: KeyboardEvent, m: RowModel) {
    const dir = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 1 : ev.key === 'ArrowLeft' || ev.key === 'ArrowDown' ? -1 : 0;
    if (!dir) return;
    ev.preventDefault();
    this._step(m, dir);
  }

  private _moreInfo(id: string) {
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true }));
  }

  private _toggleMenu(m: RowModel) {
    if (m.unavailable || m.modePending) return;
    this._menu = this._menu === m.id ? undefined : m.id;
  }

  private _choose(m: RowModel, kind: PendingMode['kind'], value: string) {
    this._menu = undefined;
    const st = m.stateObj!;
    if ((kind === 'hvac_mode' && st.state === value) || (kind === 'preset_mode' && st.attributes.preset_mode === value)) return;
    const pending: PendingMode = { kind, value, at: Date.now() };
    this._modePending.set(m.id, pending);
    const service = kind === 'hvac_mode' ? 'set_hvac_mode' : 'set_preset_mode';
    this.hass!.callService('climate', service, { entity_id: m.id, [kind]: value }).catch((err) => {
      console.error(`${CARD_TYPE}: ${service} fallito`, err);
      this._modePending.delete(m.id);
      this.requestUpdate();
    });
    window.setTimeout(() => {
      if (this._modePending.get(m.id) === pending) {
        this._modePending.delete(m.id);
        this.requestUpdate();
      }
    }, PENDING_TIMEOUT_MS);
    this.requestUpdate();
  }

  protected override render() {
    if (!this._config || !this.hass) return nothing;
    const c = this._config;
    const rows = c.entities.map((e) => this._model(e));
    return html`
      <ha-card class=${classMap({ compact: !!c.compact })}>
        ${c.title ? html`<div class="title">${c.title}</div>` : nothing}
        <div class="rows">${rows.map((m, i) => this._renderRow(m, i === rows.length - 1 && rows.length > 1))}</div>
        ${this._renderUndo(rows)}
      </ha-card>
    `;
  }

  private _renderUndo(rows: RowModel[]) {
    const u = this._undo;
    const m = u && rows.find((r) => r.id === u.entity);
    if (!u || !m) return nothing;
    const digits = m.step < 1 ? 1 : 0;
    const f = (v?: number) => (v === undefined ? '—' : `${this._fmt(v, digits)}°`);
    const range = (r: Partial<Record<SetpointKey, number>>) =>
      r.temperature !== undefined ? f(r.temperature) : `${f(r.target_temp_low)}–${f(r.target_temp_high)}`;
    const label = this.hass?.localize?.('ui.common.undo') || 'Annulla';
    return html`<div class="undo" role="status">
      ${keyed(u.timer, html`<span class="undo-t"></span>`)}
      <span class="undo-msg">${m.name}: ${range(u.prev)} → <b>${range(u.values)}</b></span>
      <button @click=${() => this._doUndo()}>${label}</button>
    </div>`;
  }

  private _renderRow(m: RowModel, last: boolean): TemplateResult {
    const c = this._config!;
    const showMode = c.show_mode_button !== false;
    const shownMode = m.modePending?.kind === 'hvac_mode' ? m.modePending.value : m.mode;
    const modeColor = m.unavailable ? UNAVAILABLE_COLOR : MODE_COLORS[shownMode] ?? UNAVAILABLE_COLOR;
    const current = m.current === undefined || m.unavailable ? '—' : this._fmt(m.current, 1);
    return html`
      <div
        class=${classMap({ row: true, unavailable: m.unavailable, 'no-mode': !showMode })}
        style=${styleMap({ '--row-color': m.color, '--mode-color': modeColor })}
      >
        <button class="badge" @click=${() => this._moreInfo(m.id)} aria-label=${m.name}>
          <ha-icon .icon=${m.icon}></ha-icon>
        </button>
        <div class="info" @click=${() => this._moreInfo(m.id)}>
          <div class="name">${m.name}</div>
          <div class="status">
            <ha-icon .icon=${m.unavailable ? 'mdi:alert-circle-outline' : (m.action && ACTION_ICONS[m.action]) || MODE_ICONS[m.mode] || 'mdi:thermostat'}></ha-icon>
            <span>${this._statusLabel(m)}</span>
          </div>
        </div>
        <div class="cur">
          ${current}<sup>${this._unit}</sup>${m.offset
            ? html`<span class="delta">${m.offset.delta > 0 ? '+' : '−'}${this._fmt(Math.abs(m.offset.delta), 1)}°</span>`
            : nothing}
        </div>
        ${this._renderSetpoint(m)} ${showMode ? this._renderModeButton(m, shownMode, last) : nothing}
        ${this._renderBar(m)} ${this._renderGraph(m)}
      </div>
    `;
  }

  private _renderSetpoint(m: RowModel) {
    if (!m.hasSetpoint && !m.unavailable) return html`<div class="sp"></div>`;
    const c = this._config!;
    const showButtons = c.show_setpoint_buttons !== false;
    const digits = m.step < 1 ? 1 : 0;
    const dragging = this._drag?.entity === m.id;
    const debouncing = !!m.pending?.timer;
    const cls = { tv: true, dim: m.locked, pending: debouncing || dragging };
    const bar = debouncing ? keyed(m.pending!.timer, html`<span class="deb"></span>`) : nothing;
    let value: TemplateResult;
    if (m.unavailable) {
      value = html`<div class="tv dim">—</div>`;
    } else if (m.dual) {
      const sel = this._keyFor(m);
      const pick = (key: SetpointKey) => {
        this._sel = { ...this._sel, [m.id]: key };
      };
      value = html`<div class=${classMap({ ...cls, dual: true })}>
        <span class=${classMap({ hi: true, on: sel === 'target_temp_high' })} @click=${() => pick('target_temp_high')}
          >${this._fmt(m.high!, digits)}°</span
        >
        <span class=${classMap({ lo: true, on: sel === 'target_temp_low' })} @click=${() => pick('target_temp_low')}
          >${this._fmt(m.low!, digits)}°</span
        >
        ${bar}
      </div>`;
    } else {
      value = html`<div class=${classMap(cls)}>${this._fmt(m.target!, digits)}°${bar}</div>`;
    }
    if (!showButtons) return html`<div class="sp">${value}</div>`;
    return html`<div class="sp">
      <button class="pm" ?disabled=${m.locked} @click=${() => this._step(m, -1)} aria-label="−">−</button>
      ${value}
      <button class="pm" ?disabled=${m.locked} @click=${() => this._step(m, 1)} aria-label="+">+</button>
    </div>`;
  }

  private _renderModeButton(m: RowModel, shownMode: string, last: boolean) {
    const open = this._menu === m.id;
    return html`
      <button
        class=${classMap({ mode: true, pending: !!m.modePending })}
        ?disabled=${m.unavailable}
        aria-haspopup="menu"
        aria-expanded=${open ? 'true' : 'false'}
        @click=${() => this._toggleMenu(m)}
      >
        <ha-icon .icon=${MODE_ICONS[shownMode] ?? 'mdi:thermostat'}></ha-icon>
      </button>
      ${open ? this._renderMenu(m, last) : nothing}
    `;
  }

  private _renderMenu(m: RowModel, up: boolean) {
    const st = m.stateObj!;
    const modes: string[] = st.attributes.hvac_modes ?? [];
    const presets: string[] =
      (st.attributes.supported_features ?? 0) & CLIMATE_FEATURE_PRESET_MODE ? st.attributes.preset_modes ?? [] : [];
    const item = (kind: PendingMode['kind'], value: string, label: string, icon: string, color: string, on: boolean) => html`
      <button
        role="menuitemradio"
        aria-checked=${on ? 'true' : 'false'}
        class=${classMap({ on })}
        style=${styleMap({ '--c': color })}
        @click=${() => this._choose(m, kind, value)}
      >
        <ha-icon .icon=${icon}></ha-icon><span>${label}</span>
        ${on ? html`<ha-icon class="chk" .icon=${'mdi:check'}></ha-icon>` : nothing}
      </button>
    `;
    return html`<div class=${classMap({ menu: true, up })} role="menu">
      ${modes.map((mode) =>
        item('hvac_mode', mode, this._modeLabel(st, mode), MODE_ICONS[mode] ?? 'mdi:thermostat', MODE_COLORS[mode] ?? UNAVAILABLE_COLOR, st.state === mode),
      )}
      ${presets.length
        ? html`<div class="sep"></div>
            ${presets.map((p) =>
              item('preset_mode', p, this._presetLabel(st, p), PRESET_ICONS[p] ?? 'mdi:tune-variant', 'var(--primary-color)', st.attributes.preset_mode === p),
            )}`
        : nothing}
    </div>`;
  }

  private _renderBar(m: RowModel) {
    const pct = (v: number) => `${(Math.min(1, Math.max(0, (v - m.barMin) / (m.barMax - m.barMin))) * 100).toFixed(2)}%`;
    const span = (a: number, b: number, cls: string) => {
      const l = Math.min(a, b);
      const r = Math.max(a, b);
      return html`<div class=${cls} style=${styleMap({ left: pct(l), width: `calc(${pct(r)} - ${pct(l)})` })}></div>`;
    };
    const dragKey = this._drag?.entity === m.id ? this._drag.key : undefined;
    const digits = m.step < 1 ? 1 : 0;
    const dot = (key: SetpointKey, v: number, color?: string) =>
      html`<div
        class=${classMap({ dot: true, t: true, active: dragKey === key })}
        style=${styleMap({ left: pct(v), '--dot': color ?? null })}
      ></div>`;
    const working = !!m.action && WORKING_ACTIONS.has(m.action);
    const parts: unknown[] = [];
    if (!m.unavailable) {
      if (m.dual) parts.push(span(m.low!, m.high!, 'range'));
      if (m.offset && m.current !== undefined) {
        parts.push(span(m.offset.ref, m.current, 'over'));
      } else if (m.dual) {
        if (working && m.current !== undefined) parts.push(span(m.action === 'cooling' ? m.high! : m.low!, m.current, 'fill'));
      } else if (working && m.current !== undefined && m.target !== undefined) {
        parts.push(span(m.target, m.current, 'fill'));
      }
      if (m.dual) {
        parts.push(dot('target_temp_low', m.low!, MODE_COLORS.heat), dot('target_temp_high', m.high!, MODE_COLORS.cool));
      } else if (m.target !== undefined) {
        parts.push(dot('temperature', m.target));
      }
      if (m.current !== undefined)
        parts.push(html`<div class=${classMap({ dot: true, c: true, off: !!m.offset })} style=${styleMap({ left: pct(m.current) })}></div>`);
      if (dragKey) {
        const v = dragKey === 'target_temp_low' ? m.low! : dragKey === 'target_temp_high' ? m.high! : m.target!;
        parts.push(html`<div class="bubble" style=${styleMap({ left: pct(v) })}>${this._fmt(v, digits)}°</div>`);
      }
    }
    const interactive = !m.locked && m.hasSetpoint;
    const now = this._keyFor(m) === 'temperature' ? m.target : this._keyFor(m) === 'target_temp_low' ? m.low : m.high;
    return html`<div class="scale">
      <span>${this._fmt(m.barMin, 0)}°</span>
      <div
        class=${classMap({ bar: true, locked: !interactive })}
        role="slider"
        tabindex=${interactive ? 0 : -1}
        aria-label=${m.name}
        aria-valuemin=${m.min}
        aria-valuemax=${m.max}
        aria-valuenow=${now ?? nothing}
        aria-disabled=${interactive ? 'false' : 'true'}
        @pointerdown=${(ev: PointerEvent) => this._onBarDown(ev, m)}
        @pointermove=${(ev: PointerEvent) => this._onBarMove(ev, m)}
        @pointerup=${() => this._onBarUp(m)}
        @pointercancel=${() => this._onBarUp(m)}
        @keydown=${(ev: KeyboardEvent) => this._onBarKey(ev, m)}
      >
        <div class="track"></div>
        ${parts}
      </div>
      <span>${this._fmt(m.barMax, 0)}°</span>
    </div>`;
  }

  static override styles = css`
    :host {
      --ctc-disabled: var(--state-inactive-color, var(--disabled-color, #bdbdbd));
      --ctc-warning: var(--warning-color, #ffa600);
    }
    ha-card {
      position: relative;
      height: 100%;
      overflow: visible;
      display: flex;
      flex-direction: column;
      container-type: inline-size;
    }
    .undo {
      position: absolute;
      left: 8px;
      right: 8px;
      bottom: 8px;
      z-index: 5;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 6px 6px 12px;
      border-radius: 10px;
      overflow: hidden;
      background: var(--primary-text-color);
      color: var(--card-background-color, var(--ha-card-background, #fff));
      font-size: 13px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
      animation: undo-in 0.15s ease-out;
    }
    .undo-msg {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .undo button {
      flex: none;
      border: none;
      background: color-mix(in srgb, currentColor 14%, transparent);
      color: inherit;
      font: inherit;
      font-weight: 700;
      text-transform: uppercase;
      padding: 6px 10px;
      border-radius: 6px;
      cursor: pointer;
    }
    .undo-t {
      position: absolute;
      left: 0;
      bottom: 0;
      height: 2px;
      width: 100%;
      background: currentColor;
      opacity: 0.4;
      transform-origin: left;
      animation: undo-t ${UNDO_MS}ms linear forwards;
    }
    @keyframes undo-t {
      to {
        transform: scaleX(0);
      }
    }
    @keyframes undo-in {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
    }
    .title {
      height: ${TITLE_HEIGHT}px;
      box-sizing: border-box;
      display: flex;
      align-items: flex-end;
      padding: 0 16px 4px;
      font-size: 16px;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .rows {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .row {
      position: relative;
      flex: 1 0 auto;
      box-sizing: border-box;
      min-height: ${ROW_HEIGHT}px;
      display: grid;
      padding: 12px 12px 8px;
      grid-template-columns: 40px minmax(0, 1fr) auto auto 36px;
      grid-template-areas: 'icon info cur sp mode' 'scale scale scale scale scale';
      column-gap: 10px;
      row-gap: 4px;
      align-content: center;
      align-items: center;
      color: var(--primary-text-color);
    }
    .row.no-mode {
      grid-template-columns: 40px minmax(0, 1fr) auto auto;
      grid-template-areas: 'icon info cur sp' 'scale scale scale scale';
    }
    .row + .row {
      border-top: 1px solid var(--divider-color);
    }
    .compact .row {
      min-height: ${ROW_HEIGHT_COMPACT}px;
      padding: 6px 12px 2px;
      row-gap: 0;
    }
    .compact .status {
      display: none;
    }
    button {
      font: inherit;
      -webkit-tap-highlight-color: transparent;
    }
    .badge {
      grid-area: icon;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 0;
      padding: 0;
      cursor: pointer;
      display: grid;
      place-items: center;
      color: var(--row-color);
      background: color-mix(in srgb, var(--row-color) 18%, transparent);
      --mdc-icon-size: 22px;
    }
    .compact .badge {
      width: 34px;
      height: 34px;
      --mdc-icon-size: 19px;
    }
    .info {
      grid-area: info;
      min-width: 0;
      cursor: pointer;
    }
    .name {
      font-size: 15px;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .status {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 2px;
      font-size: 12.5px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      --mdc-icon-size: 14px;
    }
    .status ha-icon {
      color: var(--row-color);
      display: flex;
      flex: none;
    }
    .status span {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cur {
      grid-area: cur;
      font-size: 26px;
      line-height: 1;
      letter-spacing: -0.5px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .cur sup {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-left: 1px;
    }
    .compact .cur {
      font-size: 21px;
    }
    .sp {
      grid-area: sp;
      display: flex;
      align-items: center;
      gap: 2px;
    }
    .pm {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 0;
      cursor: pointer;
      padding: 0;
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
      color: var(--primary-text-color);
      font-size: 18px;
      line-height: 1;
    }
    .pm:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .tv {
      position: relative;
      min-width: 48px;
      text-align: center;
      font-size: 17px;
      font-weight: 500;
      color: var(--row-color);
      font-variant-numeric: tabular-nums;
    }
    .tv.dim {
      color: var(--ctc-disabled);
    }
    .tv.pending {
      color: var(--primary-color);
    }
    .deb {
      position: absolute;
      left: 6px;
      bottom: -5px;
      height: 2px;
      border-radius: 2px;
      background: var(--primary-color);
      animation: deb ${DEBOUNCE_MS}ms linear forwards;
    }
    @keyframes deb {
      from {
        width: 0;
      }
      to {
        width: calc(100% - 12px);
      }
    }
    .tv.dual {
      display: flex;
      flex-direction: column;
      gap: 1px;
      font-size: 14px;
      line-height: 1.15;
    }
    .tv.dual span {
      cursor: pointer;
      border-radius: 4px;
      padding: 0 3px;
      opacity: 0.55;
    }
    .tv.dual span.on {
      opacity: 1;
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    }
    .tv.dual .lo {
      color: ${unsafeCSS(MODE_COLORS.heat)};
    }
    .tv.dual .hi {
      color: ${unsafeCSS(MODE_COLORS.cool)};
    }
    .tv.dual.pending span {
      color: var(--primary-color);
    }
    .tv.dual .deb {
      opacity: 1;
      padding: 0;
    }
    .mode {
      grid-area: mode;
      position: relative;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 0;
      padding: 0;
      cursor: pointer;
      display: grid;
      place-items: center;
      background: color-mix(in srgb, var(--mode-color) 18%, transparent);
      color: var(--mode-color);
      --mdc-icon-size: 19px;
    }
    .mode ha-icon {
      display: flex;
    }
    .mode.pending {
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    }
    .mode.pending::after {
      content: '';
      position: absolute;
      inset: -3px;
      border-radius: 50%;
      border: 2px solid transparent;
      border-top-color: var(--primary-color);
      border-right-color: var(--primary-color);
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    .menu {
      position: absolute;
      z-index: 5;
      right: 8px;
      top: calc(12px + 40px);
      min-width: 200px;
      padding: 6px;
      border-radius: 12px;
      background: var(--card-background-color, var(--ha-card-background, #fff));
      border: 1px solid var(--divider-color);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
    }
    .menu.up {
      top: auto;
      bottom: calc(100% - 8px);
    }
    .menu button {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 9px 10px;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--primary-text-color);
      font-size: 14px;
      text-align: left;
      cursor: pointer;
      --mdc-icon-size: 20px;
    }
    .menu button:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .menu button.on {
      background: color-mix(in srgb, var(--c) 16%, transparent);
    }
    .menu button ha-icon {
      color: var(--c);
      display: flex;
    }
    .menu button .chk {
      margin-left: auto;
      color: var(--primary-text-color);
      --mdc-icon-size: 16px;
    }
    .menu .sep {
      height: 1px;
      margin: 4px 6px;
      background: var(--divider-color);
    }
    .scale {
      grid-area: scale;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .scale > span {
      flex: none;
      min-width: 22px;
    }
    .scale > span:last-child {
      text-align: right;
    }
    .bar {
      position: relative;
      flex: 1;
      height: 28px;
      cursor: pointer;
      touch-action: pan-y;
      user-select: none;
      outline: none;
    }
    .compact .bar {
      height: 24px;
    }
    .bar.locked {
      cursor: default;
    }
    .bar:focus-visible .dot.t {
      box-shadow:
        0 0 0 3px var(--card-background-color, var(--ha-card-background, #fff)),
        0 0 0 5px var(--primary-color);
    }
    .track,
    .fill,
    .range,
    .over {
      position: absolute;
      top: 50%;
      height: 6px;
      margin-top: -3px;
      border-radius: 3px;
    }
    .track {
      left: 0;
      right: 0;
      background: var(--row-color);
      opacity: 0.22;
    }
    .range {
      background: var(--secondary-text-color);
      opacity: 0.35;
    }
    .fill {
      background: var(--row-color);
    }
    .dot {
      position: absolute;
      top: 50%;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      transition:
        width 0.12s,
        height 0.12s;
    }
    .dot.t {
      width: 18px;
      height: 18px;
      background: var(--dot, var(--row-color));
      box-shadow: 0 0 0 3px var(--card-background-color, var(--ha-card-background, #fff));
    }
    .dot.t.active {
      width: 24px;
      height: 24px;
      box-shadow:
        0 0 0 3px var(--card-background-color, var(--ha-card-background, #fff)),
        0 0 0 9px color-mix(in srgb, var(--dot, var(--row-color)) 25%, transparent);
    }
    .bar.locked .dot.t {
      background: var(--ctc-disabled);
    }
    .dot.c {
      width: 12px;
      height: 12px;
      box-sizing: border-box;
      border: 3px solid var(--primary-text-color);
      background: var(--card-background-color, var(--ha-card-background, #fff));
      box-shadow: 0 0 0 2px var(--card-background-color, var(--ha-card-background, #fff));
    }
    .dot.c.off {
      border-color: var(--ctc-warning);
    }
    .over {
      background: repeating-linear-gradient(135deg, var(--row-color) 0 3px, transparent 3px 6px);
    }
    .delta {
      display: inline-block;
      margin-left: 6px;
      padding: 1px 6px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0;
      vertical-align: 5px;
      color: color-mix(in srgb, var(--ctc-warning) 65%, var(--primary-text-color));
      background: color-mix(in srgb, var(--ctc-warning) 18%, transparent);
    }
    .bubble {
      position: absolute;
      bottom: calc(100% + 4px);
      transform: translateX(-50%);
      padding: 2px 7px;
      border-radius: 6px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
      pointer-events: none;
      z-index: 2;
    }
    .gwrap {
      grid-column: 1 / -1;
      position: relative;
      margin-top: 6px;
      touch-action: pan-y;
    }
    .graph svg {
      display: block;
      overflow: visible;
    }
    .graph.empty {
      display: grid;
      place-items: center;
      min-height: 40px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .graph .band {
      opacity: 0.13;
    }
    .graph .strip {
      opacity: 0.9;
    }
    .graph .grid {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .graph .sp {
      fill: none;
      stroke: var(--mode-color);
      stroke-width: 1.6;
      stroke-dasharray: 4 3;
    }
    .graph .temp {
      fill: none;
      stroke: var(--primary-text-color);
      stroke-width: 1.8;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .graph .tick {
      font-size: 10px;
      fill: var(--secondary-text-color);
    }
    .graph .cursor {
      stroke: var(--secondary-text-color);
      stroke-width: 1;
    }
    .gtip {
      position: absolute;
      top: -4px;
      transform: translate(-50%, -100%);
      padding: 3px 8px;
      border-radius: 8px;
      background: var(--card-background-color, var(--ha-card-background, #fff));
      border: 1px solid var(--divider-color);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      font-size: 11.5px;
      white-space: nowrap;
      pointer-events: none;
      z-index: 3;
    }
    .gtip b {
      font-weight: 500;
    }
    .legend {
      display: flex;
      gap: 14px;
      margin-top: 2px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .legend i {
      display: inline-block;
      width: 14px;
      margin-right: 4px;
      vertical-align: middle;
    }
    .l-temp {
      border-top: 2px solid var(--primary-text-color);
    }
    .l-sp {
      border-top: 2px dashed var(--mode-color);
    }
    .l-band {
      height: 8px;
      border-radius: 2px;
      background: var(--mode-color);
      opacity: 0.35;
    }
    .compact .legend {
      display: none;
    }
    .unavailable {
      opacity: 0.5;
    }
    .unavailable .info,
    .unavailable .badge {
      cursor: default;
    }
    .unavailable button {
      cursor: not-allowed;
    }
    @container (max-width: 420px) {
      .row {
        column-gap: 6px;
        padding-left: 10px;
        padding-right: 8px;
        grid-template-columns: 34px minmax(0, 1fr) auto auto 32px;
      }
      .row.no-mode {
        grid-template-columns: 34px minmax(0, 1fr) auto auto;
      }
      .badge,
      .compact .badge {
        width: 34px;
        height: 34px;
        --mdc-icon-size: 19px;
      }
      .cur,
      .compact .cur {
        font-size: 20px;
      }
      .delta {
        margin-left: 3px;
        padding: 0 4px;
        font-size: 11px;
      }
      .pm {
        width: 28px;
        height: 28px;
      }
      .tv {
        min-width: 42px;
        font-size: 15px;
      }
      .mode {
        width: 32px;
        height: 32px;
      }
    }
  `;
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
  interface HTMLElementTagNameMap {
    'compact-thermostat-card': CompactThermostatCard;
  }
}

window.customCards = window.customCards ?? [];
if (!window.customCards.some((c) => c.type === CARD_TYPE)) {
  window.customCards.push({
    type: CARD_TYPE,
    name: 'Compact Thermostat Card',
    description: 'Più termostati in righe compatte con barra del setpoint trascinabile.',
    preview: true,
    documentationURL: 'https://github.com/arozoire/compact-thermostat-card',
  });
}

console.info(`%c COMPACT-THERMOSTAT-CARD %c ${pkg.version} `, 'color:#fff;background:#fe640b;font-weight:600', 'color:#fe640b;background:transparent');
