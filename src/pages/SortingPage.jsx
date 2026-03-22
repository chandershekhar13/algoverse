import React, { useEffect, useMemo, useState } from "react";
import Toolbar from "../components/Toolbar";
import Tabs from "../components/Tabs";
import BarChart from "../components/BarChart";
import CodePane from "../components/CodePane";
import usePlayback from "../hooks/usePlayback";
import { randInt } from "../utils/recorder";

import recordBubble from "../algorithms/bubble";
import recordSelection from "../algorithms/selection";
import recordInsertion from "../algorithms/insertion";
import recordQuick from "../algorithms/quick";
import recordMerge from "../algorithms/merge";
import recordHeap from "../algorithms/heap";
import recordCounting from "../algorithms/counting";
import recordRadix from "../algorithms/radix";

const PSEUDO = {
  bubble: ["for i = 0..n-1:", "  swapped=false", "  for j = 0..n-i-2:", "    if a[j]>a[j+1]: swap", "  if !swapped: break"],
  selection: ["for i = 0..n-1:", "  min=i", "  for j = i+1..n-1:", "    if a[j]<a[min]: min=j", "  swap a[i],a[min]"],
  insertion: ["for i = 1..n-1:", "  key=a[i]", "  j=i-1", "  while j>=0 && a[j]>key: shift", "  a[j+1]=key"],
  quick: ["quicksort(l,r):", "  if l>=r: return", "  p=partition(l,r)", "  quicksort(l,p-1)", "  quicksort(p+1,r)"],
  merge: ["mergeSort(l,r):", "  if l>=r: return", "  m=(l+r)/2", "  mergeSort(l,m); mergeSort(m+1,r)", "  merge(l,m,r)"],
  heap: ["build max-heap", "for i=n-1..1:", "  swap a[0],a[i]", "  heapify(0,i)"],
  counting: ["k=max(a)", "count[0..k]=0", "for x in a: count[x]++", "prefix sums", "stable placement"],
  radix: ["exp=1", "while max/exp>0:", "  countingSortByDigit", "  exp*=10"],
};

const RECORDERS = {
  bubble: recordBubble,
  selection: recordSelection,
  insertion: recordInsertion,
  quick: recordQuick,
  merge: recordMerge,
  heap: recordHeap,
  counting: recordCounting,
  radix: recordRadix,
};

function parseArray(text) {
  return text
    .split(/[,\s]+/)
    .filter(Boolean)
    .map(Number)
    .filter((x) => Number.isFinite(x));
}

export default function SortingPage() {
  const [algo, setAlgo] = useState("quick");
  const [size, setSize] = useState(30);
  const [speed, setSpeed] = useState(35);
  const [pauseOnCompare, setPauseOnCompare] = useState(false);
  const [arrayText, setArrayText] = useState("");
  const [values, setValues] = useState(() =>
    Array.from({ length: 30 }, () => randInt(5, 100))
  );
  const [steps, setSteps] = useState([]);

  const stopOn = pauseOnCompare
    ? (s) => !!(s && typeof s.note === "string" && /compare/i.test(s.note))
    : null;

  const { idx, setIdx, playing, setPlaying, reset } = usePlayback({
    steps,
    speed,
    stopOn,
  });

  const current = useMemo(
    () =>
      steps.length
        ? steps[Math.max(0, Math.min(idx, steps.length - 1))]
        : { values, note: "Generate & Visualize to start" },
    [steps, idx, values]
  );
  const maxSteps = Math.max(steps.length, 1);

  function randomize(n = size) {
    // allow negatives so Counting Sort demo shows offset handling
    setValues(Array.from({ length: n }, () => randInt(-50, 120)));
    setSteps([]);
    setIdx(0);
    setPlaying(false);
  }

  function visualize() {
    const rec = RECORDERS[algo]([...values]);
    setSteps(rec);
    setIdx(0);
    setPlaying(false);
  }

  function applyCustomArray() {
    const arr = parseArray(arrayText);
    if (arr.length) {
      setValues(arr);
      setSize(arr.length);
      setSteps([]);
      setIdx(0);
      setPlaying(false);
    }
  }

  // Keyboard shortcuts: space, left, right
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
      if (e.code === "ArrowRight") {
        setIdx((i) => Math.min(i + 1, Math.max(0, steps.length - 1)));
      }
      if (e.code === "ArrowLeft") {
        setIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [steps.length]);

  const hasNegatives = current.values?.some?.((v) => v < 0);

  return (
    <div className="panel sorting-page">
      <Toolbar>
        <select value={algo} onChange={(e) => setAlgo(e.target.value)}>
          {Object.keys(RECORDERS).map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>

        <label>
          Size: {size}
          <input
            type="range"
            min={5}
            max={120}
            value={size}
            onChange={(e) => {
              const n = Number(e.target.value);
              setSize(n);
              setValues((v) => {
                const next = [...v];
                if (n > v.length) {
                  while (next.length < n) next.push(randInt(-50, 120));
                } else {
                  next.length = n;
                }
                return next;
              });
            }}
          />
        </label>

        <label>
          Speed: {speed}ms
          <input
            type="range"
            min={10}
            max={300}
            step={5}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </label>

        <label>
          <input
            type="checkbox"
            checked={pauseOnCompare}
            onChange={(e) => setPauseOnCompare(e.target.checked)}
          />{" "}
            Pause on compare
        </label>

        <button onClick={() => randomize()}>Randomize</button>
        <button onClick={visualize}>Visualize</button>
        <button onClick={() => {
          // If currently playing, pause. If at the end, restart from 0 then play.
          if (playing) {
            setPlaying(false);
            return;
          }
          if (steps.length > 0 && idx >= steps.length - 1) {
            setIdx(0);
          }
          setPlaying(true);
        }}>
          {playing ? "Pause" : "Play"}
        </button>
        <button onClick={() =>
          setIdx((i) => Math.min(i + 1, Math.max(0, steps.length - 1)))
        }>Step</button>
        <button onClick={reset}>Reset</button>
      </Toolbar>

      <div className="viz-container">
        <div className="viz">
          <BarChart
            values={current.values}
            active={current.active || []}
            fixed={current.fixed || []}
          />
          <div className="status">
            Step {Math.min(idx + 1, maxSteps)} / {maxSteps} — {current.note || ""}
            {algo === "radix" && hasNegatives ? (
              <div style={{ color: "#ffb4a3", marginTop: 6 }}>
                Radix demo expects non-negative integers; try Randomize to get ≥ 0 values or use Counting.
              </div>
            ) : null}
          </div>
        </div>

        <div className="codewrap">
          <Tabs
            tabs={[{ label: "Pseudo", value: "pseudo" }, { label: "Custom Array", value: "array" }]}
            value={"pseudo"}
            onChange={() => {}}
          />
          <CodePane lines={PSEUDO[algo]} line={current.codeLine || 0} />

          <div style={{ marginTop: 10, display: "grid", gap: 8 }}>
            <input
              value={arrayText}
              onChange={(e) => setArrayText(e.target.value)}
              placeholder="Enter numbers e.g. 5, -2, 8, 1, 3"
              className="toolbar"
              style={{ padding: 8 }}
            />
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={applyCustomArray}>Set Array</button>
              <button onClick={() => setArrayText("")}>Clear</button>
            </div>
          </div>
        </div>

        {steps.length > 0 && (
          <div className="viz scrubber">
            <label>
              Scrub steps:
              <input
                type="range"
                min={0}
                max={steps.length - 1}
                value={idx}
                onChange={(e) => setIdx(Number(e.target.value))}
              />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
