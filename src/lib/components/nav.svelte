<script lang="ts">
	import { onMount } from 'svelte';
	import { scrollTo } from '#lib/hooks/controller.svelte.js';

	const links = [
		{ label: 'Work', href: '#work' },
		{ label: 'Stack', href: '#stack' },
		{ label: 'Exp', href: '#exp' },
		{ label: 'About', href: '#about' }
	];
	const ids = links.map((l) => l.href.slice(1));

	let progress = $state(0);
	let active = $state('');
	let hidden = $state(false);
	let theme = $state<'light' | 'dark'>('dark');
	let lastY = 0;

	function go(e: MouseEvent, href: string) {
		e.preventDefault();
		scrollTo(href, { offset: -70, duration: 1.6 });
	}

	function toggleTheme() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', theme);
		try {
			localStorage.setItem('pja-theme', theme);
		} catch {
			// private mode: theme just won't persist
		}
	}

	onMount(() => {
		try {
			const saved = localStorage.getItem('pja-theme');
			if (saved === 'light' || saved === 'dark') theme = saved;
			else if (window.matchMedia('(prefers-color-scheme: light)').matches) theme = 'light';
		} catch {
			// private mode: fall back to default dark
		}
		document.documentElement.setAttribute('data-theme', theme);
		onScroll();
	});

	function onKeydown(e: KeyboardEvent) {
		if (e.key !== 'd' && e.key !== 'D') return;
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		const t = e.target as HTMLElement | null;
		if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
		toggleTheme();
	}

	// scroll fires several times a frame under Lenis; measure once per frame
	let raf = 0;
	const onScrollEvent = () => (raf ||= requestAnimationFrame(onScroll));

	function onScroll() {
		raf = 0;
		const y = window.scrollY;
		const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
		progress = y / max;
		// Top bar tucks away while reading down, returns on any upward scroll.
		hidden = y > 160 && y > lastY + 2;
		if (y < lastY - 2 || y <= 160) hidden = false;
		lastY = y;
		let cur = '';
		for (const id of ids) {
			const el = document.getElementById(id);
			if (el && y + window.innerHeight * 0.4 >= el.offsetTop) cur = id;
		}
		active = cur;
	}
</script>

<svelte:window onscroll={onScrollEvent} onkeydown={onKeydown} />

<div class="progress" aria-hidden="true">
	<i style:transform={`scaleX(${progress.toFixed(4)})`}></i>
</div>

<header class="topnav" class:hidden>
	<div class="container topnav-inner">
		<a
			href="#top"
			class="logo"
			onclick={(e) => go(e, '#top')}
			aria-label="PJA / pitzzahh, back to top"
		>
			<span class="mark">PJA</span><small>/ pitzzahh</small>
		</a>
		<div class="right">
			<span class="meta clock">LGP · UTC+8</span>
			<button
				class="themebtn"
				type="button"
				onclick={toggleTheme}
				aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
			>
				<span class="knob"></span>
			</button>
		</div>
	</div>
</header>

<!-- Floating dock: centered pill on desktop, thumb-reach bottom bar on phones. -->
<nav class="dock" aria-label="Sections">
	{#each links as link (link.href)}
		<a
			href={link.href}
			class:active={active === link.href.slice(1)}
			aria-current={active === link.href.slice(1) ? 'true' : undefined}
			onclick={(e) => go(e, link.href)}
		>
			{link.label}
		</a>
	{/each}
</nav>

<style>
	.progress {
		position: fixed;
		inset: 0 0 auto 0;
		height: 2px;
		z-index: 60;
		pointer-events: none;
	}
	.progress i {
		display: block;
		height: 100%;
		background: var(--accent);
		transform-origin: 0 50%;
	}
	.topnav {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: 50;
		transition: transform 0.5s var(--ease-out);
	}
	.topnav.hidden {
		transform: translateY(-110%);
	}
	.topnav-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-block: 18px;
	}
	.logo {
		display: inline-flex;
		align-items: baseline;
		gap: 8px;
	}
	.mark {
		font-family: var(--font-display);
		font-weight: 800;
		font-size: 19px;
		letter-spacing: -0.04em;
	}
	.logo small {
		font-family: var(--font-mono);
		color: var(--muted);
		font-size: 11px;
		letter-spacing: 0.04em;
	}
	.right {
		display: flex;
		align-items: center;
		gap: 18px;
	}
	.themebtn {
		position: relative;
		width: 46px;
		height: 26px;
		padding: 0;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--nav-veil);
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);
		transition: border-color 0.2s ease;
	}
	.themebtn:hover {
		border-color: var(--fg);
	}
	.knob {
		position: absolute;
		top: 3px;
		left: 3px;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: var(--fg);
		transition: transform 0.45s var(--ease-out);
	}
	/* dark: crescent via inset shadow; light: solid sun shifted right */
	:global(html[data-theme='dark']) .knob {
		background: transparent;
		box-shadow: inset -5px -2px 0 0 var(--fg);
	}
	:global(html[data-theme='light']) .knob {
		transform: translateX(20px);
		background: var(--accent);
	}

	.dock {
		position: fixed;
		z-index: 55;
		left: 50%;
		bottom: 22px;
		transform: translateX(-50%);
		display: flex;
		gap: 2px;
		padding: 5px;
		border-radius: 999px;
		background: var(--nav-veil);
		border: 1px solid var(--border);
		backdrop-filter: blur(16px) saturate(140%);
		-webkit-backdrop-filter: blur(16px) saturate(140%);
		box-shadow: 0 10px 40px -12px rgb(0 0 0 / 0.35);
	}
	.dock a {
		font-family: var(--font-mono);
		font-size: 12px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--muted);
		padding: 9px 16px;
		border-radius: 999px;
		transition:
			color 0.2s ease,
			background 0.3s var(--ease-out);
	}
	.dock a:hover {
		color: var(--fg);
	}
	.dock a.active {
		color: var(--bg);
		background: var(--fg);
	}
	@media (max-width: 640px) {
		.clock {
			display: none;
		}
		.dock {
			left: 12px;
			right: 12px;
			bottom: max(12px, env(safe-area-inset-bottom));
			transform: none;
			justify-content: space-between;
		}
		.dock a {
			flex: 1;
			text-align: center;
			padding: 11px 0;
		}
	}
</style>
