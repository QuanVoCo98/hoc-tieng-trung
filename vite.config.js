import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // [en]: RELATIVE PATHS SO ANY GITHUB PAGES REPO NAME WORKS
  // [vn]: ĐƯỜNG DẪN TƯƠNG ĐỐI ĐỂ TÊN REPO NÀO CŨNG CHẠY
  base: './',
  // [en]: ONE FILE PER LEVEL, SO A SMALL CHANGE DOES NOT DOWNLOAD ALL WORDS AGAIN
  // [vn]: MỖI CẤP MỘT FILE, ĐỂ SỬA NHỎ KHÔNG PHẢI TẢI LẠI MỌI TỪ
  build: { rolldownOptions: { output: { codeSplitting: { groups: [{ name: (id) => id.match(/src\/lib\/(hsk\d+|mp3|like)\.js/)?.[1] ?? null }] } } } },
  plugins: [
    svelte(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Học tiếng Trung',
        short_name: 'Tiếng Trung',
        lang: 'vi',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#0c2a68',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-mask.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        // [en]: THE HSK 7–9 STROKE FILE IS OVER THE 2 MB LIMIT
        // [vn]: FILE NÉT CHỮ HSK 7–9 LỚN HƠN MỨC MẶC ĐỊNH 2 MB
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,png,svg}', 'strokes/*.json'],
        runtimeCaching: [
          { urlPattern: /\/mp3\/\w+\.mp3$/, handler: 'CacheFirst', options: { cacheName: 'tieng', rangeRequests: true, cacheableResponse: { statuses: [200] } } },
          { urlPattern: /^https:\/\/fonts\.googleapis\.com\//, handler: 'StaleWhileRevalidate', options: { cacheName: 'font-css' } },
          { urlPattern: /^https:\/\/fonts\.gstatic\.com\//, handler: 'CacheFirst', options: { cacheName: 'font-files', cacheableResponse: { statuses: [0, 200] }, expiration: { maxEntries: 200, maxAgeSeconds: 31536000 } } }
        ]
      }
    })
  ]
});
