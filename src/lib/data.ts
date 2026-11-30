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
		description: 'Track and reconcile electricity usage and payments.',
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
			'Full-featured golf handicap management system following WHS 2024. Manages players, courses, admins, and handicap index computations. A SvelteKit application running on Cloudflare Workers, backed by a Spring Boot API.',
		tech: ['SvelteKit', 'TypeScript', 'Cloudflare Workers', 'TailwindCSS', 'shadcn-svelte'],
		url: 'https://golf-hics.hsjtechnologies.com',
		stars: 0,
		language: 'Svelte'
	},
	{
		title: 'hrms',
		description:
			'Our capstone project developed as an internal Human Capital Management System for the HR team of an organization to manage employees, employment history and semi-automate PDF generation of HR-related documents.',
		tech: ['SvelteKit', 'TypeScript', 'Drizzle ORM', 'PostgreSQL', 'TailwindCSS', 'shadcn-svelte'],
		url: 'https://github.com/pitzzahh/hrms',
		stars: 2,
		language: 'Svelte'
	},
	{
		title: 'hris',
		description: 'A Java-based application for managing human resources, built with Maven.',
		tech: ['Java', 'Maven', 'MySQL', 'Lombok', 'JUnit', 'Mockito'],
		url: 'https://github.com/pitzzahh/hris',
		stars: 5,
		language: 'Java'
	},
	{
		title: 'Mayon Golf Course',
		description:
			'Part-time front-end work on the public site: implemented layouts, integrated content, and improved performance and cross-device behavior.',
		tech: ['SvelteKit', 'TypeScript', 'TailwindCSS'],
		url: 'https://mayongolfcourse.com',
		stars: 0,
		language: 'Svelte'
	},
	{
		title: 'SparkPoint',
		description: 'Front-end/UX work on the public marketing site and landing pages.',
		tech: ['NextJS', 'TailwindCSS'],
		url: 'https://sparkpoint.io',
		stars: 0,
		language: 'NextJS'
	},
	{
		title: 'IgniteTax AI',
		description: 'Front-end development and UI implementation for the product marketing site.',
		tech: ['NextJS', 'TailwindCSS'],
		url: 'https://www.ignitetax.ai',
		stars: 0,
		language: 'NextJS'
	},
	{
		title: 'heda',
		description:
			'Desktop app for electrical load schedules, voltage drop and short circuit calculations, sized to the Philippine Electrical Code (PEC 2017). Model panels as a tree and export schedules to Excel.',
		tech: ['SvelteKit', 'TypeScript', 'Tauri', 'shadcn-svelte'],
		url: 'https://github.com/pitzzahh/heda',
		stars: 6,
		language: 'Svelte'
	},

	{
		title: 'evently',
		description:
			'An event attendance management system that helps organize events and track participant attendance. It offers QR code scanning, attendance tracking, and reporting features.',
		tech: ['SvelteKit', 'TypeScript', 'Tauri', 'TailwindCSS', 'shadcn-svelte'],
		url: 'https://github.com/pitzzahh/evently',
		stars: 1,
		language: 'Svelte'
	},
	{
		title: 'signaldb-adapter-tauri',
		description:
			'Filesystem storage adapter for SignalDB in Tauri v2 apps. One file per collection, optional AES-256-GCM encryption, zero runtime dependencies.',
		tech: ['TypeScript', 'Tauri', 'SignalDB'],
		url: 'https://github.com/pitzzahh/signaldb-adapter-tauri',
		stars: 2,
		language: 'TypeScript'
	},
	{
		title: 'lrnr',
		description:
			'A Learning Management System API built with Hono, Bun, and OpenAPI documentation. Fast, type-safe, and developer-friendly.',
		tech: ['TypeScript', 'Hono', 'Bun', 'OpenAPI'],
		url: 'https://github.com/pitzzahh/lrnr',
		stars: 4,
		language: 'TypeScript'
	},
	{
		title: 'pdf-to-md-api',
		description:
			'FastAPI service for converting PDFs to Markdown/JSON/HTML using marker library with OCR and optional LLM integration',
		tech: ['Python', 'FastAPI'],
		url: 'https://github.com/pitzzahh/pdf-to-md-api',
		stars: 2,
		language: 'Python'
	},
	{
		title: 'agora-token-server',
		description:
			'Spring Boot application that provides a REST API for generating Agora RTC tokens.',
		tech: ['Java', 'Spring Boot', 'Gradle', 'REST API'],
		url: 'https://github.com/pitzzahh/agora-token-server',
		stars: 2,
		language: 'Java'
	},
	{
		title: 'Golf HICS',
		description:
			'Spring Boot REST API that powers the Golf HICS app. JWT auth with rotated refresh tokens, TOTP MFA, WebAuthn passkeys, rate limiting, and OpenTelemetry instrumentation.',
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
