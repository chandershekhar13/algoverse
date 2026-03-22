import { cloneGrid, neighbors } from "./grid";
export default function recordDijkstra(grid, opts={}){
const g = cloneGrid(grid); const steps=[{ grid: cloneGrid(g), note: "Initial grid" }];
const R=g.cells.length, C=g.cells[0].length;
const dist = Array.from({length:R},()=>Array(C).fill(Infinity));
const parent = Array.from({length:R},()=>Array(C).fill(null));
const pq=[]; // naive pq: array sorted by distance
const push=(d,r,c)=>{ pq.push([d,r,c]); pq.sort((a,b)=>a[0]-b[0]); };
dist[g.start.r][g.start.c]=0; push(0,g.start.r,g.start.c);
while(pq.length){
const [d,r,c]=pq.shift(); if(d!==dist[r][c]) continue; const fr=[];
for(const [nr,nc] of neighbors(g,r,c,opts.diagonal)){
if(g.cells[nr][nc].wall) continue; const w=g.cells[nr][nc].weight||1; const nd=d+w;
if(nd < dist[nr][nc]){ dist[nr][nc]=nd; parent[nr][nc]=[r,c]; push(nd,nr,nc); fr.push([nr,nc]);
if(nr===g.target.r && nc===g.target.c){
const path = unwind(parent, g.target);
steps.push({ grid: cloneGrid(g), frontier: fr, visited: [[r,c]], path, current:[r,c], note:`Relax -> target d=${nd}` });
return steps;
}
}
}
steps.push({ grid: cloneGrid(g), frontier: fr, visited: [[r,c]], current:[r,c], note:`Pop (${r},${c}) d=${d}` });
}
steps.push({ grid: cloneGrid(g), note: "No path" });
return steps;
}
function unwind(parent, target){
const out=[]; let cur=[target.r,target.c];
while(cur){ out.push(cur); const [r,c]=cur; cur = parent[r][c]; }
return out.reverse();
}