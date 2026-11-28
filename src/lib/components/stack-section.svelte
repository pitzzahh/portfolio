<script lang="ts">
	import { skills } from '#lib/data.js';
	import type { Skill } from '#lib/types.js';
	import { marquee, reveal } from '#lib/hooks/actions.js';

	const groups = [
		{
			title: 'Languages',
			lede: 'TypeScript and Java most days.',
			cats: ['language'] as Skill['category'][]
		},
		{
			title: 'Frameworks',
			lede: 'SvelteKit for web, Tauri for desktop, Spring Boot for services.',
			cats: ['framework'] as Skill['category'][]
		},
		{
			title: 'Data & infra',
			lede: 'Cloudflare edge and AWS. Drizzle for schema and migrations.',
			cats: ['database', 'tool'] as Skill['category'][]
		}
	];

	const withTags = groups.map((g) => ({
		...g,
		tags: skills.filter((s) => g.cats.includes(s.category)).slice(0, 7)
	}));

	const names = skills.map((s) => s.name);
	const half = Math.ceil(names.length / 2);
	const rows = [names.slice(0, half), names.slice(half)];
</script>

<section class="section stack" id="stack">
	<div class="container">
		<div class="sec-head" use:reveal>
			<p class="eyebrow num">02</p>
			<h2 class="h2">Stack</h2>
			<span class="sec-index num">( {String(groups.length).padStart(2, '0')} )</span>
		</div>
	</div>

	<!-- Decorative: the real list is the groups below. Two copies per row for a seamless loop. -->
	<div class="marquees" aria-hidden="true">
		{#each rows as row, r (r)}
			<div class="mq" class:alt={r === 1}>
				<div class="mq-track" use:marquee={r === 0 ? 1 : -1}>
					{#each [0, 1] as copy (copy)}
						<span class="mq-set">
							{#each row as name (name)}
								<span class="mq-item">{name}</span><span class="mq-dot"></span>
							{/each}
						</span>
					{/each}
				</div>
			</div>
		{/each}
	</div>

	<div class="container">
		<div class="groups">
			{#each withTags as g, i (g.title)}
				<div class="group" use:reveal={i * 90}>
					<span class="gnum num">{String(i + 1).padStart(2, '0')}</span>
					<div>
						<h3>{g.title}</h3>
						<p>{g.lede}</p>
					</div>
					<div class="tagrow">
						{#each g.tags as skill (skill.name)}
							<span class="tag">{skill.name}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.marquees {
		display: grid;
		gap: 6px;
		margin-bottom: clamp(40px, 6vw, 88px);
		overflow: hidden;
	}
	.mq {
		overflow: hidden;
		white-space: nowrap;
		border-block: 1px solid var(--border);
		padding-block: 10px;
	}
	.mq.alt {
		border-top: 0;
	}
	.mq-track {
		display: inline-flex;
		will-change: transform;
	}
	.mq-set {
		display: inline-flex;
		align-items: center;
	}
	.mq-item {
		font-family: var(--font-display);
		font-size: clamp(40px, 7.5vw, 120px);
		font-weight: 800;
		letter-spacing: -0.05em;
		line-height: 1;
		text-transform: uppercase;
		padding-inline: 0.22em;
	}
	.alt .mq-item {
		font-family: var(--font-serif);
		font-style: italic;
		font-weight: 400;
		text-transform: none;
		letter-spacing: -0.03em;
		color: var(--muted);
	}
	.mq-dot {
		flex: none;
		width: clamp(10px, 1.3vw, 20px);
		aspect-ratio: 1;
		border-radius: 50%;
		background: var(--accent);
		margin-inline: 0.3em;
	}
	.alt .mq-dot {
		background: transparent;
		border: 2px solid var(--accent);
	}
	.groups {
		display: grid;
	}
	.group {
		display: grid;
		grid-template-columns: 4rem 1fr 1.3fr;
		gap: var(--gap-lg);
		align-items: start;
		padding-block: 28px;
		border-top: 1px solid var(--border);
	}
	.group:last-child {
		border-bottom: 1px solid var(--border);
	}
	.gnum {
		font-size: 12px;
		color: var(--accent);
		padding-top: 0.5em;
	}
	.group h3 {
		margin: 0 0 6px;
		font-size: clamp(24px, 2.6vw, 36px);
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1;
		text-transform: uppercase;
	}
	.group p {
		margin: 0;
		color: var(--muted);
		font-size: 14.5px;
		max-width: 36ch;
	}
	.tagrow {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		justify-content: flex-end;
	}
	.tag {
		padding: 7px 14px;
		border: 1px solid var(--border);
		border-radius: 999px;
		font-size: 13px;
		transition:
			color 0.2s,
			background 0.2s,
			border-color 0.2s;
	}
	.tag:hover {
		background: var(--fg);
		color: var(--bg);
		border-color: var(--fg);
	}
	@media (max-width: 820px) {
		.group {
			grid-template-columns: 1fr;
			gap: 14px;
		}
		.gnum {
			padding-top: 0;
		}
		.tagrow {
			justify-content: flex-start;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.mq {
			white-space: normal;
		}
		.mq-set + .mq-set {
			display: none;
		}
		.mq-set {
			flex-wrap: wrap;
		}
	}
</style>
