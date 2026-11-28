<script lang="ts">
	import { personalInfo } from '#lib/data.js';
	import { magnetic, progress, reveal } from '#lib/hooks/actions.js';

	const parts = personalInfo.name.split(' ');
	const last = parts.pop() ?? '';
	const first = parts.join(' ');
</script>

<section class="hero" id="top" use:progress={'exit'}>
	<div class="container hero-inner">
		<div class="toprow">
			<p class="pill" use:reveal><span class="dot"></span>Available for work · Bicol, PH</p>
			<p class="meta coords" use:reveal={80}>13.14°N 123.74°E</p>
		</div>

		<h1 aria-label={personalInfo.name}>
			<span class="mask l1"><span>{first}</span></span>
			<span class="mask l2"><span>{last}<i class="stop">.</i></span></span>
		</h1>

		<div class="hero-sub">
			<p class="role" use:reveal={120}>
				<span class="serif">Full-stack developer.</span>
			</p>
			<div class="blurb">
				<p use:reveal={180}>
					Since 2020 across Java, modern frontend stacks, and desktop tooling. Security,
					maintainability, clear APIs, shipped value.
				</p>
				<div class="hero-cta" use:reveal={240}>
					<a class="btn btn-primary" use:magnetic href="#contact">Start a project</a>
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

		<div class="scrollcue meta" aria-hidden="true"><span class="track"><i></i></span>Scroll</div>
	</div>
</section>

<style>
	.hero {
		--p: 0;
		min-height: 100svh;
		display: flex;
		align-items: flex-end;
		padding: 7.5rem 0 3.5rem;
		overflow: clip;
		position: relative;
	}
	.hero-inner {
		width: 100%;
		/* whole block drifts up and fades as it scrolls away */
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
		font-size: var(--fs-h1);
		line-height: 0.84;
		letter-spacing: -0.06em;
		font-weight: 800;
		text-transform: uppercase;
		margin: clamp(28px, 5vw, 56px) 0 clamp(24px, 3vw, 40px);
		margin-left: -0.05em;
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
		transform: translateY(110%) rotate(4deg);
		transform-origin: 0 100%;
		animation: rise 1.2s var(--ease-out) forwards;
	}
	.l2 > span {
		animation-delay: 0.1s;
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
		border-top: 1px solid var(--border);
		padding-top: 24px;
	}
	.role {
		margin: 0;
		font-size: clamp(28px, 3.6vw, 52px);
		line-height: 1;
	}
	.blurb p {
		margin: 0;
		color: var(--muted);
		font-size: var(--fs-lead);
		line-height: 1.6;
		max-width: 46ch;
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
		margin-top: 48px;
		text-transform: uppercase;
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
		background: var(--fg);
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
		.hero-sub {
			grid-template-columns: 1fr;
			gap: var(--gap-md);
		}
		.coords {
			display: none;
		}
		.scrollcue {
			display: none;
		}
		.hero {
			padding-bottom: 6.5rem; /* clear the bottom dock */
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.mask > span {
			transform: none;
			animation: none;
		}
	}
</style>
