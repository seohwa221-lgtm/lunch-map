// 부강면 서버 기능 (Cloud Functions, 서울 지역). 배포: Cloud Shell에서 firebase deploy --only functions
// 지금 하는 일: 가게 지우기(deletePlace) — 등록한 사람이 지울 때 다른 사람 후기가 있으면 서버에서 막음
const {onCall, HttpsError} = require('firebase-functions/v2/https');
const {initializeApp} = require('firebase-admin/app');
const {getFirestore} = require('firebase-admin/firestore');
initializeApp();
const db = getFirestore();

// 운영자(서화)의 계정들. firestore.rules의 SUPER()·SELF()와 같아야 함
const SUPER = ['eCz6kMRV6XWWYydBk6g5kGGOtR73', '1XBuKNV57ZbvqpZhhGcuR338eHQ2'];
const SELF = SUPER.concat(['p8BVTemNx9TNwfrTH3BusmJKXsx1']);
const same = (a, b) => !!a && (a === b || (SELF.includes(a) && SELF.includes(b)));

exports.deletePlace = onCall({region: 'asia-northeast3', maxInstances: 2, memory: '256MiB'}, async (req) => {
  const uid = req.auth && req.auth.uid;
  if (!uid) throw new HttpsError('unauthenticated', '로그인이 필요해요');
  const id = String((req.data && req.data.id) || '');
  if (!/^[A-Za-z0-9_-]{1,40}$/.test(id)) throw new HttpsError('invalid-argument', '가게 번호가 맞지 않아요');
  const ref = db.doc('places/' + id);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpsError('not-found', '이미 없는 가게예요');
  const p = snap.data();
  const co = p.co ? await db.doc('companies/' + p.co).get() : null;
  const isMod = SUPER.includes(uid) || !!(co && co.exists && (co.data().admins || []).includes(uid));
  if (!isMod && !same(p.uid, uid)) throw new HttpsError('permission-denied', '등록한 사람이나 관리자만 지울 수 있어요');
  // 다른 사람 후기('나만 보기' 포함)가 하나라도 있으면 등록한 사람은 못 지움. 관리자는 지울 수 있음
  if (!isMod) {
    const rv = await db.collection('reviews').where('pid', '==', id).select('uid').get();
    if (rv.docs.some((d) => !same(d.get('uid'), uid))) {
      throw new HttpsError('failed-precondition', '다른 사람 후기가 있는 가게는 지울 수 없어요');
    }
  }
  await ref.delete();
  return {ok: true};
});
