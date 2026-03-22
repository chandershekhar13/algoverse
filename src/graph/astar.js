import { cloneGrid, neighbors } from "./grid";
const H = (a,b)=> Math.abs(a.r-b.r)+Math.abs(a.c-b.c);
export default function recordAStar(grid, opts={}){
const g = cloneGrid(grid); const steps=[{ grid: cloneGrid(g), note: "Initial grid" }];
const R=g.cells.length, C=g.cells[0].length;
const gScore = Array.from({length:R},()=>Array(C).fill(Infinity));
const fScore = Array.from({length:R},()=>Array(C).fill(Infinity));
const parent = Array.from({length:R},()=>Array(C).fill(null));
const open=[]; const push=(f,r,c)=>{ open.push([f,r,c]); open.sort((a,b)=>a[0]-b[0]); };
gScore[g.start.r][g.start.c]=0; fScore[g.start.r][g.start.c]=H(g.start,g.target); push(fScore[g.start.r][g.start.c], g.start.r, g.start.c);
while(open.length){
const [f,r,c]=open.shift(); if(f!==fScore[r][c]) continue; const fr=[];
if(r===g.target.r && c===g.target.c){
const path = unwind(parent, g.target); steps.push({ grid: cloneGrid(g), path, current:[r,c], note:"Reached target" }); return steps;
}
for(const [nr,nc] of neighbors(g,r,c,opts.diagonal)){
if(g.cells[nr][nc].wall) continue; const w=g.cells[nr][nc].weight||1; const tent = gScore[r][c] + w;
if(tent < gScore[nr][nc]){ gScore[nr][nc]=tent; fScore[nr][nc]=tent + H({r:nr,c:nc}, g.target); parent[nr][nc]=[r,c]; push(fScore[nr][nc], nr, nc); fr.push([nr,nc]); }
}
steps.push({ grid: cloneGrid(g), frontier: fr, visited: [[r,c]], current:[r,c], note:`Expand (${r},${c}) f=${f.toFixed(1)}` });
}
steps.push({ grid: cloneGrid(g), note:"No path" }); return steps;
}
function unwind(parent, target){
const out=[]; let cur=[target.r,target.c];
while(cur){ out.push(cur); const [r,c]=cur; cur = parent[r][c]; }
return out.reverse();
}