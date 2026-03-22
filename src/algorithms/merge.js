export default function recordMerge(arr) {
const a = [...arr]; const steps = [{ values: [...a], note: "Initial array", codeLine: 1 }];
function merge(l, m, r) {
const left = a.slice(l, m + 1), right = a.slice(m + 1, r + 1);
let i = 0, j = 0, k = l; steps.push({ values: [...a], note: `Merge [${l},${m}] & [${m+1},${r}]`, codeLine: 5 });
while (i < left.length && j < right.length) { a[k++] = left[i] <= right[j] ? left[i++] : right[j++]; steps.push({ values: [...a], active: [k-1], note: `Place @ ${k-1}`, codeLine: 5 }); }
while (i < left.length) { a[k++] = left[i++]; steps.push({ values: [...a], active: [k-1], note: `Left tail`, codeLine: 5 }); }
while (j < right.length) { a[k++] = right[j++]; steps.push({ values: [...a], active: [k-1], note: `Right tail`, codeLine: 5 }); }
}
for (let size = 1; size < a.length; size *= 2) {
for (let l = 0; l < a.length - size; l += 2 * size) {
const m = l + size - 1, r = Math.min(l + 2 * size - 1, a.length - 1);
steps.push({ values: [...a], note: `mergeSort(${l},${r})`, codeLine: 4 }); merge(l, m, r);
}
}
steps.push({ values: [...a], fixed: Array.from({length:a.length},(_,k)=>k), note: "Sorted!" }); return steps;
}