import React, { useEffect, useMemo, useRef, useState } from "react";
import Toolbar from "../components/Toolbar";
import Tabs from "../components/Tabs";
import GraphGrid from "../components/GraphGrid";
import usePlayback from "../hooks/usePlayback";


import makeGrid, { cloneGrid } from "../graph/grid";
import recordBFS from "../graph/bfs";
import recordDijkstra from "../graph/dijkstra";
import recordAStar from "../graph/astar";
const PSEUDO = {
bfs: [
"enqueue(start)",
"while queue not empty:",
" u = dequeue()",
" for v in neighbors(u):",
" if not seen[v] and not wall:",
" seen[v]=true; parent[v]=u; enqueue(v)",
],
dijkstra: [
"dist[start]=0; push(start)",
"while pq not empty:",
" (d,u)=popMin()",
" for v in neighbors(u):",
" if d+w(u,v) < dist[v]:",
" dist[v]=d+w; parent[v]=u; push(v)",
],
astar: [
"g[start]=0; f[start]=h(start)",
"push(start)",
"while open not empty:",
" u=popMinF()",
" for v in neighbors(u):",
" tentative=g[u]+w(u,v)",
" if tentative < g[v]: parent[v]=u; g[v]=tent; f[v]=g[v]+h(v)",
],
};


const RECORDERS = {
bfs: recordBFS,
dijkstra: recordDijkstra,
astar: recordAStar,
};


export default function GraphPage() {
const [rows, setRows] = useState(15);
const [cols, setCols] = useState(28);
const [algo, setAlgo] = useState("bfs");
const [diag, setDiag] = useState(false);
const [speed, setSpeed] = useState(30);
const [mode, setMode] = useState("wall"); // wall | weight | start | target | erase


const [grid, setGrid] = useState(() => makeGrid(rows, cols));
const [steps, setSteps] = useState([]);


const { idx, setIdx, playing, setPlaying, reset } = usePlayback({ steps, speed });
const current = useMemo(() => (steps.length ? steps[Math.max(0, Math.min(idx, steps.length - 1))] : { grid, note: "Edit grid and Visualize" }), [steps, idx, grid]);


useEffect(() => { setGrid(makeGrid(rows, cols)); setSteps([]); reset(); }, [rows, cols]);
function handleRun() {
const g = cloneGrid(grid);
const start = g.start, target = g.target;
if (!start || !target) return;
const rec = RECORDERS[algo](g, { diagonal: diag });
setSteps(rec);
setIdx(0);
setPlaying(false);
}


function clearWalls() {
const g = cloneGrid(grid);
g.cells.forEach(row => row.forEach(c => { c.wall = false; c.weight = 1; }));
setGrid(g);
setSteps([]);
reset();
}


function clearVisits() { setSteps([]); reset(); }

return (
<div className="panel">
<Toolbar>
<select value={algo} onChange={(e) => setAlgo(e.target.value)}>
<option value="bfs">BFS</option>
<option value="dijkstra">Dijkstra</option>
<option value="astar">A*</option>
</select>
<label>Rows: {rows}<input type="range" min={8} max={40} value={rows} onChange={(e)=>setRows(Number(e.target.value))}/></label>
<label>Cols: {cols}<input type="range" min={10} max={60} value={cols} onChange={(e)=>setCols(Number(e.target.value))}/></label>
<label><input type="checkbox" checked={diag} onChange={(e)=>setDiag(e.target.checked)} /> Diagonal</label>


<select value={mode} onChange={(e)=>setMode(e.target.value)}>
<option value="wall">Draw Walls</option>
<option value="erase">Erase</option>
<option value="weight">Paint Weight (5)</option>
<option value="start">Set Start</option>
<option value="target">Set Target</option>
</select>


<label>Speed: {speed}ms<input type="range" min={10} max={200} step={5} value={speed} onChange={(e)=>setSpeed(Number(e.target.value))}/></label>
<button onClick={handleRun}>Visualize</button>
<button onClick={() => setPlaying(p=>!p)}>{playing?"Pause":"Play"}</button>
{steps.length>0 && <button onClick={() => setIdx(i=>Math.min(i+1, steps.length-1))}>Step</button>}
<button onClick={reset}>Reset</button>
<button onClick={clearVisits}>Clear Visits</button>
<button onClick={clearWalls}>Clear Walls/Weights</button>
</Toolbar>
<div className="viz">
<GraphGrid
grid={current.grid || grid}
mode={mode}
onEdit={(g)=>{ setGrid(g); setSteps([]); reset(); }}
overlay={{ visited: current.visited, frontier: current.frontier, path: current.path, current: current.current }}
/>
<div className="status">{current.note || ""}</div>
</div>


<div className="codewrap">
<Tabs tabs={[{label:"Pseudo", value:"pseudo"}]} value={"pseudo"} onChange={()=>{}} />
<pre className="code">{PSEUDO[algo].map((l,i)=> (<div className="code-line" key={i}><span className="ln">{i+1}</span>{l}</div>))}</pre>
</div>
</div>
);
}