import { env } from 'cloudflare:workers';
import { building } from '$app/env';

/**
 * SvelteKit handle hook that adds the Strict-Transport-Security header to all responses.
 *
 * @type {import('@sveltejs/kit/hooks').Handle}
 */
export const handle = async ({ event, resolve }) => {
	try {
		// v9 adapter throws on `env` access while prerendering
		if (!building && env.RATE_LIMITER) {
			const { success } = await env.RATE_LIMITER.limit({
				key: event.getClientAddress()
			});
			if (!success) {
				return new Response('429 Rate limit exceeded', { status: 429 });
			}
		}
	} catch (e) {
		// Skip rate limiting during prerendering or if bindings are unavailable
		console.warn(e);
	}

	event.setHeaders({
		'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload'
	});
	return resolve(event);
};
