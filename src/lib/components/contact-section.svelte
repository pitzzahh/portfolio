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
	<div class="container">
		<p class="eyebrow num" use:reveal>05 · Contact</p>
		<h2 class="huge">
			<span class="row r1">Get in</span>
			<span class="row r2"><span class="serif">touch</span></span>
		</h2>

		<div class="cta-grid">
			<div>
				<p class="lead" use:reveal={80}>
					Have a project in mind or just want to say hi? I'm always open to a conversation.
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
	.huge {
		font-size: clamp(64px, 17vw, 290px);
		font-weight: 800;
		line-height: 0.82;
		letter-spacing: -0.065em;
		text-transform: uppercase;
		margin: 0 0 clamp(36px, 5vw, 72px) -0.05em;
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
		padding: 14px 2px;
		font-family: var(--font-display);
		font-size: clamp(22px, 2.6vw, 34px);
		font-weight: 800;
		letter-spacing: -0.04em;
		transition:
			padding 0.4s var(--ease-out),
			color 0.2s;
	}
	.cta-links a:hover {
		padding-left: 14px;
		color: var(--accent);
	}
	.cta-links a span {
		font-weight: 400;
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
</style>
