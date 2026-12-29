// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://gruenermars.github.io',
	integrations: [
		starlight({
			title: 'Gruener Mars',
			description:
				'Gruener Mars — Geospatial und Digital Field Services aus Haar bei München.',
			favicon: '/logo-gruener-mars.svg',
			locales: {
				root: {
					label: 'Deutsch',
					lang: 'de',
				},
			},
			head: [
				{
					tag: 'link',
					attrs: {
						rel: 'stylesheet',
						href: '/fonts/fonts.css',
					},
				},
			],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/gruenermars' },
			],
			components: {
				SiteTitle: './src/components/starlight/SiteTitle.astro',
				SocialIcons: './src/components/starlight/SocialIcons.astro',
				ThemeProvider: './src/components/starlight/ThemeProvider.astro',
				Footer: './src/components/starlight/Footer.astro',
			},
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{ label: 'Startseite', link: '/' },
				{
					label: 'Projekte: Haar',
					items: [
						{ label: 'Landwirtschaftliche Flächennutzung', slug: 'projekte/haar-landwirtschaft' },
						{ label: 'Böden und Wasserschutzgebiete', slug: 'projekte/haar-boeden-wsg' },
					],
				},
				{ label: 'Datenquellen und Methodik', slug: 'methodik' },
				{ label: 'Über uns und Kontakt', slug: 'ueber-mich' },
				{
					label: 'Rechtliches',
					items: [
						{ label: 'Impressum', link: '/impressum/' },
						{ label: 'Datenschutz', link: '/datenschutz/' },
					],
				},
			],
		}),
	],
});
