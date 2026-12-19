import { compile } from '@tailwindcss/node';
import { Scanner } from '@tailwindcss/oxide';
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');

// 1. Tailwind CSS — scan sources for candidates, compile index.css
const scanner = new Scanner({
  sources: [
    { base: path.join(root, 'src'), pattern: '**/*.{tsx,ts,jsx,js,html}', negated: false },
    { base: root, pattern: 'index.html', negated: false },
  ],
});
const candidates = [...new Set(scanner.scan())];
const cssInput = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');
const compiled = await compile(cssInput, { base: root, onDependency: () => {} });
const cssOutput = compiled.build(candidates);

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'assets'), { recursive: true });
fs.writeFileSync(path.join(dist, 'assets/index.css'), cssOutput);

// 2. JS bundle — esbuild handles TS/JSX; CSS import is emptied (handled above)
await build({
  entryPoints: [path.join(root, 'src/main.tsx')],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  jsx: 'automatic',
  outfile: path.join(dist, 'assets/index.js'),
  loader: { '.css': 'empty' },
  alias: { '@': root },
  logLevel: 'info',
});

// 3. Copy root-relative assets referenced as "/src/assets/..." strings
fs.cpSync(path.join(root, 'src/assets'), path.join(dist, 'src/assets'), { recursive: true });

// 4. index.html — point at bundled assets
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
html = html.replace(
  '<script type="module" src="/src/main.tsx"></script>',
  '<link rel="stylesheet" href="/assets/index.css" />\n    <script type="module" src="/assets/index.js"></script>'
);
fs.writeFileSync(path.join(dist, 'index.html'), html);

console.log(`Built ${candidates.length} tailwind candidates -> dist/`);
