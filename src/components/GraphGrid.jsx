import React, { useMemo, useRef, useState } from "react";
import { cloneGrid } from "../graph/grid";


export default function GraphGrid({ grid, mode, onEdit, overlay }){
const dragging = useRef(false);
const paintRef = useRef(null); // value to paint during drag


function applyAt(r,c, e){
const g = cloneGrid(grid);
const cell = g.cells[r][c];
if (mode === "erase") { cell.wall = false; cell.weight = 1; }
else if (mode === "wall") { cell.wall = true; cell.weight = 1; }
else if (mode === "weight") { cell.wall = false; cell.weight = 5; }
else if (mode === "start") { g.start = { r, c }; }
else if (mode === "target") { g.target = { r, c }; }
onEdit(g);
}


return (
<div className="graph-grid"
onMouseLeave={()=>{ dragging.current=false; }}
>
{grid.cells.map((row, r) => (
<div key={r} className="graph-row">
{row.map((cell, c) => {
const classes = ["graph-cell"];
if (cell.wall) classes.push("wall");
if (cell.weight>1) classes.push("weight");
if (grid.start && grid.start.r===r && grid.start.c===c) classes.push("start");
if (grid.target && grid.target.r===r && grid.target.c===c) classes.push("target");
const coord = [r,c].toString();
if (overlay?.frontier?.some?.(([rr,cc])=>rr===r&&cc===c)) classes.push("frontier");
if (overlay?.visited?.some?.(([rr,cc])=>rr===r&&cc===c)) classes.push("visited");
if (overlay?.path?.some?.(([rr,cc])=>rr===r&&cc===c)) classes.push("path");


return (
<div key={c}
className={classes.join(" ")}
onMouseDown={(e)=>{ dragging.current=true; applyAt(r,c,e); }}
onMouseUp={()=>{ dragging.current=false; }}
onMouseEnter={(e)=>{ if (dragging.current) applyAt(r,c,e); }}
/>
);
})}
</div>
))}
</div>
);
}