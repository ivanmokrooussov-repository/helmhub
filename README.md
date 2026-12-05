# HelmHub

Static hub for Ivan Mokrooussov's independent sites: free tools, directories, and guides.

The site is an Astro project with static output in `dist/`, ready for Cloudflare Pages Direct Upload at <https://helmhub.pages.dev>.

## Build

```bash
npm install
npm run build
```

`npm run build` writes the site to `dist/`. Upload that directory with Cloudflare Pages Direct Upload.

## Add a site

Edit `src/data/sites.ts`. The home cards, the about list, and the Organization / WebSite `sameAs` list all read that file.

## Privacy

HelmHub does not use tracking or cookies, and it does not carry affiliate links. Some pages on the linked projects label affiliate links. Those links never change the price.
