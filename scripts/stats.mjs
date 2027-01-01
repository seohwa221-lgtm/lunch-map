// 현황 숫자 계산 → stats/summary 문서 (GitHub Actions가 매일 실행)
// - 숫자만 저장. 이름·메일·글 내용은 읽지도 저장하지도 않음 (필요한 칸만 골라 받음: 회사 번호·공개 범위·시각·좋아요 수 등)
// - stats 문서는 운영자와 '현황 보기 전용 계정'만 읽음 (firestore.rules의 STATS())
// - 공개 저장소라 실행 기록이 누구에게나 보임 → 숫자를 화면(로그)에 찍지 않음
import { api, listAll, fieldsOf } from './fs-admin.mjs';

const now = Date.now(), D7 = now - 7 * 86400000;
const [companies, testers, users, members, invites, roster, rosterKeys, cardReqs, places, coPlaces, cafes, reviews, comments, photos, follows, reports, meets, dms, bugs] = await Promise.all([
  listAll('companies', ['name', 'hidden']),
  listAll('testers', ['co']), // 운영자가 회사마다 만든 '일반 화면 보기' 시험 계정 → 가입자 수에서 뺌
  listAll('users', ['co', 'ts']),
  listAll('members', ['co', 'via', 'on', 'exp', 'ts']),
  listAll('invites', ['co', 'used', 'max', 'exp']),
  listAll('roster', ['co', 'uid']),
  listAll('rosterKeys', ['co']),
  listAll('cardReqs', ['co', 'st']),
  listAll('places', ['co']),
  listAll('coPlaces', ['co']), // '회사 안' 가게
  listAll('cafes', ['co']),
  listAll('reviews', ['co', 'vis', 'lc', 'cc', 'ts', 'hid']),
  listAll('comments', ['co', 'ts']),
  listAll('photos', ['co', 'vis', 'lc', 'ts']),
  listAll('follows', ['ts']),
  listAll('reports', ['co', 't']),
  listAll('meets', ['co', 'ts']),
  listAll('dms', ['ts']),
  listAll('bugs', ['ts']),
]);

const blank = () => ({
  users: 0, users7d: 0, testers: 0, places: 0, cafes: 0,
  reviews: 0, reviews7d: 0, reviewsAll: 0, reviewsCo: 0, reviewsMe: 0, reviewsHidden: 0,
  comments: 0, comments7d: 0, photos: 0, likes: 0, reports: 0, meets: 0,
  members: 0, viaCard: 0, viaInvite: 0, viaRoster: 0, viaAdmin: 0, viaLink: 0,
  links: 0, linksUsed: 0, linksExpired: 0, linksOpen: 0,
  invites: 0, invitesOpen: 0, inviteSeats: 0, inviteUsed: 0,
  roster: 0, rosterJoined: 0, cardWait: 0, cardNo: 0,
});
const cos = {};
for (const c of companies) cos[c.id] = { name: c.name || c.id, hidden: !!c.hidden || /^test-/.test(c.id), ...blank() };
const NONE = '_none'; // 회사가 없는(예전) 가입자
cos[NONE] = { name: '(회사 없음)', hidden: false, ...blank() };
const C = co => cos[co && cos[co] ? co : NONE];

const testerIds = new Set(testers.map(t => t.id));
for (const t of testers) C(t.co).testers++;
for (const u of users) { if (testerIds.has(u.id)) continue; const s = C(u.co); s.users++; if ((u.ts || 0) >= D7) s.users7d++; }
for (const p of places.concat(coPlaces)) C(p.co).places++;
for (const p of cafes) C(p.co).cafes++;
for (const r of reviews) {
  const s = C(r.co); s.reviews++; s.likes += r.lc || 0;
  if ((r.ts || 0) >= D7) s.reviews7d++;
  if (r.vis === 'all') s.reviewsAll++; else if (r.vis === 'co') s.reviewsCo++; else if (r.vis === 'me') s.reviewsMe++;
  if (r.hid) s.reviewsHidden++;
}
for (const c of comments) { const s = C(c.co); s.comments++; if ((c.ts || 0) >= D7) s.comments7d++; }
for (const p of photos) { const s = C(p.co); s.photos++; s.likes += p.lc || 0; }
for (const r of reports) C(r.co).reports++;
for (const m of meets) C(m.co).meets++;
for (const m of members) {
  if (testerIds.has(m.id)) continue; // 시험 계정의 소속 문서
  const s = C(m.co); s.members++;
  const k = { card: 'viaCard', invite: 'viaInvite', roster: 'viaRoster', admin: 'viaAdmin', link: 'viaLink' }[m.via];
  if (k) s[k]++;
  if (m.via === 'link') { s.links++; if (m.on) s.linksUsed++; else if ((m.exp || 0) < now) s.linksExpired++; else s.linksOpen++; }
}
for (const i of invites) {
  const s = C(i.co); s.invites++; s.inviteSeats += i.max || 0; s.inviteUsed += i.used || 0;
  if ((i.exp || 0) > now && (i.used || 0) < (i.max || 0)) s.invitesOpen++;
}
for (const r of roster) { const s = C(r.co); s.roster++; }
// 명단 중 실제로 가입(프로필이 생긴)한 사람: roster.uid가 있고 users에 그 번호가 있는 경우(초대 링크로 들어온 사람)
const userIds = new Set(users.map(u => u.id));
for (const r of roster) if (r.uid && userIds.has(r.uid)) C(r.co).rosterJoined++;
for (const c of cardReqs) { const s = C(c.co); if (c.st === 'wait') s.cardWait++; else if (c.st === 'no') s.cardNo++; }

// 합계: 숨김·시험 회사는 빼고
const total = blank();
for (const s of Object.values(cos)) if (!s.hidden) for (const k of Object.keys(total)) total[k] += s[k];
total.companies = Object.values(cos).filter(s => !s.hidden && s !== cos[NONE]).length;
total.follows = follows.length;
total.follows7d = follows.filter(f => (f.ts || 0) >= D7).length;
total.dms = dms.length;
total.bugs = bugs.length;
total.pendingLinkKeys = rosterKeys.length;

await api('PATCH', '/stats/summary', { fields: fieldsOf({ ts: now, at: new Date(now).toISOString(), total, cos }) });
console.log('현황 숫자를 저장했습니다 (회사', Object.keys(cos).length - 1, '곳)');
