import React from "react";
import { Cpu } from "lucide-react";
export default function PageShell({ children }) {
	return (
		<div className="shell">
			<header className="header"><Cpu size={24}/> <span>Algo Visualizer</span></header>
			<main className="main">{children}</main>
			<footer className="footer">Built with React • NIKHIL RAI ✨</footer>
		</div>
	);
}