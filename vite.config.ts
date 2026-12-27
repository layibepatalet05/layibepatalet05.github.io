import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createHash } from 'node:crypto';

/**
 * Production-only Content-Security-Policy.
 * GitHub Pages cannot send HTTP headers, so the policy is injected as a <meta> tag.
 * The inline theme bootstrap script is allowed by its SHA-256 hash (no 'unsafe-inline').
 */
function contentSecurityPolicy(): Plugin {
  return {
    name: 'inject-csp',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
          (m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`,
        );
        const csp = [
          "default-src 'self'",
          `script-src 'self' ${hashes.join(' ')}`,
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: https://i.ytimg.com",
          "font-src 'self' data:",
          "frame-src https://www.youtube-nocookie.com",
          "connect-src 'self' https://formspree.io",
          "form-action 'self' https://formspree.io mailto:",
          "base-uri 'self'",
          "object-src 'none'",
        ].join('; ');
        return html.replace(
          '<meta charset="UTF-8" />',
          `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`,
        );
      },
    },
  };
}

// BASE_PATH is set by the GitHub Actions workflow:
//  - "/" for a user site (layibepatalet05.github.io)
//  - "/<repo>/" for a project site
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss(), contentSecurityPolicy()],
  build: { target: 'es2020', cssMinify: true },
});
