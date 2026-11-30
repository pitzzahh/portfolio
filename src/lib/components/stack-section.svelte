<script lang="ts">
	import { skills } from '#lib/data.js';
	import type { Skill } from '#lib/types.js';
	import { reveal } from '#lib/hooks/actions.js';

	const years = new Date().getFullYear() - 2020;

	const layers = [
		{
			depth: 'Bedrock',
			title: 'Languages',
			lede: 'Java taught me structure. TypeScript keeps me honest. C# when the job asks for it.',
			cats: ['language'] as Skill['category'][]
		},
		{
			depth: 'Framework',
			title: 'Frameworks',
			lede: 'SvelteKit for the web, Tauri for the desktop, Spring Boot and Hono behind them.',
			cats: ['framework'] as Skill['category'][]
		},
		{
			depth: 'Surface',
			title: 'Data & infra',
			lede: 'Edge-first on Cloudflare, AWS when it calls for it, and whichever ORM suits the language minding the schema.',
			cats: ['database', 'tool'] as Skill['category'][]
		}
	].map((l, i) => ({
		...l,
		tags: skills.filter((s) => l.cats.includes(s.category)).slice(0, 10),
		// a sediment line across the top of each layer, a little rougher the higher it sits
		wave: Array.from({ length: 61 }, (_, x) => {
			const y = 20 + Math.sin(x * (0.28 + i * 0.1) + i) * (6 + i * 3);
			return `${x ? 'L' : 'M'}${x * 20} ${y.toFixed(1)}`;
		}).join('')
	}));
</script>

<section class="section stack" id="stack">
	<div class="container">
		<div class="sec-head" use:reveal>
			<p class="label">
				<span><b>02</b> · Strata</span><span class="num">{layers.length} layers</span>
			</p>
			<h2 class="h2">What it's <em>made of</em></h2>
			<p class="lead side">
				Three layers laid down over {years} years. The deeper it sits, the longer I've leaned on it.
			</p>
		</div>

		<ol class="strata">
			{#each layers as l, i (l.title)}
				<li class="layer" style:--i={i}>
					<svg class="wave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
						<path d={l.wave} />
					</svg>
					<span class="ghost" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
					<div class="layer-body">
						<div>
							<p class="label num">Layer {String(i + 1).padStart(2, '0')} · {l.depth}</p>
							<h3>{l.title}</h3>
							<p class="lede">{l.lede}</p>
						</div>
						<ul class="tags">
							{#each l.tags as skill (skill.name)}
								<li>{skill.name}</li>
							{/each}
						</ul>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.side {
		max-width: 34ch;
		font-size: 15px;
	}
	.strata {
		list-style: none;
		margin: 0;
		padding: 0 0 8vh;
		display: grid;
		gap: 10vh;
	}
	/* Each layer pins a little lower than the last, so they settle on top of each other like sediment. */
	.layer {
		position: sticky;
		top: calc(84px + var(--i) * 64px);
		border-radius: var(--radius-lg);
		corner-shape: squircle;
		overflow: hidden;
		min-height: min(46svh, 400px);
		display: flex;
		flex-direction: column;
		box-shadow: 0 -18px 40px -24px rgb(0 0 0 / 0.45);
	}
	.layer:nth-child(1) {
		background: var(--fg);
		color: var(--bg);
	}
	.layer:nth-child(2) {
		background: var(--accent);
		color: var(--accent-ink);
	}
	.layer:nth-child(3) {
		background: var(--surface);
		color: var(--fg);
		border: 1px solid var(--border);
	}
	.wave {
		width: 100%;
		height: 40px;
		fill: none;
		stroke: currentColor;
		stroke-opacity: 0.4;
		stroke-width: 1.2;
	}
	.wave path {
		vector-effect: non-scaling-stroke;
	}
	/* big outlined layer number, the way a survey sheet labels its strata */
	.ghost {
		position: absolute;
		top: 30px;
		right: clamp(18px, 3vw, 40px);
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(110px, 16vw, 240px);
		line-height: 0.8;
		color: transparent;
		-webkit-text-stroke: 1px currentColor;
		opacity: 0.35;
		pointer-events: none;
	}
	.layer-body {
		position: relative;
		flex: 1;
		display: grid;
		grid-template-columns: 1.1fr 1fr;
		gap: var(--gap-lg) var(--gap-xl);
		align-items: end;
		padding: 8px clamp(22px, 3vw, 44px) clamp(26px, 3vw, 44px);
	}
	.layer .label {
		color: inherit;
		opacity: 0.75;
	}
	/* lava layer: faded text drops under 4.5:1, so keep it solid */
	.layer:nth-child(2) .label,
	.layer:nth-child(2) .lede {
		opacity: 1;
	}
	h3 {
		margin: 14px 0 12px;
		font-size: clamp(52px, 7vw, 112px);
		line-height: 0.9;
		letter-spacing: -0.035em;
	}
	.lede {
		margin: 0;
		max-width: 38ch;
		font-size: 15px;
		opacity: 0.82;
	}
	.tags {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		justify-content: flex-end;
	}
	.tags li {
		padding: 7px 14px;
		border: 1px solid color-mix(in oklch, currentColor 35%, transparent);
		border-radius: 999px;
		font-size: 13px;
		transition:
			background 0.2s,
			color 0.2s;
	}
	.layer:nth-child(1) .tags li:hover {
		color: var(--fg);
		background: var(--bg);
	}
	.layer:nth-child(2) .tags li:hover {
		color: var(--accent);
		background: var(--accent-ink);
	}
	.layer:nth-child(3) .tags li:hover {
		color: var(--bg);
		background: var(--fg);
	}
	@media (max-width: 820px) {
		.side {
			grid-column: 1 / -1;
		}
		.layer {
			top: calc(70px + var(--i) * 46px);
			min-height: 0;
		}
		/* big outlined layer number, the way a survey sheet labels its strata */
		.ghost {
			position: absolute;
			top: 30px;
			right: clamp(18px, 3vw, 40px);
			font-family: var(--font-display);
			font-style: italic;
			font-size: clamp(110px, 16vw, 240px);
			line-height: 0.8;
			color: transparent;
			-webkit-text-stroke: 1px currentColor;
			opacity: 0.35;
			pointer-events: none;
		}
		.layer-body {
			position: relative;
			grid-template-columns: 1fr;
		}
		.tags {
			justify-content: flex-start;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.layer {
			position: static;
		}
	}
</style>
