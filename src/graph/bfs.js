import { cloneGrid, neighbors } from "./grid";
export default function recordBFS(grid, opts={}){
const g = cloneGrid(grid);
const steps = [{ grid: cloneGrid(g), note: "Initial grid" }];
const R=g.cells.length, C=g.cells[0].length;
const q=[]; const seen = Array.from({length:R},()=>Array(C).fill(false));
const parent = Array.from({length:R},()=>Array(C).fill(null));
q.push([g.start.r,g.start.c]); seen[g.start.r][g.start.c]=true;
while(q.length){
const [r,c]=q.shift();
const fr=[];
for(const [nr,nc] of neighbors(g,r,c,opts.diagonal)){
if(seen[nr][nc]||g.cells[nr][nc].wall) continue;
seen[nr][nc]=true; parent[nr][nc]=[r,c]; q.push([nr,nc]); fr.push([nr,nc]);
if(nr===g.target.r && nc===g.target.c){
const path = unwind(parent, g.target);
steps.push({ grid: cloneGrid(g), frontier: fr, visited: null, path, current: [r,c], note: `Reached target (${nr},${nc})` });
return steps;
}
}
steps.push({ grid: cloneGrid(g), frontier: fr, visited: [[r,c]], current:[r,c], note: `Expand (${r},${c})` });
}
steps.push({ grid: cloneGrid(g), note: "No path" });
return steps;
}
function unwind(parent, target){
const out=[]; let cur=[target.r,target.c];
while(cur){ out.push(cur); const [r,c]=cur; cur = parent[r][c]; }
return out.reverse();
}