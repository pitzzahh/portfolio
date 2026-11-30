import { projects } from '#lib/data.js';
import { fetchRepoCount, fetchRepos, repoName } from '#lib/github.svelte.js';
import type { PageServerLoad } from './$types';

// Runs once at prerender: bakes live GitHub data into the HTML. Rate limited or offline → static data.ts.
// Only our projects' repos are kept, since whatever this returns is also serialized into the page.
export const load: PageServerLoad = async ({ fetch }) => {
	const [all, repoCount] = await Promise.all([
		fetchRepos(fetch).catch(() => null),
		fetchRepoCount(fetch).catch(() => null)
	]);
	const names = projects.map(repoName).filter((n) => n && all?.[n]) as string[];
	return { repos: all && Object.fromEntries(names.map((n) => [n, all[n]])), repoCount };
};
