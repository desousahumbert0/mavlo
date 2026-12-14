"use client";

import { useTr } from "@/i18n/tr";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { formatClock, fromMillis, remaining, toMillis } from "@/lib/timer";

const PRESETS = [1, 5, 10, 15, 25, 30, 45, 60];

/** A short repeating beep made with the Web Audio API, so no sound file is needed. */
function useAlarm() {
  const ctx = useRef<AudioContext | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const prime = useCallback(() => {
    if (!ctx.current) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) ctx.current = new AC();
    }
    void ctx.current?.resume();
  }, []);
  const beepOnce = useCallback(() => {
    const c = ctx.current;
    if (!c) return;
    for (let i = 0; i < 3; i++) {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      const t = c.currentTime + i * 0.22;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      osc.connect(gain).connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.2);
    }
  }, []);
  const start = useCallback(() => {
    beepOnce();
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(beepOnce, 1600);
    try {
      navigator.vibrate?.([300, 150, 300]);
    } catch {
      /* not supported */
    }
  }, [beepOnce]);
  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);
  useEffect(() => () => stop(), [stop]);
  return useMemo(() => ({ prime, start, stop }), [prime, start, stop]);
}

function Countdown() {
  const tr = useTr();
  const [h, setH] = useState("0");
  const [m, setM] = useState("5");
  const [s, setS] = useState("0");
  const [state, setState] = useState<"idle" | "running" | "paused" | "done">("idle");
  const [left, setLeft] = useState(0);
  const [total, setTotal] = useState(0);
  const endAt = useRef(0);
  const alarm = useAlarm();
  const original = useRef("");

  useEffect(() => {
    original.current = document.title;
    return () => {
      document.title = original.current;
    };
  }, []);

  useEffect(() => {
    if (state !== "running") return;
    const tick = () => {
      const r = remaining(endAt.current, Date.now());
      setLeft(r);
      document.title = `${formatClock(r)} · ${original.current}`;
      if (r <= 0) {
        setState("done");
        document.title = `⏰ ${original.current}`;
        alarm.start();
      }
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [state, alarm]);

  const ms = toMillis(h, m, s);

  function start() {
    const duration = state === "paused" ? left : ms;
    if (!duration) return;
    alarm.prime();
    if (state !== "paused") setTotal(duration);
    endAt.current = Date.now() + duration;
    setLeft(duration);
    setState("running");
  }
  function pause() {
    setState("paused");
    document.title = original.current;
  }
  function reset() {
    alarm.stop();
    setState("idle");
    document.title = original.current;
  }
  function preset(min: number) {
    const f = fromMillis(min * 60_000);
    setH(f.h);
    setM(f.m);
    setS(f.s);
    reset();
  }

  const shown = state === "idle" ? (ms ?? 0) : left;
  const pct = total > 0 && state !== "idle" ? Math.min(100, ((total - left) / total) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className={`rounded-2xl border p-6 text-center ${state === "done" ? "border-brand bg-brand-soft" : "border-line bg-surface-2"}`} role="timer" aria-live="off">
        <p className="text-6xl font-extrabold tabular-nums sm:text-7xl">{formatClock(shown)}</p>
        <div className="mx-auto mt-4 h-2 max-w-md overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="h-full bg-brand transition-all" style={{ width: `${pct}%` }} />
        </div>
        {state === "done" && (
          <p className="mt-3 text-lg font-bold" role="alert">
            {tr("Time is up!")}
          </p>
        )}
      </div>

      {(state === "idle" || state === "done") && (
        <div className="space-y-3">
          <div className="grid max-w-sm grid-cols-3 gap-3">
            {([
              ["tm-h", tr("Hours"), h, setH],
              ["tm-m", tr("Minutes"), m, setM],
              ["tm-s", tr("Seconds"), s, setS],
            ] as const).map(([id, label, val, set]) => (
              <div key={id}>
                <label className="label" htmlFor={id}>
                  {label}
                </label>
                <input id={id} className="input text-center" inputMode="numeric" value={val} onChange={(e) => set(e.target.value.replace(/\D/g, "").slice(0, 2))} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label={tr("Quick times")}>
            {PRESETS.map((p) => (
              <button key={p} type="button" className="chip" onClick={() => preset(p)}>
                {p} {tr("min")}
              </button>
            ))}
          </div>
          {ms === null && <p className="text-sm text-muted">{tr("Enter a time greater than zero (whole numbers, up to 99 hours).")}</p>}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {state !== "running" && state !== "done" && (
          <button type="button" className="btn btn-primary" disabled={state === "idle" && ms === null} onClick={start}>
            {state === "paused" ? tr("Resume") : tr("Start")}
          </button>
        )}
        {state === "running" && (
          <button type="button" className="btn btn-primary" onClick={pause}>
            {tr("Pause")}
          </button>
        )}
        {state === "done" && (
          <button type="button" className="btn btn-primary" onClick={reset}>
            {tr("Stop the alarm")}
          </button>
        )}
        {(state === "running" || state === "paused") && (
          <button type="button" className="btn" onClick={reset}>
            {tr("Reset")}
          </button>
        )}
        <button type="button" className="btn btn-sm" onClick={() => { alarm.prime(); alarm.start(); setTimeout(alarm.stop, 1500); }}>
          {tr("Test the sound")}
        </button>
      </div>
      <p className="text-sm text-muted">{tr("Keep this tab open. The timer uses your device's clock, so it stays accurate even if the tab is in the background, but your phone may mute the alarm when the screen is locked.")}</p>
    </div>
  );
}

function Stopwatch() {
  const tr = useTr();
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [laps, setLaps] = useState<number[]>([]);
  const startAt = useRef(0);
  const base = useRef(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed(base.current + (performance.now() - startAt.current)), 33);
    return () => clearInterval(id);
  }, [running]);

  function toggle() {
    if (running) {
      base.current += performance.now() - startAt.current;
      setElapsed(base.current);
      setRunning(false);
    } else {
      startAt.current = performance.now();
      setRunning(true);
    }
  }
  function reset() {
    setRunning(false);
    base.current = 0;
    setElapsed(0);
    setLaps([]);
  }
  const lap = () => setLaps((l) => [elapsed, ...l]);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-line bg-surface-2 p-6 text-center" role="timer" aria-live="off">
        <p className="text-5xl font-extrabold tabular-nums sm:text-7xl">{formatClock(elapsed, true)}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" onClick={toggle}>
          {running ? tr("Stop") : elapsed > 0 ? tr("Resume") : tr("Start")}
        </button>
        <button type="button" className="btn" disabled={!running} onClick={lap}>
          {tr("Lap")}
        </button>
        <button type="button" className="btn" disabled={elapsed === 0 && !running} onClick={reset}>
          {tr("Reset")}
        </button>
      </div>
      {laps.length > 0 && (
        <ol className="max-h-64 divide-y divide-line overflow-auto rounded-xl border border-line text-sm tabular-nums" aria-label={tr("Laps")}>
          {laps.map((t, i) => {
            const n = laps.length - i;
            const prev = laps[i + 1] ?? 0;
            return (
              <li key={n} className="flex justify-between gap-3 px-3 py-2">
                <span className="text-muted">
                  {tr("Lap")} {n}
                </span>
                <span>+{formatClock(t - prev, true)}</span>
                <span className="font-semibold">{formatClock(t, true)}</span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

export default function OnlineTimer() {
  const tr = useTr();
  const [mode, setMode] = useState<"timer" | "stopwatch">("timer");
  return (
    <div className="space-y-5">
      <div className="seg" role="group" aria-label={tr("Mode")}>
        <button type="button" aria-pressed={mode === "timer"} onClick={() => setMode("timer")}>
          {tr("Countdown timer")}
        </button>
        <button type="button" aria-pressed={mode === "stopwatch"} onClick={() => setMode("stopwatch")}>
          {tr("Stopwatch")}
        </button>
      </div>
      {mode === "timer" ? <Countdown /> : <Stopwatch />}
    </div>
  );
}
