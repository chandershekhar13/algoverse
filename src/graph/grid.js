export default function makeGrid(R, C){
const cells = Array.from({length:R}, (_,r)=> Array.from({length:C},(_,c)=>({ r, c, wall:false, weight:1 })));
return { cells, start: { r: Math.floor(R/2), c: Math.floor(C/5) }, target: { r: Math.floor(R/2), c: Math.floor(C*4/5) } };
}
export function cloneGrid(g){
return {
start: g.start ? { ...g.start } : null,
target: g.target ? { ...g.target } : null,
cells: g.cells.map(row => row.map(c => ({ ...c })))
};
}
export function neighbors(g, r, c, diagonal){
const dirs = diagonal ? [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]] : [[1,0],[-1,0],[0,1],[0,-1]];
const R = g.cells.length, C = g.cells[0].length; const out=[];
for (const [dr,dc] of dirs){ const nr=r+dr, nc=c+dc; if(nr>=0&&nr<R&&nc>=0&&nc<C) out.push([nr,nc]); }
return out;
}