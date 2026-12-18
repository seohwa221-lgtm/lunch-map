// 새 알림(notifs)을 휴대폰 푸시로 보냅니다. GitHub Actions가 5분마다 실행합니다.
// - Firebase 무료(Spark) 요금제는 Cloud Functions를 못 써서, 서버 역할을 GitHub Actions가 대신합니다.
// - 인증: 워크플로의 Workload Identity Federation(키 파일 없음) → 서비스 계정으로 Firestore REST 호출.
// - 푸시: 표준 Web Push(VAPID). 키는 처음 한 번 만들어 Firestore에 둡니다.
//     pushcfg/pub   {k: 공개 키}   ← 앱이 읽음
//     pushcfg/vapid {pub, priv}    ← 보안 규칙상 앱은 못 읽음, 서비스 계정만 읽음
// - 보낸 알림은 notifs 문서에 p:true 표시 → 두 번 보내지 않음.
// - 푸시 서버가 잠깐 안 될 때(네트워크 오류·429·5xx)는 p를 두지 않고 pt(시도 횟수)만 올려 다음 실행에 다시 보냄.
//   MAX_TRIES번까지 안 되면 그만 보냄(p:true). 기기 한 대라도 받았으면 다시 보내지 않음(같은 알림 두 번 방지).
import * as webpush from 'web-push';
import { GoogleAuth } from 'google-auth-library';

const PROJECT = 'bugangmatjip';
const APP_URL = 'https://seohwa221-lgtm.github.io/lunch-map/';
const SUBJECT = 'https://github.com/seohwa221-lgtm/lunch-map';
const MAX_TRIES = 3; // 일시 오류 때 최대 시도 횟수 (5분 간격 → 약 15분 동안)
const WINDOW_MS = 6 * 60 * 60 * 1000; // 최근 6시간 알림만 (Actions가 늦게 돌아도 놓치지 않게, 너무 옛날 것은 안 보냄)
// FIRESTORE_EMULATOR_HOST가 있으면 에뮬레이터로 시험 (관리자 토큰 'owner')
const EMU = process.env.FIRESTORE_EMULATOR_HOST;
const BASE = `${EMU ? 'http://' + EMU : 'https://firestore.googleapis.com'}/v1/projects/${PROJECT}/databases/(default)/documents`;

const client = EMU ? { getAccessToken: async () => ({ token: 'owner' }) }
  : await new GoogleAuth({ scopes: ['https://www.googleapis.com/auth/datastore'] }).getClient();
