// Deterministic topographic rings drawn around a peak at (500, 500) in a 1000×1000 viewBox.
// Same seed → same paths on server and client, so prerendered SVG hydrates cleanly.

/** Small string hash, stable across runtimes. */
export function seedOf(s: string): number {
	let h = 2166136261;
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
	return h >>> 0;
}

function rng(seed: number) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/**
 * Closed, smooth, non-crossing rings: radius grows by `step`, wobble stays under a third of a step,
 * and each ring's centre drifts a little downhill so the slope reads asymmetric like real terrain.
 */
export function contours(seed: number, rings = 10, points = 24, inner = 26, step = 42): string[] {
	const rand = rng(seed);
	const waves = [2, 3, 5].map((k) => ({ k, phase: rand() * Math.PI * 2, amp: 0.4 + rand() * 0.6 }));
	const ampSum = waves.reduce((s, w) => s + w.amp, 0);
	const drift = rand() * Math.PI * 2;
	const out: string[] = [];
	for (let r = 0; r < rings; r++) {
		const base = inner + r * step;
		const wobble = Math.min(step * 0.3, base * 0.3);
		const cx = 500 + Math.cos(drift) * r * step * 0.18;
		const cy = 500 + Math.sin(drift) * r * step * 0.18;
		const pts: [number, number][] = [];
		for (let i = 0; i < points; i++) {
			const a = (i / points) * Math.PI * 2;
			let n = 0;
			for (const w of waves) n += Math.sin(a * w.k + w.phase + r * 0.12) * w.amp;
			const rad = base + (n / ampSum) * wobble;
			pts.push([Math.round(cx + Math.cos(a) * rad), Math.round(cy + Math.sin(a) * rad)]);
		}
		// Quadratic through midpoints: a smooth closed curve at 4 numbers per point.
		const mid = (i: number) => {
			const [x1, y1] = pts[i % points];
			const [x2, y2] = pts[(i + 1) % points];
			return `${Math.round((x1 + x2) / 2)} ${Math.round((y1 + y2) / 2)}`;
		};
		let d = `M${mid(0)}`;
		for (let i = 1; i <= points; i++) d += `Q${pts[i % points].join(' ')} ${mid(i)}`;
		out.push(d + 'Z');
	}
	return out;
}
