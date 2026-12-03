import { defineConfig } from 'astro/config';

// Static build for GitHub Pages (user site, served from the domain root).
export default defineConfig({
  site: 'https://sajadmssa.github.io',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  scopedStyleStrategy: 'class',
});
