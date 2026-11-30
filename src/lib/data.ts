import type { Experience, Project, Skill, SocialLink } from './types.js';

export const personalInfo = {
	name: 'Peter John Arao',
	handle: 'pitzzahh',
	devTo: 'https://dev.to/pitzzahh',
	gitroll: 'https://gitroll.io/profile/ufyicvm5WrIUMuzZsw0oDLpexgwf1',
	email: 'hello@peterjohnarao.com'
};

export const projects: Project[] = [
	{
		title: 'powertrackr',
		description: 'Log electricity usage, log the payments, and let the app reconcile the two.',
		tech: [
			'SvelteKit',
			'TypeScript',
			'Cloudflare Workers',
			'Cloudflare D1',
			'Drizzle ORM',
			'shadcn-svelte'
		],
		url: 'https://powertrackr.peterjohnarao.com',
		repo: 'powertrackr',
		stars: 0,
		language: 'TypeScript'
	},
	{
		title: 'hics',
		description:
			'Golf handicap management built on WHS 2024: players, courses, admins, and handicap index calculations. SvelteKit on Cloudflare Workers, in front of a Spring Boot API.',
		tech: ['SvelteKit', 'TypeScript', 'Cloudflare Workers', 'TailwindCSS', 'shadcn-svelte'],
		url: 'https://golf-hics.hsjtechnologies.com',
		stars: 0,
		language: 'Svelte'
	},
	{
		title: 'hrms',
		description:
			'Our capstone: an internal human capital system for an HR team. Employees, employment history, and HR paperwork that half-writes itself as PDFs.',
		tech: ['SvelteKit', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'TailwindCSS', 'shadcn-svelte'],
		url: 'https://github.com/pitzzahh/hrms',
		stars: 2,
		language: 'Svelte'
	},
	{
		title: 'hris',
		description:
			'Human resources management in plain Java, built with Maven as the final project for Java NC III.',
		tech: ['Java', 'Maven', 'MySQL', 'Lombok', 'JUnit', 'Mockito'],
		url: 'https://github.com/pitzzahh/hris',
		stars: 5,
		language: 'Java'
	},
	{
		title: 'Mayon Golf Course',
		description:
			'Part-time front-end work on the public site: layouts, content integration, and pages that load faster and behave on every screen.',
		tech: ['SvelteKit', 'TypeScript', 'TailwindCSS'],
		url: 'https://mayongolfcourse.com',
		stars: 0,
		language: 'Svelte'
	},
	{
		title: 'SparkPoint',
		description: 'Front-end and UX for the public marketing site and its landing pages.',
		tech: ['NextJS', 'TailwindCSS'],
		url: 'https://sparkpoint.io',
		stars: 0,
		language: 'NextJS'
	},
	{
		title: 'IgniteTax AI',
		description: 'Front-end build and UI implementation for the product marketing site.',
		tech: ['NextJS', 'TailwindCSS'],
		url: 'https://www.ignitetax.ai',
		stars: 0,
		language: 'NextJS'
	},
	{
		title: 'heda',
		description:
			'Load schedules, voltage drop, and short-circuit calculations for electrical design work.',
		tech: ['SvelteKit', 'TypeScript', 'Tauri', 'shadcn-svelte'],
		url: 'https://github.com/pitzzahh/heda',
		stars: 6,
		language: 'Svelte'
	},

	{
		title: 'evently',
		description: 'Event attendance with QR check-in at the door and reports afterwards.',
		tech: ['SvelteKit', 'TypeScript', 'Tauri', 'TailwindCSS', 'shadcn-svelte'],
		url: 'https://github.com/pitzzahh/evently',
		stars: 1,
		language: 'Svelte'
	},
	{
		title: 'signaldb-adapter-tauri',
		description: 'Persist SignalDB collections inside Tauri apps, encryption included.',
		tech: ['TypeScript', 'Tauri', 'SignalDB'],
		url: 'https://github.com/pitzzahh/signaldb-adapter-tauri',
		stars: 2,
		language: 'TypeScript'
	},
	{
		title: 'lrnr',
		description: 'A learning management system API on Hono and Bun. Quick, and typed end to end.',
		tech: ['TypeScript', 'Hono', 'Bun', 'OpenAPI'],
		url: 'https://github.com/pitzzahh/lrnr',
		stars: 4,
		language: 'TypeScript'
	},
	{
		title: 'pdf-to-md-api',
		description:
			'FastAPI service that turns PDFs into Markdown, JSON, or HTML, with OCR and an optional LLM pass.',
		tech: ['Python', 'FastAPI'],
		url: 'https://github.com/pitzzahh/pdf-to-md-api',
		stars: 2,
		language: 'Python'
	},
	{
		title: 'agora-token-server',
		description: 'A small Spring Boot REST API that mints Agora RTC tokens.',
		tech: ['Java', 'Spring Boot', 'Gradle', 'REST API'],
		url: 'https://github.com/pitzzahh/agora-token-server',
		stars: 2,
		language: 'Java'
	},
	{
		title: 'Golf HICS',
		description:
			'The Spring Boot API behind Golf HICS: JWT auth with rotating refresh tokens, TOTP MFA, WebAuthn passkeys, rate limiting, and OpenTelemetry tracing.',
		tech: ['Java', 'Spring Boot', 'Maven', 'PostgreSQL', 'Flyway', 'JWT', 'Spring Security'],
		url: 'https://github.com/pitzzahh/golf-hics-backend',
		stars: 0,
		language: 'Java'
	}
];

