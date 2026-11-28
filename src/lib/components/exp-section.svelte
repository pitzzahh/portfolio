<script module lang="ts">
	const fmt = (d: string) =>
		new Date(d).toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
	function range(start: string, end?: string | null): string {
		return `${fmt(start)} to ${end ? fmt(end) : 'Present'}`;
	}
</script>

<script lang="ts">
	import { experiences } from '#lib/data.js';
	import { progress, reveal } from '#lib/hooks/actions.js';
</script>

<section class="section" id="exp">
	<div class="container split">
		<div class="sticky">
			<p class="eyebrow num" use:reveal>03 · Experience</p>
			<div class="big" use:reveal={80}>Four<br /><em class="serif">roles.</em></div>
			<p class="lead" use:reveal={140}>Part time, apprenticeship, and internships.</p>
		</div>
		<div class="timeline" use:progress>
			<span class="rail" aria-hidden="true"><i></i></span>
			<ol class="xplist">
				{#each experiences as exp, i (exp.company + exp.start)}
					<li class="xp" use:reveal={i * 70}>
						<span class="xnum num">{String(i + 1).padStart(2, '0')}</span>
						<div class="xbody">
							<div class="xhead">
								<h3 class="xp-role">{exp.role}</h3>
								<span class="meta num when">{range(exp.start, exp.end)}</span>
							</div>
							<p class="xp-co">
								{#if exp.url}
									<a href={exp.url} target="_blank" rel="noopener noreferrer">{exp.company}</a>
								{:else}
									{exp.company}
								{/if}
								<span class="type">{exp.type}</span>
							</p>
							{#if exp.location}<p class="meta loc">{exp.location}</p>{/if}
							{#if exp.skills?.length}
								<p class="xp-skills">{exp.skills.join(' · ')}</p>
							{/if}
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>

<style>
	.split {
		display: grid;
		grid-template-columns: 1fr 1.7fr;
		gap: var(--gap-xl);
		align-items: start;
	}
	.sticky {
		position: sticky;
		top: 120px;
	}
	.big {
		font-family: var(--font-display);
		font-size: clamp(64px, 9vw, 150px);
		font-weight: 800;
		letter-spacing: -0.06em;
		line-height: 0.86;
		text-transform: uppercase;
		margin: 10px 0 22px;
	}
	.big em {
		color: var(--accent);
	}
	.timeline {
		--p: 1;
		position: relative;
		padding-left: 28px;
	}
	.xplist {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	/* progress rail fills as the list scrolls through */
	.rail {
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 1px;
		background: var(--border);
	}
	.rail i {
		position: absolute;
		inset: 0;
		background: var(--accent);
		transform: scaleY(clamp(0, calc(var(--p) * 1.6 - 0.2), 1));
		transform-origin: 50% 0;
	}
	.xp {
		display: grid;
		grid-template-columns: 3rem 1fr;
		gap: 12px;
		padding: 30px 0;
		border-bottom: 1px solid var(--border);
	}
	.xp:first-of-type {
		padding-top: 0;
	}
	.xnum {
		font-size: 12px;
		color: var(--muted);
		padding-top: 0.6em;
	}
	.xhead {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 8px 20px;
		flex-wrap: wrap;
	}
	.xp-role {
		margin: 0;
		font-size: clamp(24px, 2.8vw, 38px);
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1.02;
	}
	.when {
		white-space: nowrap;
	}
	.xp-co {
		margin: 10px 0 0;
		font-size: 15px;
		display: flex;
		flex-wrap: wrap;
		gap: 6px 12px;
		align-items: center;
	}
	.xp-co a {
		background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
		transition: background-size 0.4s var(--ease-out);
	}
	.xp-co a:hover {
		background-size: 100% 1px;
	}
	.type {
		font-family: var(--font-mono);
		font-size: 11px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--accent-soft);
		color: var(--accent);
	}
	.loc {
		margin: 8px 0 0;
	}
	.xp-skills {
		margin: 12px 0 0;
		color: var(--muted);
		font-size: 13px;
		font-family: var(--font-mono);
	}
	@media (max-width: 920px) {
		.split {
			grid-template-columns: 1fr;
		}
		.sticky {
			position: static;
		}
		.xp {
			grid-template-columns: 1fr;
			gap: 6px;
		}
		.xnum {
			padding-top: 0;
		}
	}
</style>
