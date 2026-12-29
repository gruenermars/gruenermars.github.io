// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://gruenermars.github.io',
	integrations: [
		starlight({
			title: 'Grüner Mars',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/gruenermars' },
			],
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{ label: 'Home', link: '/' },
				{
					label: 'Projekte: Haar',
					items: [
						{ label: 'Landwirtschaftsflächen', slug: 'projekte/haar-landwirtschaft' },
						{ label: 'Böden & Wasserschutzgebiete', slug: 'projekte/haar-boeden-wsg' },
					],
				},
				{ label: 'Datenquellen und Methodik', slug: 'methodik' },
				{ label: 'Kontakt', slug: 'ueber-mich' },
			],
		}),
	],
});