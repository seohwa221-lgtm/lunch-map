// 사람 검색 보안 시험 (2026-12-18): 프로필 목록 조회는 같은 회사만(운영자는 전체), 다른 회사 사람 목록 금지, 메일(private)은 안 보임
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-people 'node scripts/rules-test-people.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,query,where,getDocs,getDoc,doc,setDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-people',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/ahnlab-com',{name:'B',origin:'판교',lat:37.4,lng:127.1,domains:['ahnlab.com'],uid:'x',ts:1,admins:['adm_b']});
 const U=(uid,team,co,email)=>Promise.all([S('users/'+uid,{team,nm:team.split(' · ')[1],dept:team.split(' · ')[0],co,agree:1,ts:1}),S('private/'+uid,{email,co,ts:1})]);
 await U('u_a1','개발 · 김가','aumovio','kim@aumovio.com');await U('u_a2','품질 · 박다','aumovio','park@aumovio.com');
 await U('adm_a','총무 · 최마','aumovio','boss@aumovio.com');await U('u_b1','보안 · 이나','ahnlab-com','lee@ahnlab.com');
 // 동료 초대로 들어온 개인 메일 사람 (aumovio)
 await U('u_inv','생산 · 한사','aumovio','han@gmail.com');await S('members/u_inv',{co:'aumovio',via:'invite',by:'u_a1',code:'abcdefghijkl',ts:1});
 // 시험 계정 (aumovio, 메일 인증 없음)
 await S('testers/t_a',{co:'aumovio',email:'tester-aumovio-x@example.com',pw:'p'.repeat(16),by:SUPER,ts:1});
 await S('members/t_a',{co:'aumovio',via:'admin',by:SUPER,ts:1});
 await S('users/t_a',{team:'시험 계정',co:'aumovio',agree:1,ts:1});
});
const ctx=(uid,email,v=true)=>env.authenticatedContext(uid,{email,email_verified:v}).firestore();
const A1=ctx('u_a1','kim@aumovio.com'),B1=ctx('u_b1','lee@ahnlab.com'),INV=ctx('u_inv','han@gmail.com'),
 TA=ctx('t_a','tester-aumovio-x@example.com',false),SU=ctx(SUPER,'seohwa@gmail.com'),
 NV=ctx('u_a1','kim@aumovio.com',false),NOCO=ctx('u_x','who@gmail.com'),G=env.unauthenticatedContext().firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const L=(db,co)=>getDocs(co===undefined?collection(db,'users'):query(collection(db,'users'),where('co','==',co)));
// 같은 회사 목록: 됨
await T('A1 lists own company users',L(A1,'aumovio'),true);
await T('B1 lists own company users',L(B1,'ahnlab-com'),true);
await T('invited member lists own company users',L(INV,'aumovio'),true);
await T('tester lists own company users',L(TA,'aumovio'),true);
await T('super lists all users',L(SU),true);
await T('super lists other company users',L(SU,'ahnlab-com'),true);
// 다른 회사·전체 목록: 안 됨
await T('A1 lists other company users ✗',L(A1,'ahnlab-com'),false);
await T('A1 lists all users ✗',L(A1),false);
await T('A1 lists users co in [both] ✗',getDocs(query(collection(A1,'users'),where('co','in',['aumovio','ahnlab-com']))),false);
await T('A1 lists users by name only ✗',getDocs(query(collection(A1,'users'),where('nm','==','이나'))),false);
await T('B1 lists aumovio users ✗',L(B1,'aumovio'),false);
await T('invited member lists other company ✗',L(INV,'ahnlab-com'),false);
await T('tester lists other company ✗',L(TA,'ahnlab-com'),false);
await T('unverified lists users ✗',L(NV,'aumovio'),false);
await T('no-company account lists users ✗',L(NOCO,'aumovio'),false);
await T('guest lists users ✗',L(G,'aumovio'),false);
// 프로필 한 개 열기는 예전과 같음 (전체 공개 후기 글쓴이 표시용)
await T('A1 gets colleague profile',getDoc(doc(A1,'users','u_a2')),true);
await T('A1 gets other company profile (by id, unchanged)',getDoc(doc(A1,'users','u_b1')),true);
await T('guest gets profile ✗',getDoc(doc(G,'users','u_a2')),false);
await T('no-company account gets own profile',getDoc(doc(NOCO,'users','u_x')),true);
// 메일은 검색에 안 나옴: private는 본인·관리자만
await T('A1 reads colleague email ✗',getDoc(doc(A1,'private','u_a2')),false);
await T('A1 lists private ✗',getDocs(query(collection(A1,'private'),where('co','==','aumovio'))),false);
await env.cleanup();
console.log(fail?`\n${fail} FAILED`:'\nALL PASS');process.exit(fail?1:0);
