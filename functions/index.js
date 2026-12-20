// 부강면 서버 기능 (Cloud Functions, 서울 지역). 배포: Cloud Shell에서 npx firebase-tools deploy --only functions --project bugangmatjip
// fillPlace: 새로 등록한 가게의 빈칸(영업시간·대표 메뉴·주차)을 Gemini 3.1 Flash-Lite + 구글 검색으로 찾아 채움 (2026-12-20)
//  - API 키 없이 Vertex AI를 이 프로젝트 서비스 계정 권한으로 부름 (키를 숨길 곳이 필요 없음)
//  - 사람이 적은 칸은 절대 덮어쓰지 않고, 채운 칸은 places.ai.f 에 적어 화면에 'AI가 찾은 정보' 표시
//  - 같은 가게는 하루 한 번만, 같은 회사 사람만 부를 수 있음 (비용 지키기)
const {onCall, HttpsError} = require('firebase-functions/v2/https');
const {initializeApp} = require('firebase-admin/app');
const {getFirestore} = require('firebase-admin/firestore');
initializeApp();
const db = getFirestore();
const PROJECT = process.env.GCLOUD_PROJECT || 'bugangmatjip';
// 새 프로젝트에서는 Gemini 2.5가 막혀 있어(404) 3.1 Flash-Lite를 씀 (2026-12-21 확인)
const MODEL = 'gemini-3.1-flash-lite';
const FIELDS = {hours: 60, menu: 80, parking: 40, price: 20, rinfo: 40};
// 앱의 가격대 칩과 예약·대기 칩과 같은 값만 받음 (index.html의 PRICES·RINFOS)
const PRICES = ['1만원 미만', '1만원대', '2만원대', '3만원 이상'];
const RINFOS = ['전화 예약', '네이버 예약', '현장 대기', '대기 거의 없음'];
const DAY = 24 * 3600 * 1000;

const clean = (v, max) => String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, max);
// 영업시간은 앱처럼 한 줄에 하나씩(줄바꿈 유지). 60자를 넘으면 줄 단위로 자름
const cleanHours = (v) => {
  const lines = String(v == null ? '' : v).split(/\r?\n|\s*\/\s*/).map((x) => clean(x, 60)).filter(Boolean);
  let out = '';
  for (const l of lines) { const n = out ? out + '\n' + l : l; if (n.length > 60) break; out = n; }
  return out;
};
const UNSURE = /^(없음|모름|정보 ?없음|알 ?수 ?없음|확인 ?불가|unknown|n\/a|none|-)$/i;

