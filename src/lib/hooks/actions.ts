const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** One-shot reveal: IO threshold 0.12, bottom rootMargin -6%. Reduced motion shows immediately. */
export function reveal(node: HTMLElement, delay: number = 0) {
	node.classList.add('rv');
	node.style.setProperty('--d', `${delay}ms`);
	if (reduced()) {
		node.classList.add('in');
		return {};
	}
	const io = new IntersectionObserver(
		(entries) => {
			for (const en of entries) {
				if (en.isIntersecting) {
					en.target.classList.add('in');
					io.disconnect();
				}
			}
		},
		{ threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
	);
	io.observe(node);
	return { destroy: () => io.disconnect() };
}

/** Magnetic pull for primary CTAs: fine pointers only, resets on leave. */
export function magnetic(node: HTMLElement) {
	if (!window.matchMedia('(pointer: fine)').matches || reduced()) return {};
	const move = (e: MouseEvent) => {
		const b = node.getBoundingClientRect();
		const x = (e.clientX - b.left - b.width / 2) * 0.18;
		const y = (e.clientY - b.top - b.height / 2) * 0.28;
		node.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
	};
	const leave = () => (node.style.transform = '');
	node.addEventListener('mousemove', move);
	node.addEventListener('mouseleave', leave);
	return {
		destroy() {
			node.removeEventListener('mousemove', move);
			node.removeEventListener('mouseleave', leave);
		}
	};
}

/**
 * Writes scroll progress 0..1 to `--p` on the node, rAF-batched, only while on screen.
 * through: entering bottom → leaving top. exit: top at viewport top → scrolled past.
 * pin: across a tall section whose sticky child is pinned. CSS does the motion.
 * Reduced motion: never sets `--p`, so CSS fallbacks apply.
 */
export function progress(node: HTMLElement, mode: 'through' | 'exit' | 'pin' = 'through') {
	if (reduced()) return {};
	let raf = 0;
	const update = () => {
		raf = 0;
		const r = node.getBoundingClientRect();
		const vh = window.innerHeight;
		const p =
			mode === 'exit'
				? -r.top / r.height
				: mode === 'pin'
					? -r.top / Math.max(1, r.height - vh)
					: (vh - r.top) / (vh + r.height);
		node.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
	};
	const tick = () => {
		raf ||= requestAnimationFrame(update);
	};
	const io = new IntersectionObserver(([e]) => {
		if (e.isIntersecting) window.addEventListener('scroll', tick, { passive: true });
		else window.removeEventListener('scroll', tick);
		tick(); // settle at 0 or 1 when leaving fast
	});
	io.observe(node);
	window.addEventListener('resize', tick);
	return {
		destroy() {
			io.disconnect();
			window.removeEventListener('scroll', tick);
			window.removeEventListener('resize', tick);
			cancelAnimationFrame(raf);
		}
	};
}

/**
 * Endless marquee. Children must hold two identical copies. Scroll speed pushes it,
 * scrolling up reverses it. Runs only while visible.
 */
export function marquee(node: HTMLElement, dir: number = 1) {
	if (reduced()) return {};
	let x = 0;
	let raf = 0;
	let lastY = window.scrollY;
	let push = 0;
	let half = 0;
	const ro = new ResizeObserver(() => (half = node.scrollWidth / 2));
	ro.observe(node);
	const frame = () => {
		const dy = window.scrollY - lastY;
		lastY = window.scrollY;
		push += (Math.max(-40, Math.min(40, dy)) * 0.35 - push) * 0.12;
		x -= (0.55 + push) * dir;
		if (half) x = ((x % half) - half) % half; // wrap into (-half, 0]
		node.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
		raf = requestAnimationFrame(frame);
	};
	const io = new IntersectionObserver(([e]) => {
		cancelAnimationFrame(raf);
		if (e.isIntersecting) {
			lastY = window.scrollY;
			raf = requestAnimationFrame(frame);
		}
	});
	io.observe(node);
	return {
		destroy() {
			io.disconnect();
			ro.disconnect();
			cancelAnimationFrame(raf);
		}
	};
}
