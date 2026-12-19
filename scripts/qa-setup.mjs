// Claude 점검용 숨김 회사(test-qa)와 그 메일 도메인(lunchmap.test)을 유지합니다. 이미 있으면 필요한 칸만 맞춤
// - 점검 계정 qa-user@lunchmap.test(firestore.rules의 QA())가 이 회사의 회사 관리자 → 초대 링크·명단·명함 승인까지 실제 회사와 섞이지 않게 시험
// - hidden: true라 회사 고르기·회사 목록에 안 나옴 (운영자 화면에는 '숨김'으로 보임)
// - 운영자가 [시험 회사 지우기]로 지워도 다음 실행 때 다시 만들어짐
import { api, getDoc, fieldsOf } from './fs-admin.mjs';

const CO = 'test-qa', DOM = 'lunchmap.test';
const QA_USER = 'UuIxAavt6hhNzHtN2VorQWsezdJ3';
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
