<script lang="ts">
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { magnetic, reveal } from '#lib/hooks/actions.js';
	import site from '#lib/site.js';

	const status = $derived(page.status ?? 500);
	const rawMessage = $derived(page.error?.message?.trim() || '');
	const path = $derived(page.url?.pathname || '/');

	const is404 = $derived(status === 404);

	const copy = $derived.by(() => {
		if (status === 404)
			return {
				kicker: '404 · Off the map',
				title: 'No trail here.',
				lead: 'This path was never surveyed, or it washed out. Head back to base camp and pick another route.'
			};
		if (status === 403)
			return {
				kicker: '403 · Restricted area',
				title: 'Fenced off.',
				lead: 'This route is closed to visitors. If you think it should be open, turn back and try another way in.'
			};
		if (status === 429)
			return {
				kicker: '429 · Too many requests',
				title: 'Catch your breath.',
				lead: 'You climbed a little too fast for the rate limiter. Give it a few seconds, then try again.'
			};
		if (status >= 500)
			return {
				kicker: `${status} · Rockslide`,
				title: 'Something gave way.',
				lead: 'That one is on me. Reload the page, and if it still will not hold, drop me a line so I can fix it.'
			};
		return {
			kicker: `${status} · Wrong turn`,
			title: 'Unexpected detour.',
			lead: 'This route returned an error instead of a page. Head back to base and carry on from there.'
		};
	});

	function goBack() {
		if (typeof window !== 'undefined' && window.history.length > 1) {
			window.history.back();
		} else {
			goto(resolve('/'));
		}
	}

	function retry() {
		if (typeof window !== 'undefined') window.location.reload();
	}
</script>

<svelte:head>
	<title>{status} - {is404 ? 'Page not found' : 'Something went wrong'} · {site.title}</title>
	<meta
		name="description"
		content={is404
			? 'Nothing is mapped at this address. Head back to the homepage.'
			: `This route failed (${status}). Head back to the homepage.`}
	/>
	<meta name="robots" content="noindex, nofollow" />
	<meta name="theme-color" content="#051212" />
</svelte:head>