async function api(method, url, body) {
  const { token } = await client.getAccessToken();
  const r = await fetch(url.startsWith('http') ? url : BASE + url, {
    method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 404) return null;
  const t = await r.text();
  if (!r.ok) throw new Error(`${method} ${url} → ${r.status} ${t.slice(0, 300)}`);
  return t ? JSON.parse(t) : {};
}

// Firestore REST 값 ↔ 보통 값
function val(v) {
  if (!v) return undefined;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('mapValue' in v) return obj(v.mapValue.fields || {});
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(val);
  return undefined;
}
function obj(fields) { const o = {}; for (const [k, v] of Object.entries(fields || {})) o[k] = val(v); return o; }
const doc = d => ({ id: d.name.split('/').pop(), name: d.name, ...obj(d.fields) });
async function query(structuredQuery) {
  const r = await api('POST', BASE + ':runQuery', { structuredQuery });
  return (r || []).filter(x => x.document).map(x => doc(x.document));
}

// 1) VAPID 키 (없으면 처음 한 번 만듦)
let keys = await api('GET', '/pushcfg/vapid');
if (keys) keys = obj(keys.fields);
else {
  const k = webpush.generateVAPIDKeys();
  await api('PATCH', '/pushcfg/vapid?currentDocument.exists=false', { fields: { pub: { stringValue: k.publicKey }, priv: { stringValue: k.privateKey } } });
  keys = { pub: k.publicKey, priv: k.privateKey };
  console.log('VAPID 키를 새로 만들었어요');
}
// 앱이 읽는 공개 키도 항상 맞춰 둠
const pubDoc = await api('GET', '/pushcfg/pub');
if (!pubDoc || obj(pubDoc.fields).k !== keys.pub) await api('PATCH', '/pushcfg/pub', { fields: { k: { stringValue: keys.pub } } });
webpush.setVapidDetails(SUBJECT, keys.pub, keys.priv);

// 2) 아직 안 보낸 새 알림
const since = Date.now() - WINDOW_MS;
const fresh = (await query({
  from: [{ collectionId: 'notifs' }],
  where: { fieldFilter: { field: { fieldPath: 'ts' }, op: 'GREATER_THAN', value: { integerValue: String(since) } } },
})).filter(n => !n.p && !n.read);
console.log(`새 알림 ${fresh.length}개`);
if (!fresh.length) process.exit(0);

const KIND = { like: 'like', clike: 'like', comment: 'comment', follow: 'follow', meet: 'meet', meetx: 'meet', dm: 'dm' };
const markSent = n => api('PATCH', `/notifs/${n.id}?updateMask.fieldPaths=p&currentDocument.exists=true`, { fields: { p: { booleanValue: true } } }).catch(e => console.warn('표시 실패', n.id, e.message));
// 다음 실행에 다시 보내도록 시도 횟수만 기록 (MAX_TRIES에 닿으면 보낸 것으로 끝냄)
const markRetry = n => {
  const tries = (Number(n.pt) || 0) + 1;
  if (tries >= MAX_TRIES) { console.warn('여러 번 실패해 그만 보냄', n.id); return markSent(n); }
  retried++;
  return api('PATCH', `/notifs/${n.id}?updateMask.fieldPaths=pt&currentDocument.exists=true`, { fields: { pt: { integerValue: String(tries) } } }).catch(e => console.warn('재시도 표시 실패', n.id, e.message));
};
// 다시 보내 볼 만한 오류인지: 응답 없음(네트워크), 너무 많은 요청(429), 푸시 서버 오류(5xx)
const transient = e => !e.statusCode || e.statusCode === 429 || e.statusCode >= 500;
function message(n) {
  const who = (n.n || '동료').slice(0, 20);
  if (n.k === 'follow') return { title: '새 팔로워', body: `${who}님이 회원님을 팔로우하기 시작했어요`, url: APP_URL + '#/notifs' };
  if (n.k === 'comment') return { title: '새 댓글', body: `${who}님: ${(n.t || '').slice(0, 80)}`, url: APP_URL + (n.rid ? '#/post/' + n.rid : '#/notifs') };
  if (n.k === 'like') return { title: '좋아요', body: `${who}님이 회원님의 후기를 좋아해요`, url: APP_URL + (n.rid ? '#/post/' + n.rid : '#/notifs') };
  if (n.k === 'meet') return { title: '점심 모임', body: `${who}님이 ${(n.t || '').slice(0, 10)} 점심 모임에 참여했어요`, url: APP_URL + '#/meet' + (n.rid ? '/' + n.rid : '') };
  if (n.k === 'meetx') return { title: '점심 모임 취소', body: `${who}님이 ${(n.t || '').slice(0, 10)} 점심 모임을 취소했어요`, url: APP_URL + '#/meet' + (n.rid ? '/' + n.rid : '') };
  // 메시지: 내용은 알림에 담지 않음 (대화는 두 사람만 보도록, 알림 문서·휴대폰 알림에도 글은 없음)
  if (n.k === 'dm') return { title: '새 메시지', body: `${who}님이 메시지를 보냈어요`, url: APP_URL + '#/dm/' + encodeURIComponent(n.from || '') };
  if (n.k === 'clike') return { title: '좋아요', body: `${who}님이 회원님의 댓글을 좋아해요`, url: APP_URL + '#/notifs' };
  return { title: '부강 점심지도', body: '새 알림이 있어요', url: APP_URL + '#/notifs' };
}

// 3) 받는 사람별로 보내기
const byTo = new Map();
for (const n of fresh) { if (!byTo.has(n.to)) byTo.set(n.to, []); byTo.get(n.to).push(n); }
let sent = 0, gone = 0, retried = 0;
for (const [to, list] of byTo) {
  const u = await api('GET', `/users/${encodeURIComponent(to)}`);
  const np = (u && obj(u.fields).np) || {};
  const subs = np.push === false ? [] : await query({
    from: [{ collectionId: 'push' }],
    where: { fieldFilter: { field: { fieldPath: 'uid' }, op: 'EQUAL', value: { stringValue: to } } },
  });
  // 같은 사람의 팔로우 알림이 여러 장 있으면(예전 화면에서 껐다 켠 경우) 휴대폰에는 한 번만
  const followFrom = new Set();
  const want = list.filter(n => np[KIND[n.k] || n.k] !== false).sort((a, b) => a.ts - b.ts)
    .filter(n => n.k !== 'follow' || (!followFrom.has(n.from) && followFrom.add(n.from)));
  // 받는 사람의 안 읽은 알림 수 (홈 화면 아이콘 숫자)
  const unread = subs.length ? (await query({
    from: [{ collectionId: 'notifs' }],
    where: { compositeFilter: { op: 'AND', filters: [
      { fieldFilter: { field: { fieldPath: 'to' }, op: 'EQUAL', value: { stringValue: to } } },
      { fieldFilter: { field: { fieldPath: 'read' }, op: 'EQUAL', value: { booleanValue: false } } }] } },
  }).catch(() => [])).length : 0;
  // 한 번에 4개 넘게 쌓였으면 하나로 묶어서
  const msgs = want.length > 4
    ? [{ title: '부강 점심지도', body: `새 알림 ${want.length}개: ${[...new Set(want.map(n => n.n))].slice(0, 3).join(', ')}님 등`, url: APP_URL + '#/notifs', tag: 'many', ns: want }]
    : want.map(n => ({ ...message(n), tag: n.id, ns: [n] }));
  // 메시지마다: 받은 기기가 있는지(ok), 잠깐 안 된 기기가 있는지(later)
  const res = msgs.map(() => ({ ok: false, later: false }));
  for (const s of subs) {
    for (const [i, m] of msgs.entries()) {
      const { ns, ...payload } = m;
      try {
        await webpush.sendNotification({ endpoint: s.ep, keys: { p256dh: s.p256, auth: s.au } },
          JSON.stringify({ ...payload, badge: unread }), { TTL: 24 * 3600, urgency: 'normal' });
        sent++; res[i].ok = true;
      } catch (e) {
        if (e.statusCode === 404 || e.statusCode === 410) { // 앱 지움·알림 끔 등으로 없어진 기기
          await api('DELETE', `/push/${s.id}`).catch(() => {}); gone++; break;
        }
        if (transient(e)) res[i].later = true; // 그 밖의 4xx(형식·인증 문제)는 다시 보내도 안 되므로 끝냄
        console.warn('보내기 실패', e.statusCode || '', (e.body || e.message || '').toString().slice(0, 200));
      }
    }
  }
  // 어느 기기도 못 받았고 일시 오류였던 알림만 다음에 다시. 나머지(보냄·끈 종류·기기 없음·영구 오류)는 끝
  const again = new Set();
  for (const [i, m] of msgs.entries()) if (!res[i].ok && res[i].later) for (const n of m.ns) again.add(n.id);
  for (const n of list) {
    if (again.has(n.id)) await markRetry(n); else await markSent(n);
  }
}
console.log(`보냄 ${sent}건, 없어진 기기 정리 ${gone}개, 다음에 다시 보낼 알림 ${retried}개`);
