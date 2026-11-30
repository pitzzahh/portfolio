<script module lang="ts">
	const fmt = (d: string) =>
		new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
	function range(start: string, end?: string | null): string {
		return `${fmt(start)} → ${end ? fmt(end) : 'Now'}`;
	}
	const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
</script>

<script lang="ts">
	import { experiences } from '#lib/data.js';
	import { progress, reveal } from '#lib/hooks/actions.js';

	const count = words[experiences.length] ?? String(experiences.length);
</script>

<section class="section" id="exp">
	<div class="container split">
		<div class="sticky">
			<p class="label" use:reveal><b>03</b> · Logbook</p>
			<h2 class="big" use:reveal={80}>
				{count}<br /><em class="it">{experiences.length === 1 ? 'stop' : 'stops'}</em> so far.
			</h2>
			<p class="lead" use:reveal={140}>
				Part-time, an apprenticeship, internships. Every one of them changed how I write code.
			</p>
		</div>
		<div class="trail" use:progress>
			<span class="rail" aria-hidden="true"><i></i><b></b></span>
			<ol class="xplist">
				{#each experiences as exp, i (exp.company + exp.start)}
					<li class="xp" use:reveal={i * 70}>
						<div class="xhead">
							<span class="label num">Stop {String(i + 1).padStart(2, '0')}</span>
							<span class="label num when">{range(exp.start, exp.end)}</span>
						</div>
						<h3 class="xp-role">{exp.role}</h3>
						<p class="xp-co">
							{#if exp.url}
								<a href={exp.url} target="_blank" rel="noopener noreferrer">{exp.company} ↗</a>
							{:else}
								{exp.company}
							{/if}
							<span class="type">{exp.type}</span>
						</p>
						{#if exp.location}<p class="loc">{exp.location}</p>{/if}
						{#if exp.skills?.length}
							<p class="xp-skills">{exp.skills.join(' · ')}</p>
						{/if}
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>

<style>
	.split {
		display: grid;
		grid-template-columns: 1fr 1.6fr;
		gap: var(--gap-xl);
		align-items: start;
	}
	.sticky {
		position: sticky;
		top: 120px;
	}
	.big {
		font-size: clamp(76px, 10vw, 168px);
		letter-spacing: -0.04em;
		line-height: 0.84;
		margin: 18px 0 26px;
	}
	.trail {
		--p: 1;
		position: relative;
		padding-left: 40px;
	}
	.xplist {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	/* dashed trail; the walked part turns solid lava and a marker leads the way */
	.rail {
		--walk: clamp(0, calc(var(--p) * 1.6 - 0.2), 1);
		position: absolute;
		left: 6px;
		top: 0;
		bottom: 0;
		width: 1px;
		background: repeating-linear-gradient(to bottom, var(--muted) 0 4px, transparent 4px 9px);
	}
	.rail i {
		position: absolute;
		inset: 0;
		background: var(--accent);
		transform: scaleY(var(--walk));
		transform-origin: 50% 0;
	}
	/* full-height carrier so the translate percentage is the rail's height; the dot rides its top */
	.rail b {
		position: absolute;
		inset: 0;
		transform: translateY(calc(var(--walk) * 100%));
	}
	.rail b::before {
		content: '';
		position: absolute;
		left: -5px;
		top: -5px;
		width: 11px;
		height: 11px;
		border-radius: 50%;
		background: var(--bg);
		border: 2px solid var(--accent);
	}
	.xp {
		padding: 30px 0;
		border-bottom: 1px solid var(--border);
	}
	.xp:first-of-type {
		padding-top: 0;
	}
	.xhead {
		display: flex;
		justify-content: space-between;
		gap: 8px 20px;
		flex-wrap: wrap;
	}
	.when {
		color: var(--fg);
		white-space: nowrap;
	}
	.xp-role {
		margin: 12px 0 0;
		font-size: clamp(34px, 3.6vw, 54px);
		letter-spacing: -0.03em;
		line-height: 0.98;
	}
	.xp-co {
		margin: 12px 0 0;
		font-size: 15px;
		font-weight: 600;
		display: flex;
		flex-wrap: wrap;
		gap: 6px 12px;
		align-items: center;
	}
	.xp-co a {
		background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
		transition:
			background-size 0.4s var(--ease-out),
			color 0.2s;
	}
	.xp-co a:hover {
		background-size: 100% 1px;
		color: var(--accent);
	}
	.type {
		font-family: var(--font-mono);
		font-size: 11px;
		font-weight: 400;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--accent-soft);
		color: var(--accent);
	}
	.loc {
		margin: 6px 0 0;
		font-size: 14px;
		color: var(--muted);
	}
	.xp-skills {
		margin: 12px 0 0;
		color: var(--muted);
		font-size: 12.5px;
		font-family: var(--font-mono);
	}
	@media (max-width: 920px) {
		.split {
			grid-template-columns: 1fr;
		}
		.sticky {
			position: static;
		}
		.trail {
			padding-left: 30px;
		}
	}
</style>