<section class="section err" aria-labelledby="err-title">
	<span class="ghost num" aria-hidden="true">{status}</span>
	<div class="container err-inner">
		<p class="pill" use:reveal><span class="dot"></span>{copy.kicker}</p>

		<h1 id="err-title">
			<span class="mask"><span class="code">{status}</span></span>
			<span class="mask"><span class="thin">{copy.title}</span></span>
		</h1>

		<div class="err-sub">
			<div>
				<p class="lead" use:reveal={80}>{copy.lead}</p>
				<div class="err-cta" use:reveal={140}>
					<a
						class="btn btn-primary"
						use:magnetic
						href={resolve('/')}
						data-sveltekit-preload-data="hover"
					>
						Back to base camp
					</a>
					{#if status >= 500}
						<button class="btn btn-secondary" type="button" onclick={retry}>Try again</button>
					{:else}
						<button class="btn btn-secondary" type="button" onclick={goBack}>Retrace steps</button>
					{/if}
				</div>

				<dl class="detail" use:reveal={200} aria-label="Error details">
					<div>
						<dt class="label">Path</dt>
						<dd class="label num path">{path}</dd>
					</div>
					<div>
						<dt class="label">Status</dt>
						<dd class="label num">{status}</dd>
					</div>
					{#if rawMessage && rawMessage.toLowerCase() !== 'not found'}
						<div>
							<dt class="label">Detail</dt>
							<dd class="label">{rawMessage}</dd>
						</div>
					{/if}
				</dl>
			</div>

			<nav class="shortcuts" use:reveal={240} aria-label="Other routes">
				<p class="label">Other routes</p>
				<ul>
					<li>
						<a href={resolve('/#work')}>Ground covered <span aria-hidden="true">→</span></a>
					</li>
					<li>
						<a href={resolve('/#stack')}>Strata <span aria-hidden="true">→</span></a>
					</li>
					<li>
						<a href={resolve('/#about')}>Bearings <span aria-hidden="true">→</span></a>
					</li>
					<li>
						<a href={resolve('/#contact')}>Say hello <span aria-hidden="true">→</span></a>
					</li>
				</ul>
			</nav>
		</div>
	</div>
</section>

<style>
	.err {
		min-height: 100svh;
		display: flex;
		align-items: flex-end;
		padding: 9rem 0 4.5rem;
		overflow: clip;
		position: relative;
	}
	.ghost {
		position: absolute;
		right: -0.06em;
		top: 3.5rem;
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(160px, 30vw, 460px);
		line-height: 1;
		letter-spacing: -0.04em;
		color: transparent;
		-webkit-text-stroke: 1px var(--border);
		opacity: 0.9;
		pointer-events: none;
		user-select: none;
	}
	.err-inner {
		position: relative;
		width: 100%;
	}
	.mask {
		overflow: hidden;
		display: block;
		padding-bottom: 0.09em;
		margin-bottom: -0.09em;
	}
	.mask > span {
		display: block;
		transform: translateY(115%);
		animation: rise 1s var(--ease-out) forwards;
	}
	.mask:nth-child(2) > span {
		animation-delay: 0.08s;
	}
	@keyframes rise {
		to {
			transform: translateY(0);
		}
	}
	.err h1 {
		font-size: var(--fs-h1);
		line-height: 0.95;
		letter-spacing: -0.03em;
		margin: 22px 0 18px;
	}
	.err h1 .code {
		font-variant-numeric: tabular-nums;
	}
	.err h1 .thin {
		color: var(--accent);
		font-style: italic;
		font-size: clamp(44px, 7vw, 96px);
		letter-spacing: -0.02em;
	}
	.err-sub {
		display: grid;
		grid-template-columns: 1.2fr 0.8fr;
		gap: var(--gap-xl);
		align-items: start;
		margin-top: 8px;
	}
	.err-sub .lead {
		max-width: 52ch;
	}
	.err-cta {
		display: flex;
		gap: var(--gap-sm);
		margin-top: 30px;
		flex-wrap: wrap;
	}
	.detail {
		margin: 34px 0 0;
		padding: 0;
		display: grid;
		gap: 0;
		border: 1px solid var(--border);
		border-radius: var(--radius-lg);
		corner-shape: squircle;
		background: var(--surface);
		max-width: 560px;
		overflow: hidden;
	}
	.detail > div {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px;
		padding: 12px 18px;
	}
	.detail > div + div {
		border-top: 1px solid var(--border);
	}
	.detail dt {
		flex-shrink: 0;
		letter-spacing: 0.08em;
	}
	.detail dd {
		margin: 0;
		text-transform: none;
		letter-spacing: 0.02em;
		text-align: right;
		overflow-wrap: anywhere;
	}
	.detail .path {
		max-width: 32ch;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.shortcuts {
		border-top: 1px solid var(--border);
		padding-top: 18px;
		justify-self: end;
		width: 100%;
		max-width: 320px;
	}
	.shortcuts p {
		margin: 0 0 6px;
		letter-spacing: 0.08em;
	}
	.shortcuts ul {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.shortcuts li {
		border-bottom: 1px solid var(--border);
	}
	.shortcuts li:first-child {
		border-top: 1px solid var(--border);
	}
	.shortcuts a {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 12px;
		padding: 13px 2px;
		font-family: var(--font-display);
		font-size: 26px;
		letter-spacing: -0.01em;
	}
	.shortcuts a span {
		color: var(--muted);
		font-weight: 400;
		transition:
			transform 0.2s var(--ease-out),
			color 0.2s;
	}
	.shortcuts a:hover span {
		transform: translateX(4px);
		color: var(--accent);
	}
	@media (max-width: 920px) {
		.err {
			padding-top: 7rem;
		}
		.err-sub {
			grid-template-columns: 1fr;
		}
		.shortcuts {
			justify-self: start;
			max-width: none;
		}
		.ghost {
			top: 4.5rem;
			opacity: 0.6;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.mask > span {
			transform: none;
			animation: none;
		}
	}
</style>
