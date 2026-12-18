import { cp, mkdir, rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const webDir = resolve(root, 'www');

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });

// The app is currently a static, single-page HTML application.
// Copy only the files referenced by the page. The browser PWA service worker
// is intentionally not bundled: native push must be implemented with APNs/FCM.
await cp(resolve(root, 'index.html'), resolve(webDir, 'index.html'));
await cp(resolve(root, 'manifest.webmanifest'), resolve(webDir, 'manifest.webmanifest'));
await cp(resolve(root, 'icons'), resolve(webDir, 'icons'), { recursive: true });

console.log('Mobile web assets prepared in ./www');
