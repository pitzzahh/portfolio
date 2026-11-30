// Live GitHub data from the keyless public API (60 req/h per IP). Fetched once at build time for the
// prerendered HTML, then refreshed client-side on idle. Anything missing falls back to data.ts.
import type { Project } from './types.js';

const USER = 'pitzzahh';
const KEY = 'pja-gh2';

export type Repo = {
	stars: number;
	description: string | null;
	language: string | null;
	pushed: string | null;
};

export const gh = $state<{ repos: number | null; list: Record<string, Repo> | null }>({
	repos: null,
	list: null
});

/** Public repo name for a project: explicit `repo`, else parsed from a github.com URL. */
export function repoName(p: Pick<Project, 'url' | 'repo'>): string | undefined {
	return (p.repo ?? p.url.match(/^https:\/\/github\.com\/[^/]+\/([^/?#]+)/i)?.[1])?.toLowerCase();
}

/** Live repo data for a project: client refresh first, then the build-time snapshot. */
export function repoFor(
	p: Pick<Project, 'url' | 'repo'>,
	snapshot?: Record<string, Repo> | null
): Repo | undefined {
	const name = repoName(p);
	return name ? (gh.list?.[name] ?? snapshot?.[name]) : undefined;
}

const getter =
	(f: typeof fetch) =>
	// eslint-disable-next-line @typescript-eslint/no-explicit-any -- untrusted JSON, fields are type-checked below
	(path: string): Promise<any> =>
		f(`https://api.github.com${path}`, {
			headers: { Accept: 'application/vnd.github+json' }
		}).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

/** Every public repo by lowercase name. Throws when rate limited or offline. */
export async function fetchRepos(f: typeof fetch = fetch): Promise<Record<string, Repo>> {
	const get = getter(f);
	const out: Record<string, Repo> = {};
	// 100 per page; stop at a short page. Cap at 3 pages to stay well inside the rate limit.
	for (let page = 1; page <= 3; page++) {
		const list = await get(`/users/${USER}/repos?per_page=100&page=${page}`);
		if (!Array.isArray(list)) break;
		for (const r of list) {
			if (typeof r?.name !== 'string' || typeof r?.stargazers_count !== 'number') continue;
			out[r.name.toLowerCase()] = {
				stars: r.stargazers_count,
				description: typeof r.description === 'string' ? r.description : null,
				language: typeof r.language === 'string' ? r.language : null,
				pushed: typeof r.pushed_at === 'string' ? r.pushed_at : null
			};
		}
		if (list.length < 100) break;
	}
	return out;
}

/** Public repo count from the user profile. Throws when rate limited or offline. */
export async function fetchRepoCount(f: typeof fetch = fetch): Promise<number | null> {
	const user = await getter(f)(`/users/${USER}`);
	return typeof user?.public_repos === 'number' ? user.public_repos : null;
}

export async function loadGithub() {
	try {
		const cached = sessionStorage.getItem(KEY);
		if (cached) return Object.assign(gh, JSON.parse(cached));
	} catch {
		// storage blocked: just fetch
	}
	try {
		const [count, list] = await Promise.all([fetchRepoCount(), fetchRepos()]);
		gh.repos = count;
		gh.list = list;
		try {
			sessionStorage.setItem(KEY, JSON.stringify(gh));
		} catch {
			// ignore
		}
	} catch {
		// rate limited or offline: build-time snapshot and static fallbacks stay
	}
}
