import { range } from "../utils/recorder";
export default function recordInsertion(arr) {
const a = [...arr]; const n = a.length; const steps = [{ values: [...a], note: "Initial array", codeLine: 1 }];
for (let i = 1; i < n; i++) {
const key = a[i]; let j = i - 1; steps.push({ values: [...a], active: [i], fixed: range(0, i - 1), note: `Pick key`, codeLine: 2 });
while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; steps.push({ values: [...a], active: [j, j + 1], fixed: range(0, i - 1), note: `Shift`, codeLine: 4 }); }
a[j + 1] = key; steps.push({ values: [...a], active: [j + 1], fixed: range(0, i), note: `Insert`, codeLine: 5 });
}
steps.push({ values: [...a], fixed: range(0, n - 1), note: "Sorted!" }); return steps;
}