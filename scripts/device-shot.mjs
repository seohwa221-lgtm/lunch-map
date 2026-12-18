// 사용법: node scripts/device-shot.mjs [주소] [기기이름] [저장파일.png] [#/해시경로]
// 예)    node scripts/device-shot.mjs http://localhost:8080/index.html "iPhone 15" /tmp/a.png
// 기기 이름은 playwright 기본 목록(chromium.devices)에서 고릅니다. 'list' 를 넣으면 목록을 보여줍니다.
// 주의: 화면 크기·터치·사용자 에이전트를 흉내 낼 뿐, 진짜 iOS/안드로이드가 아닙니다.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
// playwright 가 프로젝트에 설치돼 있지 않아도(전역 설치) 찾아서 쓰도록 합니다.
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); }
catch { pw = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright'); }
const { chromium, devices } = pw;

const [url = 'http://localhost:8080/index.html', name = 'iPhone 15', out = '/tmp/device.png', hash = ''] = process.argv.slice(2);
if (url === 'list') { console.log(Object.keys(devices).filter(k => !k.includes('landscape')).join('\n')); process.exit(0); }
const profile = devices[name];
if (!profile) { console.error(`없는 기기: ${name}\n'list' 로 목록 확인`); process.exit(1); }

// 안드로이드 프로필은 크롬, 아이폰 프로필은 사파리 '모양'(엔진은 둘 다 크로미엄)
const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
const browser = await chromium.launch({ proxy });
const ctx = await browser.newContext({ ...profile, defaultBrowserType: undefined, locale: 'ko-KR', deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errs = [];
page.on('pageerror', e => errs.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
await page.goto(url + hash, { waitUntil: 'load' });
await page.waitForTimeout(2500);
await page.screenshot({ path: out });
console.log(`저장: ${out} (${profile.viewport.width}x${profile.viewport.height}, touch=${profile.hasTouch})`);
if (errs.length) console.log('오류 로그:\n' + errs.slice(0, 8).join('\n'));
await browser.close();
