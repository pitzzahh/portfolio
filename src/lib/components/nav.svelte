<script lang="ts">
	import { onMount } from 'svelte';
	import { scrollTo } from '#lib/hooks/controller.svelte.js';

	// Scrolling the page is the climb: base of the hero to the summit of Mayon at the contact.
	const SUMMIT = 2463;

	const links = [
		{ label: 'Work', href: '#work' },
		{ label: 'Stack', href: '#stack' },
		{ label: 'Log', href: '#exp' },
		{ label: 'About', href: '#about' },
		{ label: 'Hello', href: '#contact' }
	];
	const ids = links.map((l) => l.href.slice(1));

	let progress = $state(0);
	let active = $state('');
	let hidden = $state(false);
	let theme = $state<'light' | 'dark'>('dark');
	let clock = $state('--:--');
	let lastY = 0;

	const alt = $derived(Math.round(progress * SUMMIT));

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

		const fmt = new Intl.DateTimeFormat('en-GB', {
			hour: '2-digit',
			minute: '2-digit',
			hour12: false,
			timeZone: 'Asia/Manila'
		});
		const tick = () => (clock = fmt.format(new Date()));
		tick();
		const id = setInterval(tick, 15_000);
		return () => clearInterval(id);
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
		progress = Math.min(1, y / max);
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
			<span class="label clock"><span class="num">{clock}</span> in Legazpi</span>
			<span class="label alt-mobile num" aria-hidden="true">
				▲ {String(alt).padStart(4, '0')} m
			</span>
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

<!-- Altimeter: the scroll progress, read as height gained on the way up. -->
<div class="alti" aria-hidden="true" style:--p={progress.toFixed(4)}>
	<span class="label num">{SUMMIT}</span>
	<div class="rail">
		<i class="fill"></i>
		<span class="marker num"><b></b>{String(alt).padStart(4, '0')}</span>
	</div>
	<span class="label num">0 m</span>
</div>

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
		font-size: 28px;
		line-height: 1;
		letter-spacing: -0.02em;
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
	.clock .num {
		color: var(--fg);
	}
	.alt-mobile {
		display: none;
		color: var(--fg);
	}
	.themebtn {
		position: relative;
		width: 46px;
		height: 26px;
		padding: 0;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--veil);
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
	/* dark: crescent via inset shadow; light: lava sun shifted right */
	:global(html[data-theme='dark']) .knob {
		background: transparent;
		box-shadow: inset -5px -2px 0 0 var(--fg);
	}
	:global(html[data-theme='light']) .knob {
		transform: translateX(20px);
		background: var(--accent);
	}

	.alti {
		--h: 42vh;
		position: fixed;
		z-index: 40;
		left: 18px;
		top: 50%;
		transform: translateY(-50%);
		flex-direction: column;
		align-items: flex-start;
		display: flex;
		gap: 10px;
		pointer-events: none;
	}
	.alti > .label {
		font-size: 10px;
		letter-spacing: 0.08em;
	}
	.rail {
		position: relative;
		width: 9px;
		height: var(--h);
		/* ruler ticks every tenth, major tick at the ends */
		background:
			repeating-linear-gradient(to top, var(--muted) 0 1px, transparent 1px calc(var(--h) / 10)) 0
				0 / 5px 100% no-repeat,
			linear-gradient(var(--border), var(--border)) 0 0 / 1px 100% no-repeat;
	}
	.fill {
		position: absolute;
		left: 0;
		bottom: 0;
		width: 1px;
		height: 100%;
		background: var(--accent);
		transform: scaleY(var(--p));
		transform-origin: 50% 100%;
	}
	.marker {
		position: absolute;
		left: -3px;
		bottom: -4px;
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 10.5px;
		color: var(--fg);
		translate: 0 calc(var(--p) * var(--h) * -1);
		white-space: nowrap;
	}
	.marker b {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--accent);
		box-shadow: 0 0 0 3px var(--bg);
	}
	/* phones and tablets: bare ruler hugging the edge (the readout lives in the top bar) */
	@media (max-width: 1179px) {
		.alti {
			left: 5px;
		}
		.alti > .label {
			display: none;
		}
	}
	/* readout needs the margin outside the container; narrower screens get the bare ruler */
	@media (max-width: 1439px) {
		.marker {
			font-size: 0;
			gap: 0;
		}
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
		background: var(--veil);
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
		.alt-mobile {
			display: inline;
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
			font-size: 11px;
			letter-spacing: 0.04em;
		}
	}
</style>
