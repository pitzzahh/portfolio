<script lang="ts">
	import { experiences, personalInfo } from '#lib/data.js';
	import { progress, reveal } from '#lib/hooks/actions.js';
	import { gh } from '#lib/github.svelte.js';

	// build-time count from +page.server.ts; the client refresh in `gh` wins once loaded
	let { repoCount = null }: { repoCount?: number | null } = $props();
	const repos = $derived(gh.repos ?? repoCount);

	const years = new Date().getFullYear() - 2020;
	const statement =
		'I like software that outlives the sprint it shipped in: honest types, boring deploys, and interfaces that stay quiet under your hands.';
	const words = statement.split(' ');
</script>

<section class="section" id="about">
	<div class="container">
		<div class="sec-head" use:reveal>
			<p class="label"><span><b>04</b> · Bearings</span><span>Legazpi · PH</span></p>
			<h2 class="h2">Get your <em>bearings</em></h2>
		</div>

		<p class="manifesto" use:progress style:--n={words.length}>
			{#each words as w, i (i)}<span style:--i={i}>{`${w} `}</span>{/each}
		</p>

		<div class="about-grid">
			<div class="bio" use:reveal={80}>
				<p>
					I'm <strong>{personalInfo.name}</strong>, <strong>@{personalInfo.handle}</strong> on most of
					the internet, working out of Legazpi at the foot of Mayon.
				</p>
				<p>
					Most days it's <strong>TypeScript and SvelteKit</strong> up front,
					<strong>Java and Spring Boot</strong>
					underneath, and <strong>Tauri</strong> when the job needs a desktop.
				</p>
				<p>
					I build in the open on GitHub, and I like a stubborn production bug a little more than I
					should.
				</p>
			</div>
			<dl class="stats">
				<div class="stat" use:reveal={120}>
					<dt>repositories, all in the open</dt>
					<dd class="num">{repos ?? 98}<span class="u">{repos ? '' : '+'}</span></dd>
				</div>
				<div class="stat" use:reveal={180}>
					<dt>years writing code, since 2020</dt>
					<dd class="num">{years}<span class="u">yrs</span></dd>
				</div>
				<div class="stat" use:reveal={240}>
					<dt>roles so far, and counting</dt>
					<dd class="num">{String(experiences.length).padStart(2, '0')}</dd>
				</div>
			</dl>
		</div>
	</div>
</section>

<style>
	.manifesto {
		font-family: var(--font-display);
		font-size: clamp(36px, 5.2vw, 84px);
		line-height: 1;
		letter-spacing: -0.025em;
		margin: 0 0 clamp(48px, 7vw, 110px);
		max-width: 20ch;
	}
	/* floor 0.5 keeps unlit words at 3:1 contrast (large text) in both themes */
	/* each word lights up in turn as the paragraph crosses the viewport; no --p = fully lit */
	.manifesto span {
		opacity: clamp(0.5, calc((var(--p, 1) - 0.18) / 0.36 * var(--n) - var(--i) + 1), 1);
		transition: opacity 0.15s linear;
	}
	.about-grid {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: var(--gap-xl);
		align-items: start;
	}
	.bio p {
		color: var(--muted);
		font-size: var(--fs-lead);
		line-height: 1.7;
		margin: 0 0 18px;
		max-width: 50ch;
	}
	.bio strong {
		color: var(--fg);
		font-weight: 600;
	}
	.stats {
		margin: 0;
	}
	.stat {
		flex-direction: row-reverse;
		border-top: 1px solid var(--border);
		padding: 22px 0;
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 12px;
	}
	.stat:last-child {
		border-bottom: 1px solid var(--border);
	}
	.stat dd {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(64px, 7vw, 112px);
		letter-spacing: -0.03em;
		line-height: 0.85;
	}
	.stat dd .u {
		font-family: var(--font-mono);
		font-size: 13px;
		color: var(--accent);
		letter-spacing: 0.04em;
		margin-left: 6px;
	}
	.stat dt {
		color: var(--muted);
		font-size: 13.5px;
		max-width: 22ch;
		text-align: right;
	}
	@media (max-width: 920px) {
		.about-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
