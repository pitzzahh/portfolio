import { describe, expect, it } from 'vitest';
import { contours, seedOf } from './contour.js';

/** @param {string} d */
const bbox = (d) => {
	const n = d.match(/-?\d+/g)?.map(Number) ?? [];
	const xs = n.filter((_, i) => i % 2 === 0);
	const ys = n.filter((_, i) => i % 2 === 1);
	return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};

describe('contours', () => {
	it('is deterministic per seed and differs across seeds', () => {
		expect(contours(seedOf('heda'))).toEqual(contours(seedOf('heda')));
		expect(contours(seedOf('heda'))).not.toEqual(contours(seedOf('hics')));
	});

	it('returns closed, strictly nested rings for many seeds', () => {
		for (const title of ['powertrackr', 'hics', 'hris', 'heda', 'evently', 'lrnr', 'x', 'y']) {
			const rings = contours(seedOf(title), 12);
			expect(rings).toHaveLength(12);
			for (let r = 1; r < rings.length; r++) {
				expect(rings[r]).toMatch(/^M[-\d ]+(Q[-\d ]+)+Z$/);
				const [ax, ay, bx, by] = bbox(rings[r - 1]);
				const [cx, cy, dx, dy] = bbox(rings[r]);
				expect(cx < ax && cy < ay && dx > bx && dy > by).toBe(true);
			}
		}
	});
});
