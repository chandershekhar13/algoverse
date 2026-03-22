import React, { useState } from "react";
import PageShell from "./components/PageShell";
import SortingPage from "./pages/SortingPage";
import GraphPage from "./pages/GraphPage";
import TreesPage from "./pages/TreesPage";
import "./styles.css";


export default function App(){
const [tab, setTab] = useState("sorting");
return (
<PageShell>
<div className="nav">
<button className={tab==="sorting"?"active":""} onClick={()=>setTab("sorting")}>Sorting</button>
<button className={tab==="graphs"?"active":""} onClick={()=>setTab("graphs")}>Graphs</button>
<button className={tab==="trees"?"active":""} onClick={()=>setTab("trees")}>Trees</button>
</div>
{tab==="sorting" && <SortingPage/>}
{tab==="graphs" && <GraphPage/>}
{tab==="trees" && <TreesPage/>}
</PageShell>
);
}