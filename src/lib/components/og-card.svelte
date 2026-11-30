<svelte:options css="injected" />

<script module lang="ts">
	type OgCardType = {
		title: string;
		subtitle: string;
	};
</script>

<script lang="ts">
	import { personalInfo } from '#lib/data.js';
	import site from '#lib/site.js';
	import { contours, seedOf } from '#lib/contour.js';

	let { title, subtitle }: OgCardType = $props();

	// Same split as the hero: last word drops to a right-aligned second line.
	const words = $derived(title.split(' '));
	const first = $derived(words.slice(0, -1).join(' '));
	const last = $derived(words.at(-1) ?? '');
	const host = site.url.replace(/^https?:\/\//, '');
	const rings = contours(seedOf('mayon'), 12, 28, 28, 38);
</script>

<!-- Satori (OG renderer) is flex-only: every element with several children needs display:flex. -->
<div class="card" role="img" aria-label="{title} — {subtitle}">
	<svg class="map" width="900" height="900" viewBox="0 0 1000 1000" fill="none">
		{#each rings as d, i (i)}
			<path {d} stroke="#21403f" stroke-width={i % 4 === 3 ? 2.4 : 1.3} />
		{/each}
		<path d="M500 486l9 15h-18z" fill="#f97c3d" />
	</svg>
	<div class="bar"></div>

	<div class="content">
		<header class="top">
			<div class="brand">
				<span class="mark">PJA</span>
				<span class="mono dim">/ {personalInfo.handle}</span>
			</div>
			<div class="contact" role="heading" aria-level="1">
				<span class="mono dim">Say hello</span>
				<span class="mono">{personalInfo.email.replace('mailto:', '')}</span>
			</div>
		</header>

		<h1 class="name">
			{#if first}<span class="l1">{first} </span>{/if}
			<span class="l2"><span class="it">{last}</span><span class="stop">.</span></span>
		</h1>

		<footer class="bottom">
			<div class="col">
				<span class="role">From schema to pixel.</span>
				<p class="sub">{subtitle}</p>
			</div>
			<div class="col right">
				<div class="pill">
					<span class="dot"></span>
					<span class="mono">Open to new work</span>
				</div>
				<span class="mono accent">{host}</span>
			</div>
		</footer>
	</div>
</div>

<style>
	:global(html),
	:global(body) {
		margin: 0;
		padding: 0;
	}

	/* Hard-coded Contour dark tokens from layout.css (Satori has no CSS vars or oklch). */
	.card {
		position: relative;
		width: 1200px;
		height: 630px;
		display: flex;
		background-color: #051212;
		color: #eeebe1;
		font-family: Inter;
		overflow: hidden;
	}
	.map {
		position: absolute;
		left: 520px;
		top: -170px;
	}
	.bar {
		position: absolute;
		top: 0;
		left: 0;
		width: 1200px;
		height: 6px;
		background-color: #f97c3d;
	}
	.content {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		width: 1200px;
		height: 630px;
		padding: 52px 64px 54px;
	}
	.top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.brand {
		display: flex;
		align-items: baseline;
	}
	.mark {
		font-family: 'Instrument Serif';
		font-size: 36px;
		letter-spacing: -0.02em;
		margin-right: 12px;
	}
	.mono {
		font-family: 'JetBrains Mono';
		font-size: 17px;
		letter-spacing: 0.04em;
	}
	.dim {
		color: #99a9a3;
	}
	.accent {
		color: #f97c3d;
	}
	.contact {
		display: flex;
		align-items: center;
	}
	.contact .dim {
		text-transform: uppercase;
		margin-right: 14px;
	}
	.name {
		display: flex;
		flex-direction: column;
		margin: 0 0 0 -6px;
		font-family: 'Instrument Serif';
		font-size: 176px;
		font-weight: 400;
		line-height: 0.82;
		letter-spacing: -0.04em;
	}
	.l1 {
		display: flex;
	}
	.l2 {
		display: flex;
		justify-content: flex-end;
	}
	.it {
		font-style: italic;
	}
	.stop {
		color: #f97c3d;
	}
	.bottom {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		border-top: 1px solid #21403f;
		padding-top: 24px;
	}
	.col {
		display: flex;
		flex-direction: column;
	}
	.right {
		align-items: flex-end;
	}
	.role {
		font-family: 'Instrument Serif';
		font-style: italic;
		font-size: 50px;
		line-height: 1;
		letter-spacing: -0.02em;
	}
	.sub {
		margin: 12px 0 0;
		max-width: 600px;
		font-size: 20px;
		line-height: 1.4;
		color: #99a9a3;
	}
	.pill {
		display: flex;
		align-items: center;
		border: 1px solid #21403f;
		border-radius: 999px;
		padding: 9px 18px 9px 14px;
		margin-bottom: 16px;
	}
	.pill .mono {
		font-size: 15px;
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}
	.dot {
		width: 10px;
		height: 10px;
		border-radius: 999px;
		background-color: #f97c3d;
		margin-right: 10px;
	}
</style>
