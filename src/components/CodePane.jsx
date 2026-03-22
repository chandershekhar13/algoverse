import React from "react";
export default function CodePane({ lines = [], line = 0 }) {
return (
<pre className="code">
{lines.map((txt, i) => (
<div key={i} className={`code-line ${line===i+1?"hl":""}`}><span className="ln">{i+1}</span>{txt}</div>
))}
</pre>
);
}