export const skills: Skill[] = [
	{ name: 'Java', category: 'language' },
	{ name: 'Spring', category: 'framework' },
	{ name: 'Svelte / SvelteKit', category: 'framework' },
	{ name: 'JS/TS', category: 'language' },
	{ name: 'Cloudflare Workers', category: 'tool' },
	{ name: 'Cloudflare Pages', category: 'tool' },
	{ name: 'Cloudflare D1', category: 'database' },
	{ name: 'AWS', category: 'tool' },
	{ name: 'Tauri', category: 'framework' },
	{ name: 'Hono', category: 'framework' },
	{ name: 'Drizzle ORM', category: 'tool' },
	{ name: 'Bun', category: 'tool' },
	{ name: 'Node.js', category: 'tool' },
	{ name: 'Vite', category: 'tool' },
	{ name: 'Git', category: 'tool' },
	{ name: 'Docker', category: 'tool' },
	{ name: 'PostgreSQL', category: 'database' },
	{ name: 'SQLite', category: 'database' },
	{ name: 'C#', category: 'language' },
	{ name: 'Vitest', category: 'tool' },
	{ name: 'TestingLibrary', category: 'tool' }
];

export const socialLinks: SocialLink[] = [
	{ label: 'Email', href: `mailto:${personalInfo.email}`, icon: 'email' },
	{ label: 'GitHub', href: 'https://github.com/pitzzahh', icon: 'github' },
	{
		label: 'GitRoll',
		href: 'https://gitroll.io/profile/ufyicvm5WrIUMuzZsw0oDLpexgwf1',
		icon: 'gitroll'
	}
];

export const experiences: Experience[] = [
	{
		company: 'HSJ Technologies OPC',
		role: 'Full Stack Developer',
		type: 'Part-time',
		start: '2025-01-03',
		end: null,
		location: 'Legazpi, Bicol Region, Philippines',
		skills: [
			'Desktop Development',
			'Web Application Development',
			'Spring Boot',
			'Flutter Development',
			'SvelteKit',
			'AWS',
			'GitHub Actions'
		],
		url: 'https://hsjtechnologies.com'
	},
	{
		company: 'BICOLIT.ORG INC.',
		role: 'Student Tech Lead',
		type: 'Apprenticeship',
		start: '2024-08-01',
		end: null,
		location: 'Legazpi, Bicol Region, Philippines · Hybrid',
		skills: ['Java Development', 'Web Development'],
		url: 'https://bicolit.org'
	},
	{
		company: 'ALPHA CENTAURI GARMENTS CORPORATION',
		role: 'Web Developer',
		type: 'Internship',
		start: '2026-01-20',
		end: '2026-02-09',
		location: '117 Mo Ignacia Ave. Quezon City',
		skills: ['NextJS', 'Redux', 'TailwindCSS', 'Neon DB']
	},
	{
		company: 'DepED - SDO Legazpi',
		role: 'Full Stack Developer',
		type: 'Internship',
		start: '2025-02-01',
		end: '2025-06-30',
		location: 'Legazpi, Bicol Region, Philippines',
		skills: ['Java Development', 'Web Development']
	}
];
