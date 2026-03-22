export default function recordCounting(arr) {
  const a = [...arr];
  const steps = [{ values: [...a], note: "Initial array", codeLine: 1 }];
  if (a.length === 0) return steps;

  const minv = Math.min(...a), maxv = Math.max(...a);
  const k = maxv - minv + 1;
  const count = new Array(k).fill(0);

  for (const x of a) {
    count[x - minv]++;
    steps.push({ values: [...a], note: `count[${x}]++`, codeLine: 3 });
  }
  for (let i = 1; i < count.length; i++) {
    count[i] += count[i - 1];
    steps.push({ values: [...a], note: `prefix ${i}`, codeLine: 4 });
  }

  const out = new Array(a.length).fill(0);
  for (let i = a.length - 1; i >= 0; i--) {
    const x = a[i];
    out[--count[x - minv]] = x;
    steps.push({ values: [...out.map(v => v ?? 0)], note: `place ${x}`, codeLine: 5 });
  }

  steps.push({
    values: [...out],
    fixed: Array.from({ length: out.length }, (_, k) => k),
    note: "Sorted!"
  });
  return steps;
}
