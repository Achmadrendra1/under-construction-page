import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  // Font diunduh saat build, jadi pengunjung tidak perlu menghubungi Google.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Geist',
      cssVariable: '--font-geist',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
