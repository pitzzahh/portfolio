<script lang="ts">
	import { personalInfo } from '#lib/data.js';
	import { magnetic, progress, reveal } from '#lib/hooks/actions.js';
	import { contours, seedOf } from '#lib/contour.js';

	const parts = personalInfo.name.split(' ');
	const last = parts.pop() ?? '';
	const first = parts.join(' ');

	// Twelve rings in three depth layers; outer layers spread faster on scroll, so the map opens up.
	const rings = contours(seedOf('mayon'), 12, 28, 28, 38);
	const layers = [rings.slice(0, 4), rings.slice(4, 8), rings.slice(8)];
</script>

<section class="hero" id="top" use:progress={'exit'}>
	<div class="map" aria-hidden="true">
		{#each layers as layer, k (k)}
			<svg class="layer" style:--k={k} viewBox="0 0 1000 1000" fill="none">
				{#each layer as d, i (i)}
					<path {d} class:index={i === 3} />
				{/each}
				{#if k === 0}
					<path class="peak" d="M500 486l9 15h-18z" />
					<text x="516" y="500">2463</text>
				{/if}
			</svg>
		{/each}
	</div>

	<div class="container hero-inner">
		<div class="toprow">
			<p class="pill" use:reveal><span class="dot"></span>Open to new work</p>
			<p class="label" use:reveal={60}>Base camp · Legazpi, PH</p>
		</div>

		<h1 aria-label={personalInfo.name}>
			<span class="mask l1"><span>{first}</span></span>
			<span class="mask l2"><span><em>{last}</em><i class="stop">.</i></span></span>
		</h1>

		<div class="hero-sub">
			<p class="role" use:reveal={120}>From schema<br />to <em class="it">pixel.</em></p>
			<div class="blurb">
				<p use:reveal={180}>
					Full-stack developer since 2020. SvelteKit up front, Java and Spring Boot underneath,
					Tauri on the desktop. I sweat the parts nobody screenshots: the types, the tests, the API
					that reads like a sentence.
				</p>
				<div class="hero-cta" use:reveal={240}>
					<a class="btn btn-primary" use:magnetic href="#contact">Plan a project</a>
					<a
						class="btn btn-secondary"
						href="https://github.com/pitzzahh"
						target="_blank"
						rel="noopener"
					>
						GitHub ↗
					</a>
				</div>
			</div>
		</div>

		<div class="scrollcue label" aria-hidden="true">
			<span class="track"><i></i></span>Scroll to climb
		</div>
	</div>
</section>

<style>
	.hero {
		--p: 0;
		min-height: 100svh;
		display: flex;
		align-items: flex-end;
		padding: 6.5rem 0 6.5rem;
		overflow: clip;
		position: relative;
	}

	.map {
		position: absolute;
		z-index: -1;
		width: min(135vh, 125vw);
		aspect-ratio: 1;
		left: 80%;
		top: 30%;
		translate: -50% -50%;
		opacity: calc(1 - var(--p) * 0.9);
		animation: drift 160s linear infinite;
	}
	.layer {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
		stroke: var(--line);
		stroke-width: 1.3;
		transform: scale(calc(1 + var(--p) * (0.25 + var(--k) * 0.45)));
		will-change: transform;
	}
	.layer path {
		vector-effect: non-scaling-stroke;
	}
	.layer .index {
		stroke-width: 2.4;
	}
	.layer .peak {
		fill: var(--accent);
		stroke: none;
	}
	.layer text {
		font-family: var(--font-mono);
		font-size: 13px;
		letter-spacing: 0.06em;
		fill: var(--muted);
		stroke: none;
	}
	@keyframes drift {
		to {
			rotate: 360deg;
		}
	}

	.hero-inner {
		width: 100%;
		/* whole block drifts down and fades as it scrolls away */
		transform: translate3d(0, calc(var(--p) * 18vh), 0);
		opacity: calc(1 - var(--p) * 1.3);
		will-change: transform, opacity;
	}
	.toprow {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		flex-wrap: wrap;
	}
	.toprow p {
		margin: 0;
	}
	h1 {
		font-size: min(var(--fs-h1), 22svh);
		line-height: 0.8;
		letter-spacing: -0.04em;
		margin: clamp(24px, 4vh, 48px) 0 clamp(24px, 3.5vh, 40px);
		margin-left: -0.04em;
		white-space: nowrap;
	}
	/* the two name lines slide apart on scroll */
	.l1 > span {
		translate: calc(var(--p) * -22vw) 0;
	}
	.l2 {
		text-align: right;
	}
	.l2 > span {
		translate: calc(var(--p) * 22vw) 0;
	}
	.mask > span {
		display: inline-block;
		transform: translateY(110%) rotate(3deg);
		transform-origin: 0 100%;
		animation: rise 1.3s var(--ease-out) forwards;
	}
	.l2 > span {
		animation-delay: 0.12s;
	}
	h1 em {
		font-style: italic;
	}
	.stop {
		font-style: normal;
		color: var(--accent);
	}
	@keyframes rise {
		to {
			transform: none;
		}
	}

	.hero-sub {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--gap-xl);
		align-items: end;
		border-top: 1px solid var(--fg);
		padding-top: 24px;
	}
	.role {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(36px, 4.4vw, 68px);
		line-height: 0.95;
		letter-spacing: -0.02em;
	}
	.blurb p {
		margin: 0;
		color: var(--muted);
		font-size: var(--fs-lead);
		line-height: 1.6;
		max-width: 48ch;
	}
	.hero-cta {
		display: flex;
		gap: var(--gap-sm);
		margin-top: 26px;
		flex-wrap: wrap;
	}

	.scrollcue {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: 28px;
	}
	.track {
		width: 64px;
		height: 1px;
		background: var(--border);
		position: relative;
		overflow: hidden;
	}
	.track i {
		position: absolute;
		inset: 0;
		background: var(--accent);
		animation: cue 1.8s var(--ease-cue) infinite;
	}
	@keyframes cue {
		0% {
			transform: scaleX(0);
			transform-origin: 0 50%;
		}
		55% {
			transform: scaleX(1);
			transform-origin: 0 50%;
		}
		56% {
			transform-origin: 100% 50%;
		}
		100% {
			transform: scaleX(0);
			transform-origin: 100% 50%;
		}
	}

	@media (max-width: 820px) {
		.map {
			width: 170vw;
			left: 62%;
			top: 34%;
		}
		.hero-sub {
			grid-template-columns: 1fr;
			gap: var(--gap-md);
		}
		.scrollcue {
			display: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.mask > span {
			transform: none;
			animation: none;
		}
		.map {
			animation: none;
		}
	}
</style>
