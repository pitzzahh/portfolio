<script lang="ts">
	import { projects } from '#lib/data.js';
	import { progress, reveal } from '#lib/hooks/actions.js';
	import { repoFor, type Repo } from '#lib/github.svelte.js';
	import { contours, seedOf } from '#lib/contour.js';
	import { sc } from '#lib/hooks/controller.svelte.js';

	// shortcut: featured slice by index; hrms stays out (private repo, no public URL). Move to a `featured` flag if the list churns.
	const featured = [0, 7, 10, 1, 3, 8]
		.map((i) => projects[i])
		.filter(Boolean)
		// every plate gets its own terrain, seeded by the project name
		.map((p) => ({ ...p, rings: contours(seedOf(p.title), 7, 18, 40, 58) }));

	// build-time GitHub snapshot from +page.server.ts; the client refresh in `gh` wins once loaded
	let { repos = null }: { repos?: Record<string, Repo> | null } = $props();

	const month = (iso: string) =>
		new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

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

	// Settle on the nearest plate when scrolling stops close to one. Proximity only, so it never
	// fights the scroll; rebuilt whenever the track's overflow (dist) changes.
	$effect(() => {
		if (!track || !dist) return;
		const el = track;
		const max = dist;
		let snap: { destroy(): void } | undefined;
		let gone = false;
		sc.ready.then(async (lenis) => {
			const { default: Snap } = await import('lenis/snap');
			if (gone) return;
			const top = el.closest('section')!.getBoundingClientRect().top + window.scrollY;
			const x0 = (el.children[0] as HTMLElement).offsetLeft;
			const stops = [...el.children].map((c) => Math.min(max, (c as HTMLElement).offsetLeft - x0));
			// pull only within 30% of a plate's width, so a stop midway between plates is left alone
			const reach = Math.round((stops[1] ?? max) * 0.3);
			const s = new Snap(lenis, { type: 'proximity', distanceThreshold: reach, duration: 0.9 });
			for (const x of new Set(stops)) s.add(Math.round(top + x));
			snap = s;
		});
		return () => {
			gone = true;
			snap?.destroy();
		};
	});
</script>

<section class="work" id="work" style:--dist={dist} use:progress={'pin'}>
	<div class="pin">
		<div class="container">
			<div class="sec-head" use:reveal>
				<p class="label">
					<span><b>01</b> · Field work</span><span class="num">{featured.length} plates</span>
				</p>
				<h2 class="h2">Ground <em>covered</em></h2>
				<p class="lead side">
					Products in production, tools I needed myself, a few built to learn. Keep scrolling, the
					trail turns sideways.
				</p>
			</div>
		</div>
		<ol class="track" bind:this={track}>
			{#each featured as project, i (project.title)}
				{@const live = repoFor(project, repos)}
				{@const stars = live?.stars ?? project.stars}
				<li class="card">
					<a class="card-link" href={project.url} target="_blank" rel="noopener noreferrer">
						<div class="card-top">
							<span class="label num">Plate {String(i + 1).padStart(2, '0')}</span>
							<span class="chip num">
								{stars ? `★ ${stars}` : (live?.language ?? project.language)}
							</span>
						</div>
						<svg class="terrain" viewBox="0 0 1000 1000" fill="none" aria-hidden="true">
							{#each project.rings as d, r (r)}<path {d} class:index={r === 4} />{/each}
						</svg>
						<h3 class="ctitle">{project.title}</h3>
						<p class="cdesc">{live?.description ?? project.description}</p>
						{#if live?.pushed}<p class="label pushed num">Last push · {month(live.pushed)}</p>{/if}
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
					<span class="label">Archive · github.com/pitzzahh</span>
					<span class="more-title">The rest of the <em>map</em></span>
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
		margin-bottom: clamp(24px, 4vh, 44px);
	}
	.side {
		max-width: 34ch;
		font-size: 15px;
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
		flex: 0 0 clamp(290px, 31vw, 430px);
		height: clamp(400px, 58svh, 560px);
	}
	.card-link {
		height: 100%;
		display: flex;
		flex-direction: column;
		padding: clamp(20px, 2vw, 28px);
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		corner-shape: squircle;
		background: var(--surface);
		transition:
			background 0.5s var(--ease-out),
			color 0.5s var(--ease-out),
			border-color 0.5s var(--ease-out);
	}
	/* hover inks the plate: paper turns to ink, contours light up in lava */
	.card-link:hover,
	.card-link:focus-visible {
		background: var(--fg);
		color: var(--bg);
		border-color: var(--fg);
	}
	.card-link:hover .label,
	.card-link:focus-visible .label {
		color: inherit;
	}
	.card-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.chip {
		font-size: 11.5px;
		border: 1px solid currentColor;
		border-radius: 999px;
		padding: 3px 10px;
		opacity: 0.75;
	}
	.terrain {
		flex: 1;
		min-height: 0;
		width: 100%;
		margin: 14px 0;
		stroke: var(--line);
		stroke-width: 1.2;
		transition:
			transform 1.2s var(--ease-out),
			stroke 0.5s ease;
	}
	.terrain path {
		vector-effect: non-scaling-stroke;
	}
	.terrain .index {
		stroke-width: 2.2;
	}
	.card-link:hover .terrain,
	.card-link:focus-visible .terrain {
		stroke: var(--accent);
		transform: rotate(-24deg) scale(1.08);
	}
	.ctitle {
		margin: 0 0 10px;
		font-size: clamp(38px, 3.6vw, 58px);
		letter-spacing: -0.03em;
		line-height: 0.92;
		overflow-wrap: anywhere;
	}
	.cdesc {
		margin: 0;
		font-size: 14.5px;
		line-height: 1.55;
		opacity: 0.75;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.pushed {
		margin-top: 12px;
		font-size: 10.5px;
	}
	.card-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		margin-top: 18px;
		padding-top: 14px;
		border-top: 1px solid color-mix(in oklch, currentColor 20%, transparent);
	}
	.ctech {
		font-family: var(--font-mono);
		font-size: 11.5px;
		opacity: 0.8;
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
	.more .card-link:hover {
		background: var(--accent);
		color: var(--accent-ink);
		border-color: var(--accent);
	}
	.more-title {
		font-family: var(--font-display);
		font-size: clamp(52px, 5vw, 80px);
		letter-spacing: -0.03em;
		line-height: 0.9;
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

	/* Phones keep the pin: vertical scroll still drives the track, cards just get narrower. */
	@media (max-width: 820px) {
		.pin {
			padding-top: 56px;
			padding-bottom: 76px; /* clear the bottom dock */
		}
		.side {
			display: none;
		}
		.card {
			flex-basis: min(80vw, 340px);
			height: min(60svh, 470px);
		}
		.ctitle {
			font-size: 38px;
		}
	}
	/* Reduced motion only: native swipe with snap, no pin. */
	@media (prefers-reduced-motion: reduce) {
		.work {
			height: auto;
			padding-block: clamp(96px, 12vw, 180px);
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
			scroll-snap-align: start;
		}
		.bar {
			display: none;
		}
	}
</style>
