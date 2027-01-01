// 큰 사진(photoData)·중간 사진(photoMd) 열람 시험: 작은 사진(photos)과 똑같이 회사·공개 범위를 따르는지
// 사진 번호(문서 ID)를 알아도 볼 권한이 없으면 못 열어야 함
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-pa 'node scripts/rules-test-photo-access.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,doc,setDoc,getDoc,getDocs,writeBatch,deleteDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-pa',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
const jp=n=>'data:image/jpeg;base64,'+'A'.repeat(n-23);
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'o',lat:36,lng:127,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/ahnlab-com',{name:'B',origin:'o',lat:37,lng:127,domains:['ahnlab.com'],uid:'x',ts:1,admins:['adm_b']});
 await S('users/u_a1',{team:'개발 · 김가'});
 // 사진 세 장: 전체 공개 / 우리 회사만 / 나만 보기
 for(const vis of ['all','co','me']){
  await S('photos/ph_'+vis,{pid:'p1',th:jp(100),uid:'u_a1',by:'개발 · 김가',ts:1,likes:[],lc:0,co:'aumovio',vis});
  await S('photoData/ph_'+vis,{img:jp(200),uid:'u_a1'});
  await S('photoMd/ph_'+vis,{img:jp(150),uid:'u_a1'});
 }
 await S('photos/ph_hid',{pid:'p1',th:jp(100),uid:'u_a1',by:'개발 · 김가',ts:1,likes:[],lc:0,co:'aumovio',vis:'all',hid:true});
 await S('photoData/ph_hid',{img:jp(200),uid:'u_a1'});await S('photoMd/ph_hid',{img:jp(150),uid:'u_a1'});
 // photos 문서 없이 남은 큰 사진(지우다 만 경우)
 await S('photoData/orphan',{img:jp(200),uid:'u_a1'});await S('photoMd/orphan',{img:jp(150),uid:'u_a1'});
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const A1=ctx('u_a1','kim@aumovio.com'),A2=ctx('u_a2','park@aumovio.com'),AD=ctx('adm_a','boss@aumovio.com'),
 B1=ctx('u_b1','lee@ahnlab.com'),BD=ctx('adm_b','boss@ahnlab.com'),SU=ctx(SUPER,'seohwa@gmail.com'),G=env.unauthenticatedContext().firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
for(const col of ['photoData','photoMd']){
 const g=(db,id)=>getDoc(doc(db,col,id));
 // 전체 공개: 로그인한 모든 회사 사람
 await T(`${col} all: same co`,g(A2,'ph_all'),true);
 await T(`${col} all: other co`,g(B1,'ph_all'),true);
 await T(`${col} all: guest`,g(G,'ph_all'),true);
 await T(`${col} all but hidden by admin: guest ✗`,g(G,'ph_hid'),false);
 // 우리 회사만: 같은 회사·그 회사 관리자·운영자만
 await T(`${col} co: same co`,g(A2,'ph_co'),true);
 await T(`${col} co: own co admin`,g(AD,'ph_co'),true);
 await T(`${col} co: super`,g(SU,'ph_co'),true);
 await T(`${col} co: other co ✗`,g(B1,'ph_co'),false);
 await T(`${col} co: other co admin ✗`,g(BD,'ph_co'),false);
 await T(`${col} co: guest ✗`,g(G,'ph_co'),false);
 // 나만 보기: 올린 사람·운영자만
 await T(`${col} me: owner`,g(A1,'ph_me'),true);
 await T(`${col} me: super`,g(SU,'ph_me'),true);
 await T(`${col} me: same co ✗`,g(A2,'ph_me'),false);
 await T(`${col} me: other co ✗`,g(B1,'ph_me'),false);
 // photos 문서가 없는 사진: 올린 사람·운영자만
 await T(`${col} orphan: owner`,g(A1,'orphan'),true);
 await T(`${col} orphan: super`,g(SU,'orphan'),true);
 await T(`${col} orphan: same co ✗`,g(A2,'orphan'),false);
 // 목록으로 한꺼번에는 누구도 못 가져옴
 await T(`${col} list ✗`,getDocs(collection(A1,col)),false);
}
// 앱과 같은 방식으로 올리고 바로 열고 지우기
{const ref=doc(collection(A1,'photos'));const b=writeBatch(A1);
 b.set(ref,{pid:'p1',th:jp(1000),uid:'u_a1',by:'개발 · 김가',ts:Date.now(),likes:[],lc:0,co:'aumovio',vis:'co'});
 b.set(doc(A1,'photoData',ref.id),{img:jp(2000),uid:'u_a1'});b.set(doc(A1,'photoMd',ref.id),{img:jp(1500),uid:'u_a1'});
 await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'places/p1'),{name:'x',cat:'한식',lng:127,lat:36,co:'aumovio'})});
 await T('upload photo (app batch)',b.commit(),true);
 await T('same co opens new photoMd',getDoc(doc(A2,'photoMd',ref.id)),true);
 await T('other co opens new photoData ✗',getDoc(doc(B1,'photoData',ref.id)),false);
 const d=writeBatch(A1);d.delete(doc(A1,'photoData',ref.id));d.delete(doc(A1,'photoMd',ref.id));d.delete(ref);
 await T('owner deletes photo (app batch)',d.commit(),true);}
await env.cleanup();
console.log(fail?`${fail} FAIL`:'ALL PASS');process.exit(fail?1:0);
