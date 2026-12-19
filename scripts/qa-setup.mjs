// Claude 점검용 숨김 회사(test-qa)와 그 메일 도메인(lunchmap.test)을 유지합니다. 이미 있으면 필요한 칸만 맞춤
// - 점검 계정 qa-user@lunchmap.test(firestore.rules의 QA())가 이 회사의 회사 관리자 → 초대 링크·명단·명함 승인까지 실제 회사와 섞이지 않게 시험
// - hidden: true라 회사 고르기·회사 목록에 안 나옴 (운영자 화면에는 '숨김'으로 보임)
// - 운영자가 [시험 회사 지우기]로 지워도 다음 실행 때 다시 만들어짐
// - 매번 점검용 회사의 시험 데이터를 비움: 가게·후기·댓글·사진·신고·모임·초대·명단, 점검 계정이 아닌 가입자(초대 링크 시험 계정 등)의
//   프로필·소속, 점검 계정끼리의 팔로우·알림·메시지. 점검 계정(QA) 자신의 프로필은 남겨 다음 점검에 다시 씀
//   (Firebase 로그인 계정 자체는 이 권한으로 못 지움: 초대 링크 시험으로 생긴 example.com 계정은 콘솔에서 지우거나 그대로 둬도 무해)
import { api, getDoc, fieldsOf, listWhere, delDoc } from './fs-admin.mjs';

const CO = 'test-qa', DOM = 'lunchmap.test';
const QA_USER = 'UuIxAavt6hhNzHtN2VorQWsezdJ3';
const QA = [QA_USER, 'kkvXum76ObY5EFlzKQzZZQFeTmI3']; // firestore.rules의 QA()와 같음
const cur = await getDoc('companies/' + CO);
if (!cur) {
  // 위치는 첫 회사(아우모비오) 근처: 주변 카카오 가게로 등록 흐름을 시험할 수 있게
  const base = (await getDoc('companies/aumovio')) || { lat: 36.53, lng: 127.37 };
  await api('PATCH', `/companies/${CO}?currentDocument.exists=false`, { fields: fieldsOf({
    name: '점검용 회사(Claude)', origin: '점검 정문', addr: '', lat: base.lat, lng: base.lng,
    domains: [DOM], admins: [QA_USER], uid: QA_USER, ts: Date.now(), hidden: true,
  }) });
  console.log('점검용 회사를 만들었습니다');
} else {
  const admins = (cur.admins || []).includes(QA_USER) ? cur.admins : [...(cur.admins || []), QA_USER];
  await api('PATCH', `/companies/${CO}?updateMask.fieldPaths=hidden&updateMask.fieldPaths=admins&updateMask.fieldPaths=domains`,
    { fields: fieldsOf({ hidden: true, admins, domains: [DOM] }) });
  console.log('점검용 회사 확인');
}
const d = await getDoc('domains/' + DOM);
if (!d || d.co !== CO) await api('PATCH', `/domains/${DOM}`, { fields: fieldsOf({ co: CO }) });
console.log('점검용 도메인 확인');

// ---------- 점검용 회사 시험 데이터 비우기 ----------
let n = 0;
const del = async path => { await delDoc(path); n++; };
for (const c of ['places', 'cafes', 'reviews', 'comments', 'reports', 'meets', 'ivs', 'invites', 'roster', 'rosterKeys', 'cardReqs', 'siteReqs'])
  for (const d of await listWhere(c, 'co', 'EQUAL', CO)) await del(`${c}/${d.id}`);
for (const d of await listWhere('photos', 'co', 'EQUAL', CO)) { await del(`photoData/${d.id}`); await del(`photoMd/${d.id}`); await del(`photos/${d.id}`); }
for (const d of await listWhere('sites', 'co', 'EQUAL', CO)) await del(`sites/${d.id}`);
// 점검 계정이 아닌 이 회사 가입자: 프로필·가입 정보·소속
const others = new Set();
for (const c of ['users', 'private', 'members']) for (const d of await listWhere(c, 'co', 'EQUAL', CO)) if (!QA.includes(d.id)) { others.add(d.id); await del(`${c}/${d.id}`); }
const mine = new Set([...QA, ...others]);
// 점검 계정·시험 가입자끼리의 팔로우·알림·메시지 (실제 사용자와 얽힌 기록은 건드리지 않음)
for (const u of mine) {
  for (const d of await listWhere('follows', 'a', 'EQUAL', u, ['a', 'b'])) if (mine.has(d.b)) await del(`follows/${d.id}`);
  for (const d of await listWhere('notifs', 'to', 'EQUAL', u, ['to', 'from'])) if (!d.from || mine.has(d.from)) await del(`notifs/${d.id}`);
  for (const d of await listWhere('dms', 'u', 'ARRAY_CONTAINS', u, ['u'])) if ((d.u || []).every(x => mine.has(x))) {
    for (const m of await api('GET', `/dms/${d.id}/m?pageSize=300&mask.fieldPaths=ts`).then(r => (r && r.documents) || [])) await delDoc(`dms/${d.id}/m/${m.name.split('/').pop()}`);
    await del(`dms/${d.id}`);
  }
  for (const d of await listWhere('blocks', 'a', 'EQUAL', u)) await del(`blocks/${d.id}`);
}
console.log('점검용 회사 시험 데이터 정리 완료');