async function askGemini(name, addr) {
  // 에뮬레이터 시험용: 가짜 답 (실제 배포에서는 FUNCTIONS_EMULATOR가 없어 쓰이지 않음)
  if (process.env.FUNCTIONS_EMULATOR === 'true' && process.env.FAKE_GEMINI) return JSON.parse(process.env.FAKE_GEMINI);
  const {GoogleGenAI} = require('@google/genai');
  const ai = new GoogleGenAI({vertexai: true, project: PROJECT, location: 'global'});
  const prompt = `한국 식당 "${name}" (주소: ${addr || '모름'})의 정보를 구글 검색으로 찾아 주세요.
이 가게의 정보라고 확실한 것만 적고, 다른 지점·비슷한 이름의 가게 정보는 쓰지 마세요. 모르면 빈 문자열("")로 두세요. 추측하지 마세요.
아래 JSON 한 개만, 다른 글 없이 답하세요.
{"hours":"영업시간. 줄마다 하나씩 \\n으로 나눠서. 예: 평일 11:00~21:00\\n브레이크 15:00~17:00\\n일요일 휴무 (60자 이내)","menu":"대표 메뉴와 가격 2~3개. 예: 순두부찌개 9천원, 제육볶음 1만원 (80자 이내)","parking":"주차. 예: 가게 앞 5대, 주차 불가 (40자 이내)","price":"점심 1인 가격대. 1만원 미만, 1만원대, 2만원대, 3만원 이상 중 하나만","reserve":"예약을 받으면 true, 안 받으면 false, 모르면 null","rinfo":"예약 방법. 전화 예약, 네이버 예약, 현장 대기 중 해당하는 것만 쉼표로"}`;
  const r = await ai.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: {tools: [{googleSearch: {}}], temperature: 0, maxOutputTokens: 800},
  });
  const t = (r.text || '').replace(/```(json)?/g, '');
  const m = t.match(/\{[\s\S]*\}/);
  if (!m) return {};
  try { return JSON.parse(m[0]); } catch (e) { return {}; }
}

// 메뉴판 사진 읽기 (2026-12-21): 사진 한 장을 Gemini에 보여 주고 대표 메뉴 3개와 가격을 받음. 검색은 안 씀
async function readMenu(b64, name) {
  if (process.env.FUNCTIONS_EMULATOR === 'true' && process.env.FAKE_MENU) return JSON.parse(process.env.FAKE_MENU);
  const {GoogleGenAI} = require('@google/genai');
  const ai = new GoogleGenAI({vertexai: true, project: PROJECT, location: 'global'});
  const prompt = `이 사진은 한국 식당 "${name}"의 메뉴판입니다. 메뉴판에 적힌 것만 읽어 주세요. 추측하지 마세요.
식사 메뉴 중 대표 메뉴 3개(사이드·음료·추가 사리는 빼고)를 이름과 1인분 가격(원, 숫자만)으로 적어 주세요.
메뉴판이 아니거나 글씨를 읽을 수 없으면 items를 빈 배열로 두세요.
아래 JSON 한 개만, 다른 글 없이 답하세요.
{"menu":true,"items":[{"n":"순두부찌개","p":9000}]}`;
  const r = await ai.models.generateContent({
    model: MODEL,
    contents: [{role: 'user', parts: [{inlineData: {mimeType: 'image/jpeg', data: b64}}, {text: prompt}]}],
    config: {temperature: 0, maxOutputTokens: 400},
  });
  const u = r.usageMetadata || {};
  console.log('menu tokens', JSON.stringify({in: u.promptTokenCount, out: u.candidatesTokenCount, think: u.thoughtsTokenCount}));
  const t = (r.text || '').replace(/```(json)?/g, '');
  const m = t.match(/\{[\s\S]*\}/);
  let j = {};
  if (m) { try { j = JSON.parse(m[0]); } catch (e) { j = {}; } }
  j.tok = {in: u.promptTokenCount || 0, out: (u.candidatesTokenCount || 0) + (u.thoughtsTokenCount || 0)};
  return j;
}
// 9000 → 9천원, 11000 → 1만 1천원, 9500 → 9,500원
function won(p) {
  if (p % 1000) return p.toLocaleString('ko-KR') + '원';
  const man = Math.floor(p / 10000), ch = (p % 10000) / 1000;
  return (man ? man + '만' + (ch ? ' ' : '원') : '') + (ch ? ch + '천원' : '');
}
function menuShape(j) {
  const items = (Array.isArray(j.items) ? j.items : [])
    .map((x) => ({n: clean(x && x.n, 20), p: Math.round(Number(x && x.p))}))
    .filter((x) => x.n && !UNSURE.test(x.n) && Number.isFinite(x.p) && x.p >= 1000 && x.p <= 300000)
    .slice(0, 3);
  if (!items.length) return {};
  let menu = '';
  for (const x of items) { const add = x.n + ' ' + won(x.p); const n = menu ? menu + ', ' + add : add; if (n.length > FIELDS.menu) break; menu = n; }
  const ps = items.map((x) => x.p).sort((a, b) => a - b), mid = ps[Math.floor((ps.length - 1) / 2)];
  const price = '1인 ' + (mid < 10000 ? PRICES[0] : mid < 20000 ? PRICES[1] : mid < 30000 ? PRICES[2] : PRICES[3]);
  return {menu, price};
}

// AI 답을 앱 칸 모양으로 다듬음 (모르는 값·앱 칩에 없는 값은 버림)
function shape(got) {
  const out = {};
  for (const k of Object.keys(FIELDS)) {
    let v = k === 'hours' ? cleanHours(got[k]) : clean(got[k], FIELDS[k]);
    if (k === 'price') { const m = PRICES.find((x) => v.includes(x)); v = m ? '1인 ' + m : ''; }
    if (k === 'rinfo') v = RINFOS.filter((x) => v.includes(x)).join(', ');
    if (v && !UNSURE.test(v)) out[k] = v;
  }
  if (got.reserve === true) out.reserve = true;
  return out;
}
// 미리보기(등록·수정 화면의 'AI로 빈칸 채우기' 버튼)는 한 사람이 하루 30번까지 (비용 지키기)
const PER_USER_DAY = 30;
async function useQuota(uid) {
  const day = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10); // 한국 날짜
  const ref = db.doc('aiuse/' + uid);
  return db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    const n = s.exists && s.get('d') === day ? (s.get('n') || 0) : 0;
    if (n >= PER_USER_DAY) return -1;
    tx.set(ref, {d: day, n: n + 1});
    return PER_USER_DAY - n - 1; // 오늘 남은 횟수 (화면에 보여 줌)
  });
}

