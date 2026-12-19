// GitHub Actions에서 관리 권한(서비스 계정)으로 Firestore REST를 부르는 작은 도우미. stats.mjs·qa-setup.mjs가 같이 씀
// FIRESTORE_EMULATOR_HOST가 있으면 에뮬레이터로 시험 (관리자 토큰 'owner')
import { GoogleAuth } from 'google-auth-library';

const PROJECT = 'bugangmatjip';
const EMU = process.env.FIRESTORE_EMULATOR_HOST;
export const BASE = `${EMU ? 'http://' + EMU : 'https://firestore.googleapis.com'}/v1/projects/${PROJECT}/databases/(default)/documents`;
const client = EMU ? { getAccessToken: async () => ({ token: 'owner' }) }
  : await new GoogleAuth({ scopes: ['https://www.googleapis.com/auth/datastore'] }).getClient();

export async function api(method, url, body) {
  const { token } = await client.getAccessToken();
  const r = await fetch(url.startsWith('http') ? url : BASE + url, {
    method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 404) return null;
  const t = await r.text();
  // 공개 저장소라 실행 기록이 누구에게나 보임 → 오류에 문서 내용이 섞이지 않게 상태 코드만 남김
  if (!r.ok) throw new Error(`${method} ${url.split('?')[0].replace(BASE, '')} → ${r.status}`);
  return t ? JSON.parse(t) : {};
}

// Firestore REST 값 ↔ 보통 값
export function val(v) {
  if (!v) return undefined;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return Date.parse(v.timestampValue);
  if ('nullValue' in v) return null;
  if ('mapValue' in v) return obj(v.mapValue.fields || {});
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(val);
  return undefined;
}
export function obj(fields) { const o = {}; for (const [k, v] of Object.entries(fields || {})) o[k] = val(v); return o; }
export function enc(v) {
  if (v === null || v === undefined) return { nullValue: null };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (typeof v === 'string') return { stringValue: v };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(enc) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])) } };
}
export const fieldsOf = o => enc(o).mapValue.fields;

export async function getDoc(path) {
  const d = await api('GET', '/' + path);
  return d ? obj(d.fields) : null;
}
// 한 컬렉션의 문서를 전부, 필요한 칸만 (이름·메일 같은 칸은 아예 받지 않음)
export async function listAll(collectionId, fields) {
  const out = [];
  let last = null;
  for (;;) {
    const q = {
      from: [{ collectionId }],
      select: { fields: (fields.length ? fields : ['__name__']).map(fieldPath => ({ fieldPath })) },
      orderBy: [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }],
      limit: 500,
    };
    if (last) q.startAt = { values: [{ referenceValue: last }], before: false };
    const r = await api('POST', BASE + ':runQuery', { structuredQuery: q });
    const docs = (r || []).filter(x => x.document).map(x => x.document);
    for (const d of docs) out.push({ id: d.name.split('/').pop(), ...obj(d.fields) });
    if (docs.length < 500) return out;
    last = docs[docs.length - 1].name;
  }
}

// 한 칸 조건(같음·배열 포함)으로 찾은 문서들 (필요한 칸만)
export async function listWhere(collectionId, field, op, value, fields = []) {
  const q = {
    from: [{ collectionId }],
    where: { fieldFilter: { field: { fieldPath: field }, op, value: typeof value === 'string' ? { stringValue: value } : value } },
    select: { fields: (fields.length ? fields : ['__name__']).map(fieldPath => ({ fieldPath })) },
    limit: 1000,
  };
  const r = await api('POST', BASE + ':runQuery', { structuredQuery: q });
  return (r || []).filter(x => x.document).map(x => ({ id: x.document.name.split('/').pop(), ...obj(x.document.fields) }));
}
export const delDoc = path => api('DELETE', '/' + path);
