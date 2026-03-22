import { range } from "../utils/recorder";
export default function recordBubble(arr) {
const a = [...arr]; const n = a.length; const steps = [{ values: [...a], note: "Initial array", codeLine: 1 }];
for (let i = 0; i < n; i++) {
let swapped = false; steps.push({ values: [...a], note: `i=${i}`, codeLine: 2 });
for (let j = 0; j < n - i - 1; j++) {
steps.push({ values: [...a], active: [j, j + 1], fixed: range(n - i, n - 1), note: `Compare ${j} & ${j+1}`, codeLine: 3 });
if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swapped = true; steps.push({ values: [...a], active: [j, j + 1], fixed: range(n - i, n - 1), note: `Swap`, codeLine: 4 }); }
}
steps.push({ values: [...a], fixed: range(n - i - 1, n - 1), note: `Largest @ ${n-i-1}` });
if (!swapped) { steps.push({ values: [...a], fixed: range(0, n - 1), note: "Already sorted", codeLine: 5 }); break; }
}
steps.push({ values: [...a], fixed: range(0, n - 1), note: "Sorted!" }); return steps;
}