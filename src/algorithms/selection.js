import { range } from "../utils/recorder";
export default function recordSelection(arr) {
const a = [...arr]; const n = a.length; const steps = [{ values: [...a], note: "Initial array", codeLine: 1 }];
for (let i = 0; i < n; i++) {
let min = i; steps.push({ values: [...a], fixed: range(0, i - 1), note: `i=${i}`, codeLine: 2 });
for (let j = i + 1; j < n; j++) {
steps.push({ values: [...a], active: [min, j], fixed: range(0, i - 1), note: `Compare`, codeLine: 3 });
if (a[j] < a[min]) { min = j; steps.push({ values: [...a], active: [min], fixed: range(0, i - 1), note: `New min`, codeLine: 4 }); }
}
if (min !== i) { [a[i], a[min]] = [a[min], a[i]]; steps.push({ values: [...a], active: [i, min], fixed: range(0, i - 1), note: `Swap`, codeLine: 5 }); }
steps.push({ values: [...a], fixed: range(0, i), note: `Fix ${i}` });
}
steps.push({ values: [...a], fixed: range(0, n - 1), note: "Sorted!" }); return steps;
}