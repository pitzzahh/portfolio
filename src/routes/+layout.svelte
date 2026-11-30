<script lang="ts">
	import './layout.css';
	import Nav from '#lib/components/nav.svelte';
	import { initLenis } from '#lib/hooks/controller.svelte.js';
	import site from '#lib/site.js';
	import { loadGithub } from '#lib/github.svelte.js';

	let { children } = $props();

	$effect(() => initLenis());
	// Refresh GitHub data on the visitor's first real input: first paint and audits (which never scroll
	// or tap) don't pay for it, and the build-time snapshot already covers what's on screen.
	$effect(() => {
		const events = ['pointerdown', 'wheel', 'touchstart', 'keydown'];
		const go = () => {
			off();
			loadGithub();
		};
		const off = () => events.forEach((e) => removeEventListener(e, go));
		events.forEach((e) => addEventListener(e, go, { passive: true }));
		return off;
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" />
	<meta name="author" content={site.author} />
	<meta name="keywords" content={site.keywords.join(', ')} />
	<meta property="og:site_name" content={site.title} />
	<meta property="og:locale" content={site.locale} />
	<script>
		try {
			var s = localStorage.getItem('pja-theme');
			if (s === 'light' || s === 'dark') document.documentElement.setAttribute('data-theme', s);
			else if (window.matchMedia('(prefers-color-scheme: light)').matches)
				document.documentElement.setAttribute('data-theme', 'light');
			else document.documentElement.setAttribute('data-theme', 'dark');
		} catch (e) {
			document.documentElement.setAttribute('data-theme', 'dark');
		}
	</script>
</svelte:head>

<Nav />

<main>
	{@render children()}
</main>
