function countingByDigit(arr, exp, steps) {
const out = new Array(arr.length).fill(0); const count = new Array(10).fill(0);
for (const x of arr) { const d = Math.floor(x / exp) % 10; count[d]++; steps.push({ values: [...arr], note: `count[d=${d}]++`, codeLine: 3 }); }
for (let i = 1; i < 10; i++) { count[i] += count[i - 1]; steps.push({ values: [...arr], note: `prefix d=${i}`, codeLine: 4 }); }
for (let i = arr.length - 1; i >= 0; i--) { const d = Math.floor(arr[i] / exp) % 10; out[--count[d]] = arr[i]; steps.push({ values: [...out.map(v=>v||0)], note: `place d=${d}`, codeLine: 5 }); }
return out;
}
export default function recordRadix(arr) {
let a = [...arr]; const steps = [{ values: [...a], note: "Initial array", codeLine: 1 }];
const maxv = Math.max(0, ...a); let exp = 1;
while (Math.floor(maxv / exp) > 0) { steps.push({ values: [...a], note: `digit exp=${exp}`, codeLine: 2 }); a = countingByDigit(a, exp, steps); exp *= 10; }
steps.push({ values: [...a], fixed: Array.from({length:a.length},(_,k)=>k), note: "Sorted!" }); return steps;
}