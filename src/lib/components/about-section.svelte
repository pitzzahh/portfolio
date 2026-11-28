<script lang="ts">
	import { experiences, personalInfo } from '#lib/data.js';
	import { progress, reveal } from '#lib/hooks/actions.js';
	import { gh } from '#lib/github.svelte.js';

	const years = new Date().getFullYear() - 2020;
	const statement =
		'I build software end to end: typed frontends, sturdy Java services, and desktop tools that ship and keep working.';
	const words = statement.split(' ');
</script>

<section class="section" id="about">
	<div class="container">
		<div class="sec-head" use:reveal>
			<p class="eyebrow num">04</p>
			<h2 class="h2">About</h2>
			<span class="sec-index num">LEGAZPI · PH</span>
		</div>

		<p class="manifesto" use:progress style:--n={words.length}>
			{#each words as w, i (i)}<span style:--i={i}>{`${w} `}</span>{/each}
		</p>

		<div class="about-grid">
			<div class="bio" use:reveal={80}>
				<p>
					Hi, I'm <strong>{personalInfo.name}</strong> (<strong>@{personalInfo.handle}</strong>
					online), based in Legazpi, Bicol.
				</p>
				<p>
					Daily stack is <strong>TypeScript + SvelteKit</strong>, strong Java underneath,
					comfortable across REST APIs and Tauri desktops.
				</p>
				<p>I contribute to open source and enjoy production problems end to end.</p>
			</div>
			<div class="stats">
				<div class="stat" use:reveal={120}>
					<b class="num">{gh.repos ?? 98}<span class="u">{gh.repos ? '' : '+'}</span></b><span>
						public repos on GitHub
					</span>
				</div>
				<div class="stat" use:reveal={180}>
					<b class="num">{years}<span class="u">yrs</span></b><span>building since 2020</span>
				</div>
				<div class="stat" use:reveal={240}>
					<b class="num">{String(experiences.length).padStart(2, '0')}</b><span>
						roles across product & internships
					</span>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.manifesto {
		font-family: var(--font-display);
		font-size: clamp(30px, 4.6vw, 72px);
		font-weight: 700;
		line-height: 1.04;
		letter-spacing: -0.045em;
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
	.stat {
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
	.stat b {
		font-family: var(--font-display);
		font-size: clamp(52px, 6vw, 92px);
		font-weight: 800;
		letter-spacing: -0.06em;
		line-height: 0.9;
	}
	.stat b .u {
		font-size: 0.38em;
		color: var(--accent);
		font-weight: 700;
		letter-spacing: -0.02em;
		margin-left: 2px;
	}
	.stat > span {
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
