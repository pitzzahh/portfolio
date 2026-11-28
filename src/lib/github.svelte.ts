// Live GitHub numbers, fetched client-side from the keyless public API (60 req/h per visitor IP).
// Components read `gh` and fall back to static data in data.ts while null or on failure.
const USER = 'pitzzahh';
const KEY = 'pja-gh';

export const gh = $state<{ repos: number | null; stars: Record<string, number> | null }>({
	repos: null,
	stars: null
});

/** Star count for a project URL like https://github.com/pitzzahh/heda, if loaded. */
export function liveStars(url: string): number | undefined {
	const m = url.match(/^https:\/\/github\.com\/[^/]+\/([^/?#]+)/i);
	return m ? gh.stars?.[m[1].toLowerCase()] : undefined;
}

export async function loadGithub() {
	try {
		const cached = sessionStorage.getItem(KEY);
		if (cached) return Object.assign(gh, JSON.parse(cached));
	} catch {
		// storage blocked: just fetch
	}
	try {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any -- untrusted JSON, fields are type-checked below
		const get = (path: string): Promise<any> =>
			fetch(`https://api.github.com${path}`, {
				headers: { Accept: 'application/vnd.github+json' }
			}).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

		const user = await get(`/users/${USER}`);
		const stars: Record<string, number> = {};
		// 100 per page; stop at a short page. Cap at 3 pages to stay well inside the rate limit.
		for (let page = 1; page <= 3; page++) {
			const list = await get(`/users/${USER}/repos?per_page=100&page=${page}`);
			if (!Array.isArray(list)) break;
			for (const r of list) {
				if (typeof r?.name === 'string' && typeof r?.stargazers_count === 'number')
					stars[r.name.toLowerCase()] = r.stargazers_count;
			}
			if (list.length < 100) break;
		}
		gh.repos = typeof user?.public_repos === 'number' ? user.public_repos : null;
		gh.stars = stars;
		try {
			sessionStorage.setItem(KEY, JSON.stringify(gh));
		} catch {
			// ignore
		}
	} catch {
		// rate limited or offline: static fallbacks stay
	}
}
