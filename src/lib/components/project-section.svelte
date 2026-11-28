<script lang="ts">
	import { projects } from '#lib/data.js';
	import { progress, reveal } from '#lib/hooks/actions.js';
	import { liveStars } from '#lib/github.svelte.js';

	// shortcut: featured slice by index; hrms stays out (private repo, no public URL). Move to a `featured` flag if the list churns.
	const featured = [0, 7, 10, 1, 3, 8].map((i) => projects[i]).filter(Boolean);

	let track: HTMLElement | undefined = $state();
	let dist = $state(0);

	// Horizontal overflow of the track = how much vertical scroll the pin needs.
	$effect(() => {
		if (!track) return;
		const measure = () => (dist = Math.max(0, track!.scrollWidth - track!.clientWidth));
		const ro = new ResizeObserver(measure);
		ro.observe(track);
		measure();
		return () => ro.disconnect();
	});
</script>

<section class="work" id="work" style:--dist={dist} use:progress={'pin'}>
	<div class="pin">
		<div class="container">
			<div class="sec-head" use:reveal>
				<p class="eyebrow num">01</p>
				<h2 class="h2">Selected <span class="serif">work</span></h2>
				<span class="sec-index num">( {String(featured.length).padStart(2, '0')} )</span>
			</div>
		</div>
		<ol class="track" bind:this={track}>
			{#each featured as project, i (project.title)}
				<li class="card">
					<a
						class="card-link"
						href={project.url}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="View {project.title}"
					>
						<div class="card-top">
							<span class="cnum num">{String(i + 1).padStart(2, '0')}</span>
							<span class="chip num">
								{(liveStars(project.url) ?? project.stars)
									? `★ ${liveStars(project.url) ?? project.stars}`
									: project.language}
							</span>
						</div>
						<h3 class="ctitle">{project.title}</h3>
						<p class="cdesc">{project.description}</p>
						<div class="card-foot">
							<span class="ctech">{project.tech.slice(0, 3).join(' · ')}</span>
							<span class="arr" aria-hidden="true">↗</span>
						</div>
					</a>
				</li>
			{/each}
			<li class="card more">
				<a
					class="card-link"
					href="https://github.com/pitzzahh?tab=repositories"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span class="meta">ARCHIVE</span>
					<span class="more-title">More on <span class="serif">GitHub</span></span>
					<span class="arr" aria-hidden="true">↗</span>
				</a>
			</li>
		</ol>
		<div class="container bar" aria-hidden="true"><i></i></div>
	</div>
</section>

<style>
	.work {
		--p: 0;
		position: relative;
		/* tall enough that vertical scroll maps 1:1 to the track's overflow */
		height: calc(100svh + var(--dist) * 1px);
	}
	.pin {
		position: sticky;
		top: 0;
		height: 100svh;
		display: flex;
		flex-direction: column;
		justify-content: center;
		overflow: hidden;
		padding-top: 64px;
	}
	.sec-head {
		margin-bottom: clamp(24px, 4vh, 48px);
	}
	.track {
		list-style: none;
		margin: 0;
		display: flex;
		gap: clamp(14px, 1.6vw, 24px);
		padding: 0 max(var(--gutter), calc((100vw - var(--container)) / 2 + var(--gutter)));
		transform: translate3d(calc(var(--p) * var(--dist) * -1px), 0, 0);
		will-change: transform;
	}
	.card {
		flex: 0 0 clamp(290px, 34vw, 470px);
		height: clamp(360px, 56svh, 540px);
	}
	.card-link {
		height: 100%;
		display: flex;
		flex-direction: column;
		padding: clamp(20px, 2vw, 30px);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		background: var(--surface);
		position: relative;
		overflow: hidden;
		isolation: isolate;
		transition:
			border-color 0.3s ease,
			color 0.4s ease;
	}
	/* accent flood rises from the bottom on hover */
	.card-link::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: var(--accent);
		transform: translateY(101%);
		transition: transform 0.6s var(--ease-out);
	}
	.card-link:hover,
	.card-link:focus-visible {
		color: var(--accent-ink);
		border-color: var(--accent);
	}
	.card-link:hover::before,
	.card-link:focus-visible::before {
		transform: none;
	}
	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.cnum {
		font-size: 12px;
		opacity: 0.7;
	}
	.chip {
		font-size: 11.5px;
		border: 1px solid currentColor;
		border-radius: 999px;
		padding: 3px 10px;
		opacity: 0.75;
	}
	.ctitle {
		margin: auto 0 14px;
		font-size: clamp(30px, 3.4vw, 50px);
		font-weight: 800;
		letter-spacing: -0.045em;
		line-height: 0.95;
		overflow-wrap: anywhere;
	}
	.cdesc {
		margin: 0;
		font-size: 14.5px;
		line-height: 1.55;
		opacity: 0.72;
		display: -webkit-box;
		-webkit-line-clamp: 4;
		line-clamp: 4;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.card-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		margin-top: 22px;
		padding-top: 16px;
		border-top: 1px solid color-mix(in oklch, currentColor 20%, transparent);
	}
	.ctech {
		font-family: var(--font-mono);
		font-size: 11.5px;
		opacity: 0.75;
	}
	.arr {
		font-size: 22px;
		transition: transform 0.4s var(--ease-out);
	}
	.card-link:hover .arr {
		transform: translate(4px, -4px) rotate(8deg);
	}
	.more .card-link {
		justify-content: space-between;
		background: transparent;
		border-style: dashed;
	}
	.more-title {
		font-family: var(--font-display);
		font-size: clamp(34px, 3.8vw, 58px);
		font-weight: 800;
		letter-spacing: -0.045em;
		line-height: 0.95;
		text-transform: uppercase;
	}
	.bar {
		margin-top: clamp(20px, 4vh, 40px);
		width: 100%;
	}
	.bar i {
		display: block;
		height: 1px;
		background: var(--fg);
		transform: scaleX(var(--p));
		transform-origin: 0 50%;
	}
	.bar::before {
		content: '';
		display: block;
		height: 1px;
		background: var(--border);
		margin-bottom: -1px;
	}

	/* Phones, tablets in portrait, and reduced motion: native swipe with snap, no pin. */
	@media (max-width: 820px), (prefers-reduced-motion: reduce) {
		.work {
			height: auto;
			padding-block: clamp(88px, 11vw, 170px);
		}
		.pin {
			position: static;
			height: auto;
			padding-top: 0;
		}
		.track {
			transform: none;
			overflow-x: auto;
			scroll-snap-type: x mandatory;
			scroll-padding-inline: var(--gutter);
			scrollbar-width: none;
			overscroll-behavior-x: contain;
		}
		.track::-webkit-scrollbar {
			display: none;
		}
		.card {
			flex-basis: min(82vw, 380px);
			height: 430px;
			scroll-snap-align: start;
		}
		.bar {
			display: none;
		}
	}
</style>
