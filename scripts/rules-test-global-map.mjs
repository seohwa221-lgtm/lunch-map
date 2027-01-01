// 전체 지도 보안 시험: 다른 회사 사람이 회사 공개·나만 보기 후기/사진/댓글을 읽지 못하는지 검사
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-global-map.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,query,where,limit,getDocs,getDoc,doc,orderBy,updateDoc,deleteField} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const {setDoc}=await import('firebase/firestore');
 const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'o',lat:36,lng:127,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm1']});
 await S('companies/ahnlab-com',{name:'B',origin:'o',lat:36,lng:127,domains:['ahnlab.com'],uid:'x',ts:1});
 await S('users/u_a',{team:'T · A'});await S('users/u_b',{team:'T · B'});
 await S('places/p1',{name:'x',cat:'한식',lng:127,lat:36,co:'aumovio'});
 const r=(vis,co,uid)=>({pid:'p1',n:'n',s:5,t:'hello',d:'d',ts:1,uid,co,...(vis?{vis}:{})});
 await S('reviews/r_all',r('all','aumovio','u_a'));await S('reviews/r_co',r('co','aumovio','u_a'));await S('reviews/r_me',r('me','aumovio','u_a'));await S('reviews/r_legacy',r(null,'aumovio','u_a'));
 await S('reviews/b_all',r('all','ahnlab-com','u_b'));await S('reviews/b_co',r('co','ahnlab-com','u_b'));
 const ph=(vis,co,uid)=>({pid:'p1',th:'data:image/jpeg;base64,AAAA',uid,by:'x',ts:1,likes:[],lc:0,co,vis,rid:'r_all'});
 await S('photos/ph_all',ph('all','aumovio','u_a'));await S('photos/ph_co',ph('co','aumovio','u_a'));await S('photos/ph_me',ph('me','aumovio','u_a'));
 await S('comments/c_co',{rid:'r_co',co:'aumovio',vis:'co',uid:'u_a',n:'n',t:'t',ts:1});await S('comments/c_all',{rid:'r_all',co:'aumovio',vis:'all',uid:'u_a',n:'n',t:'t',ts:1});
 await S('photoData/ph_co',{img:'x',uid:'u_a'});
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const B=ctx('u_b','kim@ahnlab.com'),A=ctx('u_a','lee@aumovio.com'),G=env.unauthenticatedContext().firestore(),SU=ctx(SUPER,'seohwa@gmail.com');
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,100))}};
const C=(d,n)=>collection(d,n);
// 다른 회사(B=안랩 사용자)가 아우모비오 데이터를 읽기
await T('B get places',getDoc(doc(B,'places/p1')),true);
await T('B list places limit',getDocs(query(C(B,'places'),limit(600))),true);
await T('B get review all',getDoc(doc(B,'reviews/r_all')),true);
await T('B get review co ✗',getDoc(doc(B,'reviews/r_co')),false);
await T('B get review me ✗',getDoc(doc(B,'reviews/r_me')),false);
await T('B get review legacy(no vis) ✗',getDoc(doc(B,'reviews/r_legacy')),false);
await T('B list vis==all limit',getDocs(query(C(B,'reviews'),where('vis','==','all'),limit(1000))),true);
await T('B list unfiltered ✗',getDocs(query(C(B,'reviews'),limit(100))),false);
await T('B list vis in [all,co] ✗',getDocs(query(C(B,'reviews'),where('vis','in',['all','co']),limit(100))),false);
await T('B list co==aumovio&vis==co ✗',getDocs(query(C(B,'reviews'),where('co','==','aumovio'),where('vis','==','co'))),false);
await T('B list co==aumovio&vis in [all,co] ✗',getDocs(query(C(B,'reviews'),where('co','==','aumovio'),where('vis','in',['all','co']))),false);
await T('B list vis==me ✗',getDocs(query(C(B,'reviews'),where('vis','==','me'))),false);
await T('B list uid==u_a&vis==me ✗',getDocs(query(C(B,'reviews'),where('uid','==','u_a'),where('vis','==','me'))),false);
await T('B photos vis==all pid',getDocs(query(C(B,'photos'),where('pid','==','p1'),where('vis','==','all'))),true);
await T('B photos vis in [all,co] ✗',getDocs(query(C(B,'photos'),where('pid','==','p1'),where('vis','in',['all','co']))),false);
await T('B photos unfiltered ✗',getDocs(query(C(B,'photos'),where('pid','==','p1'))),false);
await T('B get photo co ✗',getDoc(doc(B,'photos/ph_co')),false);
await T('B get photo me ✗',getDoc(doc(B,'photos/ph_me')),false);
await T('B comments of co review ✗',getDocs(query(C(B,'comments'),where('rid','==','r_co'),where('vis','==','co'))),false);
await T('B get comment co ✗',getDoc(doc(B,'comments/c_co')),false);
await T('B comments of all review',getDocs(query(C(B,'comments'),where('rid','==','r_all'),where('vis','==','all'))),true);
await T('B photoData list ✗',getDocs(C(B,'photoData')),false);
// 비로그인
await T('guest places list',getDocs(query(C(G,'places'),limit(10))),true);
// 로그인 안 한 손님: '전체 공개' 후기만 (2027-01-01)
await T('guest reviews vis==all',getDocs(query(C(G,'reviews'),where('vis','==','all'))),true);
await T('guest get review all',getDoc(doc(G,'reviews/r_all')),true);
await T('guest reviews co+all, newest first (app query)',getDocs(query(C(G,'reviews'),where('co','==','aumovio'),where('vis','==','all'),orderBy('ts','desc'),limit(300))),true);
await T('guest reviews no filter ✗',getDocs(query(C(G,'reviews'),limit(10))),false);
await T('guest reviews vis in all,co ✗',getDocs(query(C(G,'reviews'),where('co','==','aumovio'),where('vis','in',['all','co']))),false);
await T('guest photos vis==all',getDocs(query(C(G,'photos'),where('vis','==','all'))),true);
await T('guest photos no filter ✗',getDocs(query(C(G,'photos'),limit(10))),false);
await T('guest comments vis==all ✗',getDocs(query(C(G,'comments'),where('vis','==','all'))),false);
await T('guest users list ✗',getDocs(query(C(G,'users'),where('co','==','aumovio'))),false);
await T('guest like on all review ✗',updateDoc(doc(G,'reviews/r_all'),{likes:['x'],lc:1}),false);
// 같은 회사는 기존대로
await T('A own co reviews',getDocs(query(C(A,'reviews'),where('co','==','aumovio'),where('vis','in',['all','co']))),true);
await T('A own me reviews',getDocs(query(C(A,'reviews'),where('uid','==','u_a'),where('vis','==','me'))),true);
await T('A get other co review co ✗',getDoc(doc(A,'reviews/b_co')),false);
await T('A get other co review all',getDoc(doc(A,'reviews/b_all')),true);
// 운영자: me는 운영자도 못 봄
await T('SU get me ✗ (u_a 글)',getDoc(doc(SU,'reviews/r_me')),false);
// 회사 색
await T('SU set color',updateDoc(doc(SU,'companies/aumovio'),{color:'#f26b1d'}),true);
await T('SU bad color ✗',updateDoc(doc(SU,'companies/aumovio'),{color:'red'}),false);
await T('SU remove color',updateDoc(doc(SU,'companies/aumovio'),{color:deleteField()}),true);
const ADM=ctx('adm1','boss@aumovio.com');
await T('company admin set color ✗',updateDoc(doc(ADM,'companies/aumovio'),{color:'#112233'}),false);
await T('company admin name edit still ok',updateDoc(doc(ADM,'companies/aumovio'),{name:'A2'}),true);
await T('B set color ✗',updateDoc(doc(B,'companies/aumovio'),{color:'#112233'}),false);
console.log(fail?`FAILED ${fail}`:'ALL PASS');await env.cleanup();process.exit(fail?1:0);
