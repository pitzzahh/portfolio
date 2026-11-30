<script lang="ts">
	import { personalInfo } from '#lib/data.js';
	import { scrollTo } from '#lib/hooks/controller.svelte.js';

	const year = new Date().getFullYear();

	function backToTop(e: MouseEvent) {
		e.preventDefault();
		scrollTo('#top', { duration: 1.6 });
	}
</script>

<footer class="pagefoot">
	<div class="container">
		<div class="wordmark" aria-hidden="true">PJA<i>.</i></div>
		<div class="row">
			<span>© {year} {personalInfo.name} · Made in Legazpi, Bicol</span>
			<span class="label">
				<a class="totop" href="#top" onclick={backToTop}>Back to base camp ↑</a>
			</span>
		</div>
	</div>
</footer>

<style>
	.pagefoot {
		/* the section dock floats at the bottom on every width; keep the last row clear of it */
		padding: 0 0 calc(100px + env(safe-area-inset-bottom));
		color: var(--muted);
		font-size: 13px;
		overflow: clip;
	}
	.wordmark {
		font-family: var(--font-display);
		font-style: italic;
		font-size: clamp(150px, 40vw, 620px);
		line-height: 0.72;
		letter-spacing: -0.05em;
		color: transparent;
		-webkit-text-stroke: 1px var(--line);
		margin: 0 0 18px -0.05em;
		user-select: none;
	}
	.wordmark i {
		color: var(--accent);
		-webkit-text-stroke: 0;
	}
	.row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		flex-wrap: wrap;
		border-top: 1px solid var(--border);
		padding-top: 20px;
	}
	.totop {
		transition: color 0.15s ease;
	}
	.totop:hover {
		color: var(--accent);
	}
</style>
