export default function recordHeap(arr) {
const a = [...arr]; const n = a.length; const steps = [{ values: [...a], note: "Initial array", codeLine: 1 }];
const heapify = (i, size) => {
while (true) {
let largest = i; const l = 2 * i + 1, r = 2 * i + 2;
if (l < size && a[l] > a[largest]) largest = l;
if (r < size && a[r] > a[largest]) largest = r;
if (largest === i) return;
[a[i], a[largest]] = [a[largest], a[i]]; i = largest; steps.push({ values: [...a], note: `heapify`, codeLine: 4 });
}
};
for (let i = Math.floor(n / 2) - 1; i >= 0; i--) { heapify(i, n); steps.push({ values: [...a], note: `build`, codeLine: 1 }); }
for (let end = n - 1; end > 0; end--) { [a[0], a[end]] = [a[end], a[0]]; steps.push({ values: [...a], note: `swap -> ${end}`, codeLine: 3 }); heapify(0, end); }
steps.push({ values: [...a], fixed: Array.from({length:n},(_,k)=>k), note: "Sorted!" }); return steps;
}