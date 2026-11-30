<script lang="ts">
	import { personalInfo } from '#lib/data.js';
	import { magnetic, progress, reveal } from '#lib/hooks/actions.js';

	const links = [
		{ label: 'GitHub', href: 'https://github.com/pitzzahh' },
		{ label: 'GitRoll', href: personalInfo.gitroll },
		{ label: 'dev.to', href: personalInfo.devTo }
	];
</script>

<section class="section contact" id="contact" use:progress>
	<!-- Mayon's cone, traced as you arrive at the summit. -->
	<svg class="ridge" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
		<path pathLength="1" d="M0 214C260 208 400 150 470 40Q500 24 530 40C600 150 740 208 1000 214" />
	</svg>
	<div class="container">
		<p class="label top" use:reveal>
			<span><b>05</b> · Summit</span><span class="num">2463 m</span>
		</p>
		<h2 class="huge">
			<span class="row r1">Say</span>
			<span class="row r2"><em>hello</em></span>
		</h2>

		<div class="cta-grid">
			<div>
				<p class="lead" use:reveal={80}>
					You made it to the top. If something on the way up sparked an idea, a project, a role, or
					just a question, my inbox is open.
				</p>
				<div class="mail" use:reveal={140}>
					<a class="btn btn-primary" use:magnetic href="mailto:{personalInfo.email}">
						{personalInfo.email}
					</a>
				</div>
			</div>
			<ul class="cta-links" use:reveal={200}>
				{#each links as l (l.label)}
					<li>
						<a href={l.href} target="_blank" rel="noopener noreferrer">
							{l.label} <span aria-hidden="true">↗</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.contact {
		--p: 0.5;
		overflow: clip;
	}
	.ridge {
		position: absolute;
		z-index: -1;
		left: 0;
		top: clamp(40px, 8vw, 120px);
		width: 100%;
		height: clamp(140px, 26vw, 380px);
		fill: none;
		stroke: var(--accent);
		stroke-width: 1.5;
		stroke-dasharray: 1;
		/* drawn by the time the section is half on screen */
		stroke-dashoffset: clamp(0, calc(1 - var(--p) * 2.2), 1);
	}
	.ridge path {
		vector-effect: non-scaling-stroke;
	}
	.top {
		display: flex;
		justify-content: space-between;
	}
	.huge {
		font-size: clamp(96px, 22vw, 380px);
		line-height: 0.78;
		letter-spacing: -0.045em;
		margin: clamp(24px, 4vw, 48px) 0 clamp(36px, 5vw, 72px) -0.04em;
	}
	/* rows converge from opposite sides as the section scrolls in */
	.row {
		display: block;
		white-space: nowrap;
	}
	.r1 {
		translate: calc((0.5 - var(--p)) * 30vw) 0;
	}
	.r2 {
		text-align: right;
		translate: calc((var(--p) - 0.5) * 30vw) 0;
	}
	.r2::after {
		content: '.';
		color: var(--accent);
	}
	.cta-grid {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: var(--gap-xl);
		align-items: end;
		border-top: 1px solid var(--fg);
		padding-top: 28px;
	}
	.mail {
		margin-top: 26px;
	}
	.mail .btn {
		font-size: clamp(15px, 1.6vw, 19px);
		padding: 16px 26px;
		max-width: 100%;
		overflow-wrap: anywhere;
	}
	.cta-links {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.cta-links li {
		border-bottom: 1px solid var(--border);
	}
	.cta-links a {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		padding: 12px 2px;
		font-family: var(--font-display);
		font-size: clamp(30px, 3.2vw, 46px);
		letter-spacing: -0.02em;
		transition:
			padding 0.4s var(--ease-out),
			color 0.2s;
	}
	.cta-links a:hover {
		padding-left: 14px;
		color: var(--accent);
		font-style: italic;
	}
	.cta-links a span {
		font-family: var(--font-body);
		font-size: 0.6em;
		transition: transform 0.4s var(--ease-out);
	}
	.cta-links a:hover span {
		transform: translate(4px, -4px);
	}
	@media (max-width: 820px) {
		.cta-grid {
			grid-template-columns: 1fr;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ridge {
			stroke-dashoffset: 0;
		}
	}
</style>
