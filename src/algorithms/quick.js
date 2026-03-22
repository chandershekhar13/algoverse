export default function recordQuick(arr) {
const a = [...arr]; const steps = [{ values: [...a], note: "Initial array", codeLine: 1 }];
const stack = [[0, a.length - 1]];
while (stack.length) {
const [l, r] = stack.pop(); steps.push({ values: [...a], note: `quicksort(${l},${r})`, codeLine: 2 });
if (l >= r) continue;
const pivot = a[r]; let i = l; steps.push({ values: [...a], active: [r], note: `pivot index ${r}`, codeLine: 3 });
for (let j = l; j < r; j++) {
steps.push({ values: [...a], active: [j, i, r], note: `a[j] ≤ pivot?`, codeLine: 3 });
if (a[j] <= pivot) { [a[i], a[j]] = [a[j], a[i]]; steps.push({ values: [...a], active: [i, j], note: `Swap left`, codeLine: 3 }); i++; }
}
[a[i], a[r]] = [a[r], a[i]]; steps.push({ values: [...a], active: [i, r], note: `Place pivot`, codeLine: 3 });
steps.push({ values: [...a], fixed: [i], note: `Pivot fixed @ ${i}`, codeLine: 4 });
stack.push([i + 1, r]); stack.push([l, i - 1]);
}
steps.push({ values: [...a], fixed: Array.from({length:a.length},(_,k)=>k), note: "Sorted!" }); return steps;
}