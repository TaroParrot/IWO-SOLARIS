import { useId, useMemo, useState } from "react";
import { eventAnvilData } from "../data/eventAnvil";
import {
  anvilRate,
  desiredAnvil,
  finalLevel,
  formatGold,
  formatNumber,
  hammersBetween,
  maxAnvil,
  parseGold,
  parseNumber,
} from "../util/divineMountainCalc.js";

function Field({ label, hint, value, onChange }) {
  const id = useId();
  return (
    <div className="calc-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} autoComplete="off" />
      {hint && <span className="calc-hint">{hint}</span>}
    </div>
  );
}

function Results({ rows }) {
  return (
    <dl className="calc-results">
      {rows.map(([label, value]) => (
        <div key={label} className="calc-result">
          <dt>{label}</dt>
          <dd>{value ?? "-"}</dd>
        </div>
      ))}
    </dl>
  );
}

// bind(state, setState, "key") -> { value, onChange } for a Field
const bind = (state, setState, key) => ({
  value: state[key],
  onChange: (v) => setState({ ...state, [key]: v }),
});

const GOLD_HINT = "Accepts 5ae, 2 ag, 1.5T, 500K";

export default function DivineMountainCalculator() {
  const levels = useMemo(() => eventAnvilData(), []);
  const topLevel = levels[levels.length - 1].level;

  // Starting values are the examples from your sheet. Change them freely.
  const [rate, setRate] = useState({ start: "3664", end: "4646", minutes: "60" });
  const [max, setMax] = useState({ goldPerSec: "5ae", currentGold: "0", currentLevel: "0", days: "4" });
  const [want, setWant] = useState({ level: "24", eventDays: "5.5" });
  const [hammer, setHammer] = useState({ hammers: "70000", current: "123", desired: "215" });

  const clampLevel = (text) => {
    const n = parseNumber(text);
    return n == null ? null : Math.min(topLevel, Math.max(0, Math.floor(n)));
  };
  const currentLevel = clampLevel(max.currentLevel);
  const tierOf = (level) => levels.find((r) => r.level === level)?.tier;

  const rateResult = useMemo(() => {
    const start = parseNumber(rate.start);
    const end = parseNumber(rate.end);
    const minutes = parseNumber(rate.minutes);
    if ([start, end, minutes].includes(null)) return null;
    return anvilRate(start, end, minutes);
  }, [rate]);

  const maxResult = useMemo(() => {
    const goldPerSec = parseGold(max.goldPerSec);
    const currentGold = parseGold(max.currentGold);
    const days = parseNumber(max.days);
    if ([goldPerSec, currentGold, currentLevel, days].includes(null)) return null;
    return maxAnvil({ levels, goldPerSec, currentGold, currentLevel, days });
  }, [max, currentLevel, levels]);

  const wantResult = useMemo(() => {
    const desired = clampLevel(want.level);
    const eventDays = parseNumber(want.eventDays);
    if ([desired, eventDays, currentLevel].includes(null)) return null;
    return desiredAnvil({ levels, currentLevel, desired, eventDays });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [want, currentLevel, levels]);

  const hammerResult = useMemo(() => {
    const hammers = parseNumber(hammer.hammers);
    const current = parseNumber(hammer.current);
    const desired = parseNumber(hammer.desired);
    if ([hammers, current, desired].includes(null)) return null;
    const required = hammersBetween(Math.floor(current), Math.floor(desired));
    return {
      final: finalLevel(Math.floor(current), hammers),
      required,
      additional: Math.max(0, required - hammers),
    };
  }, [hammer]);

  const r = rateResult;
  const m = maxResult;
  const w = wantResult;
  const h = hammerResult;

  return (
    <div className="page page-xl">
      <h1>Divine Mountain Calculator</h1>
      <p className="dash-sub">Fill in the white boxes. Results update as you type.</p>

      <div className="calc-grid">
        {/* ---------- Anvil Calculation ---------- */}
        <section className="calc-card">
          <h2>Anvil Calculation</h2>
          <Field label="Starting Hammer" {...bind(rate, setRate, "start")} />
          <Field label="Ending Hammer" {...bind(rate, setRate, "end")} />
          <Field label="Time Elapse (min)" {...bind(rate, setRate, "minutes")} />
          <Results
            rows={[
              ["Hammer Per Minute", r && formatNumber(r.perMin, 4)],
              ["Hammer Per Hour", r && formatNumber(r.perHour)],
            ]}
          />
        </section>

        {/* ---------- Max Anvil + Anvil Desired ---------- */}
        <div className="calc-col">
          <section className="calc-card">
            <h2>Max Anvil Calculation</h2>
            <Field label="Gold/S" hint={GOLD_HINT} {...bind(max, setMax, "goldPerSec")} />
            <Field label="Current Gold" hint={GOLD_HINT} {...bind(max, setMax, "currentGold")} />
            <Field label="Current Anvil Level" hint={`0 to ${topLevel}`} {...bind(max, setMax, "currentLevel")} />
            <Field label="Days Remaining" {...bind(max, setMax, "days")} />
            <Results
              rows={[
                ["Total Gold Available", m && formatGold(m.totalGold)],
                ["Highest Anvil Tier", m && `${m.highest}${tierOf(m.highest) ? ` (${tierOf(m.highest)})` : ""}`],
                ["Time Require (Min)", m && formatNumber(m.timeRequired)],
                ["Time Require (Days)", m && formatNumber(m.timeRequiredDays)],
                ["Time Deficit (hour)", m && formatNumber(m.deficitHours)],
                ["Time Deficit (min)", m && formatNumber(m.deficitMin)],
                ["Gem Required", m && formatNumber(m.gems)],
              ]}
            />
          </section>


        </div>

        {/* ---------- Level Calculation ---------- */}
        <section className="calc-card">
          <h2>Level Calculation</h2>
          <Field label="# of hammers" {...bind(hammer, setHammer, "hammers")} />
          <Field label="Current Level" {...bind(hammer, setHammer, "current")} />
          <Results rows={[["Current Final Level", h && formatNumber(h.final)]]} />

          <h3>Level Desired Calculation</h3>
          <Field label="Desired Level" {...bind(hammer, setHammer, "desired")} />
          <Results
            rows={[
              ["Hammer Required", h && formatNumber(h.required)],
              ["Additional Hammer Require", h && formatNumber(h.additional)],
            ]}
          />
        </section>
      </div>
    </div>
  );
}