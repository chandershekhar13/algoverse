import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BarChart({ values, active = [], fixed = [] }) {
		const isActive = (i) => (active || []).includes(i);
		const isFixed = (i) => (fixed || []).includes(i);

		// Handle negative values by shifting the range so heights are always >= 0
		const vals = values || [0];
		const minVal = Math.min(0, ...vals);
		const shifted = vals.map((v) => v - minVal); // now all >= 0
		const maxVal = Math.max(1, ...shifted); // avoid division by zero

	return (
		<div className="chart">
			<AnimatePresence initial={false}>
				{values.map((v, i) => (
								<div className="bar-wrap" key={i} title={`index ${i}, value ${v}`}>
									<motion.div
										className={`bar ${isFixed(i) ? "fixed" : isActive(i) ? "active" : ""}`}
										initial={{ height: `${(shifted[i] / maxVal) * 100}%` }}
										animate={{ height: `${(shifted[i] / maxVal) * 100}%` }}
										transition={{ type: "spring", stiffness: 120, damping: 18 }}
									/>
									<div className="bar-label">{v}</div>
								</div>
				))}
			</AnimatePresence>
		</div>
	);
}