exports.fillPlace = onCall({region: 'asia-northeast3', maxInstances: 2, memory: '256MiB', timeoutSeconds: 60}, async (req) => {
  const uid = req.auth && req.auth.uid;
  if (!uid) throw new HttpsError('unauthenticated', '로그인이 필요해요');
  const d = req.data || {};
  const name = clean(d.name, 30), addr = clean(d.addr, 80);
  if (!name) throw new HttpsError('invalid-argument', '가게 이름이 없어요');
  const me = await db.doc('users/' + uid).get();
  // 메뉴판 사진: 가게에 쓰지 않고 읽은 메뉴·가격대만 돌려줌. 하루 횟수에 같이 셈
  if (d.menuPhoto === true) {
    if (!me.exists || !me.get('co')) throw new HttpsError('permission-denied', '회사 로그인이 필요해요');
    const img = String(d.img || '');
    if (!/^[A-Za-z0-9+/=]{100,}$/.test(img) || img.length > 3000000) throw new HttpsError('invalid-argument', '사진이 맞지 않아요');
    const left = await useQuota(uid);
    if (left < 0) throw new HttpsError('resource-exhausted', '오늘은 AI 채우기를 다 썼어요');
    let j = {};
    try { j = await readMenu(img, name); } catch (e) { console.error('menu', e && e.message); return {vals: {}, left, skipped: 'error'}; }
    return {vals: menuShape(j), left, tok: j.tok || null};
  }
  // 미리보기: 가게에 쓰지 않고 찾은 값만 돌려줌. 사람이 화면에서 보고 고친 뒤 저장 (2026-12-21)
  if (d.preview === true) {
    if (!me.exists || !me.get('co')) throw new HttpsError('permission-denied', '회사 로그인이 필요해요');
    const left = await useQuota(uid);
    if (left < 0) throw new HttpsError('resource-exhausted', '오늘은 AI 채우기를 다 썼어요');
    let got = {};
    try { got = await askGemini(name, addr); } catch (e) { console.error('gemini', e && e.message); return {vals: {}, left, skipped: 'error'}; }
    return {vals: shape(got), left};
  }
  const id = String(d.id || '');
  if (!/^[A-Za-z0-9_-]{1,40}$/.test(id)) throw new HttpsError('invalid-argument', '가게 번호가 맞지 않아요');
  const ref = db.doc('places/' + id);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpsError('not-found', '없는 가게예요');
  const p = snap.data();
  if (!me.exists || me.get('co') !== p.co) throw new HttpsError('permission-denied', '같은 회사 사람만 쓸 수 있어요');
  if (p.ai && typeof p.ai.ts === 'number' && Date.now() - p.ai.ts < DAY) return {filled: [], skipped: 'recent'};
  const blank = Object.keys(FIELDS).filter((k) => !p[k]);
  if (!blank.length) return {filled: [], skipped: 'full'};
  // 하루 한 번 표시를 먼저 남겨 두 번 눌러도 두 번 부르지 않게
  await ref.update({ai: {f: (p.ai && Array.isArray(p.ai.f)) ? p.ai.f : [], ts: Date.now()}});
  let got = {};
  try { got = shape(await askGemini(name, addr)); } catch (e) { console.error('gemini', e && e.message); return {filled: [], skipped: 'error'}; }
  return db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists) return {filled: []};
    const cur = s.data(), up = {}, filled = [];
    for (const k of blank) if (got[k] && !cur[k]) { up[k] = got[k]; filled.push(k); }
    // 예약 가능: 지금 '예약 가능'이 꺼져 있고, AI가 예약을 받는다고 확실히 답했을 때만 켬
    if (got.reserve === true && !cur.reserve && !(cur.ai && Array.isArray(cur.ai.f) && cur.ai.f.includes('reserve'))) {
      up.reserve = true; filled.push('reserve');
    }
    const prev = (cur.ai && Array.isArray(cur.ai.f)) ? cur.ai.f : [];
    up.ai = {f: [...new Set(prev.concat(filled))], ts: (cur.ai && cur.ai.ts) || Date.now()};
    tx.update(ref, up);
    return {filled};
  });
});
