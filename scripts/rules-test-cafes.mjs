// 구내식당 보안 시험: 구내식당(cafes)은 그 회사 사람·관리자만 보고, 관리자만 등록하고, 후기·사진은 '우리 회사만'·'나만 보기'로만 올라가는지 검사
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-cafes.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,query,where,getDocs,getDoc,doc,setDoc,updateDoc,deleteDoc,writeBatch} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
const JPG='data:image/jpeg;base64,'+'A'.repeat(40);
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/ahnlab-com',{name:'B',origin:'판교',lat:37.4,lng:127.1,domains:['ahnlab.com'],uid:'x',ts:1,admins:['adm_b']});
 await S('sites/aumovio--seoul1',{co:'aumovio',name:'서울',addr:'서울',lat:37.5,lng:127.0,uid:'adm_a',ts:1});
 await S('sites/ahnlab-com--x1y2',{co:'ahnlab-com',name:'B2',addr:'',lat:37.3,lng:127.0,uid:'adm_b',ts:1});
 await S('users/u_a',{team:'개발 · 김가',nm:'김가',dept:'개발',co:'aumovio',agree:1,ts:1});
 await S('users/u_b',{team:'보안 · 이나',nm:'이나',dept:'보안',co:'ahnlab-com',agree:1,ts:1});
 await S('users/adm_a',{team:'총무 · 정다',nm:'정다',dept:'총무',co:'aumovio',agree:1,ts:1});
 await S('places/c111',{co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:'개발 · 김가',ts:1,uid:'u_a',name:'밥집'});
 await S('cafes/caf-base01',{co:'aumovio',site:'aumovio',name:'본관 구내식당',lat:36.5,lng:127.3,uid:'adm_a',ts:1});
 await S('cafes/caf-bcafe1',{co:'ahnlab-com',site:'ahnlab-com',name:'B 식당',lat:37.4,lng:127.1,uid:'adm_b',ts:1});
 // 시험 계정(보기 전용)
 await S('testers/t_a',{co:'aumovio'});await S('members/t_a',{co:'aumovio',via:'admin'});
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const A=ctx('u_a','kim@aumovio.com'),B=ctx('u_b','lee@ahnlab.com'),AD=ctx('adm_a','boss@aumovio.com'),BD=ctx('adm_b','boss@ahnlab.com'),SU=ctx(SUPER,'seohwa@gmail.com'),G=env.unauthenticatedContext().firestore();
const TA=env.authenticatedContext('t_a',{email:'tester-a@example.com',email_verified:false}).firestore();
const UV=env.authenticatedContext('u_nv',{email:'nv@aumovio.com',email_verified:false}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const caf=(co,x={})=>({co,site:co,name:'구내식당',lat:co==='aumovio'?36.5:37.4,lng:127.2,uid:'adm_a',ts:Date.now(),...x});

// 읽기
await T('member A list own cafes',getDocs(query(collection(A,'cafes'),where('co','==','aumovio'))),true);
await T('member A get own cafe',getDoc(doc(A,'cafes/caf-base01')),true);
await T('tester A list own cafes',getDocs(query(collection(TA,'cafes'),where('co','==','aumovio'))),true);
await T('member B list A cafes ✗',getDocs(query(collection(B,'cafes'),where('co','==','aumovio'))),false);
await T('member B get A cafe ✗',getDoc(doc(B,'cafes/caf-base01')),false);
await T('guest list A cafes ✗',getDocs(query(collection(G,'cafes'),where('co','==','aumovio'))),false);
await T('guest get A cafe ✗',getDoc(doc(G,'cafes/caf-base01')),false);
await T('unverified A get cafe ✗',getDoc(doc(UV,'cafes/caf-base01')),false);
await T('member A list all cafes (전체 지도처럼) ✗',getDocs(collection(A,'cafes')),false);
await T('super list B cafes',getDocs(query(collection(SU,'cafes'),where('co','==','ahnlab-com'))),true);
await T('super list all cafes',getDocs(collection(SU,'cafes')),true);
await T('admin B list A cafes ✗',getDocs(query(collection(BD,'cafes'),where('co','==','aumovio'))),false);

// 등록·수정·삭제
await T('admin A create cafe (main site)',setDoc(doc(AD,'cafes/caf-new001'),caf('aumovio')),true);
await T('admin A create cafe (other site)',setDoc(doc(AD,'cafes/caf-new002'),caf('aumovio',{site:'aumovio--seoul1',hours:'11:30~13:00',memo:'B동 2층'})),true);
await T('admin A create cafe on B site ✗',setDoc(doc(AD,'cafes/caf-new003'),caf('aumovio',{site:'ahnlab-com--x1y2'})),false);
await T('admin A create cafe for B ✗',setDoc(doc(AD,'cafes/caf-new004'),caf('ahnlab-com')),false);
await T('admin A bad id ✗',setDoc(doc(AD,'cafes/new005'),caf('aumovio')),false);
await T('admin A extra key ✗',setDoc(doc(AD,'cafes/caf-new006'),caf('aumovio',{menu:'x'})),false);
await T('admin A outside Korea ✗',setDoc(doc(AD,'cafes/caf-new007'),caf('aumovio',{lat:10})),false);
await T('admin A with cover on create ✗',setDoc(doc(AD,'cafes/caf-new008'),caf('aumovio',{cover:JPG,coverId:'x'})),false);
await T('admin A uid mismatch ✗',setDoc(doc(AD,'cafes/caf-new009'),caf('aumovio',{uid:'u_a'})),false);
await T('member A create cafe ✗',setDoc(doc(A,'cafes/caf-new010'),caf('aumovio',{uid:'u_a'})),false);
await T('member B create cafe ✗',setDoc(doc(B,'cafes/caf-new011'),caf('ahnlab-com',{uid:'u_b'})),false);
await T('super create cafe for B',setDoc(doc(SU,'cafes/caf-su0001'),caf('ahnlab-com',{uid:SUPER})),true);
await T('admin A edit name/hours',updateDoc(doc(AD,'cafes/caf-new001'),{name:'1공장 식당',hours:'11:30~13:00',memo:''}),true);
await T('admin A move to other site',updateDoc(doc(AD,'cafes/caf-new001'),{site:'aumovio--seoul1',lat:37.5,lng:127.0}),true);
await T('admin A move company ✗',updateDoc(doc(AD,'cafes/caf-new001'),{co:'ahnlab-com'}),false);
await T('admin A long name ✗',updateDoc(doc(AD,'cafes/caf-new001'),{name:'가'.repeat(31)}),false);
await T('member A edit name ✗',updateDoc(doc(A,'cafes/caf-new001'),{name:'x'}),false);
await T('admin B edit A cafe ✗',updateDoc(doc(BD,'cafes/caf-new001'),{name:'x'}),false);
await T('admin B delete A cafe ✗',deleteDoc(doc(BD,'cafes/caf-new002')),false);
await T('member A delete cafe ✗',deleteDoc(doc(A,'cafes/caf-new002')),false);
await T('admin A delete cafe',deleteDoc(doc(AD,'cafes/caf-new002')),true);

// 후기
const rv=(pid,vis,x={})=>({pid,n:'개발 · 김가',s:4,t:'맛있어요',d:'12/17',ts:Date.now(),uid:'u_a',co:'aumovio',vis,likes:[],lc:0,cc:0,...x});
await T('A review own cafe (co)',setDoc(doc(A,'reviews/r_caf1'),rv('caf-base01','co')),true);
await T('A review own cafe (me)',setDoc(doc(A,'reviews/r_caf2'),rv('caf-base01','me')),true);
await T('A review own cafe (all) ✗',setDoc(doc(A,'reviews/r_caf3'),rv('caf-base01','all')),false);
await T('A review B cafe ✗',setDoc(doc(A,'reviews/r_caf4'),rv('caf-bcafe1','co')),false);
await T('A review missing cafe ✗',setDoc(doc(A,'reviews/r_caf5'),rv('caf-nope99','co')),false);
await T('B review A cafe ✗',setDoc(doc(B,'reviews/r_caf6'),rv('caf-base01','co',{uid:'u_b',n:'보안 · 이나',co:'ahnlab-com'})),false);
await T('tester review cafe ✗',setDoc(doc(TA,'reviews/r_caf7'),rv('caf-base01','co',{uid:'t_a'})),false);
await T('A review normal place (all) still ok',setDoc(doc(A,'reviews/r_pl1'),rv('c111','all')),true);
await T('A change cafe review to all ✗',updateDoc(doc(A,'reviews/r_caf1'),{vis:'all'}),false);
await T('A change cafe review to me',updateDoc(doc(A,'reviews/r_caf1'),{vis:'me'}),true);
await T('A change cafe review back to co',updateDoc(doc(A,'reviews/r_caf1'),{vis:'co'}),true);
await T('A edit cafe review text',updateDoc(doc(A,'reviews/r_caf1'),{t:'오늘은 별로',s:2}),true);
await T('B read A cafe review ✗',getDoc(doc(B,'reviews/r_caf1')),false);
await T('guest read A cafe review ✗',getDoc(doc(G,'reviews/r_caf1')),false);
await T('tester A read cafe review',getDoc(doc(TA,'reviews/r_caf1')),true);
await T('B list all-public reviews (전체 회사 피드)',getDocs(query(collection(B,'reviews'),where('vis','==','all'))),true);

// 사진
const ph=(pid,vis,id,x={})=>{const b=writeBatch(A);b.set(doc(A,'photos/'+id),{pid,th:JPG,uid:'u_a',by:'개발 · 김가',ts:Date.now(),likes:[],lc:0,co:'aumovio',vis,...x});b.set(doc(A,'photoData/'+id),{img:JPG,uid:'u_a'});b.set(doc(A,'photoMd/'+id),{img:JPG,uid:'u_a'});return b.commit()};
await T('A photo on cafe (co)',ph('caf-base01','co','p_caf1'),true);
await T('A photo on cafe with review (co)',ph('caf-base01','co','p_caf2',{rid:'r_caf1'}),true);
await T('A photo on cafe (all) ✗',ph('caf-base01','all','p_caf3'),false);
await T('A photo on B cafe ✗',ph('caf-bcafe1','co','p_caf4'),false);
await T('A photo cafe vis to all ✗',updateDoc(doc(A,'photos/p_caf1'),{vis:'all'}),false);
await T('A photo cafe vis to me',updateDoc(doc(A,'photos/p_caf1'),{vis:'me'}),true);
await T('A photo cafe vis back to co',updateDoc(doc(A,'photos/p_caf1'),{vis:'co'}),true);
await T('B read cafe photo ✗',getDoc(doc(B,'photos/p_caf1')),false);
// 목록 그림(cover)
await T('A set cafe cover from its photo',updateDoc(doc(A,'cafes/caf-base01'),{cover:JPG,coverId:'p_caf1'}),true);
await T('A set cafe cover from other photo ✗',updateDoc(doc(A,'cafes/caf-base01'),{cover:JPG,coverId:'nope'}),false);
await T('B set A cafe cover ✗',updateDoc(doc(B,'cafes/caf-base01'),{cover:'',coverId:''}),false);
await T('A clear cafe cover',updateDoc(doc(A,'cafes/caf-base01'),{cover:'',coverId:''}),true);
// 가게 문서 이름이 caf-로 시작하면 안 됨
await T('A create place named caf- ✗',setDoc(doc(A,'places/caf-fake01'),{co:'aumovio',cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:'개발 · 김가',ts:1,uid:'u_a',name:'가짜'}),false);
// 신고는 그대로
await T('A report cafe review',setDoc(doc(A,'reports/review_r_caf2_u_a'),{t:'review',id:'r_caf2',uid:'u_a',why:'기타',ts:1,co:'aumovio'}),true);

// 구내식당 없음 표시(nocaf): 회사 관리자만, 참/거짓만
await T('admin A mark main site no cafeteria',updateDoc(doc(AD,'companies/aumovio'),{nocaf:true}),true);
await T('admin A unmark main site',updateDoc(doc(AD,'companies/aumovio'),{nocaf:false}),true);
await T('admin A mark other site no cafeteria',updateDoc(doc(AD,'sites/aumovio--seoul1'),{nocaf:true}),true);
await T('admin A nocaf not bool ✗',updateDoc(doc(AD,'sites/aumovio--seoul1'),{nocaf:'yes'}),false);
await T('admin A company nocaf not bool ✗',updateDoc(doc(AD,'companies/aumovio'),{nocaf:1}),false);
await T('member A mark no cafeteria ✗',updateDoc(doc(A,'sites/aumovio--seoul1'),{nocaf:false}),false);
await T('member A mark company no cafeteria ✗',updateDoc(doc(A,'companies/aumovio'),{nocaf:true}),false);
await T('admin B mark A site ✗',updateDoc(doc(BD,'sites/aumovio--seoul1'),{nocaf:false}),false);

console.log(fail?`${fail} FAILED`:'ALL PASS');
await env.cleanup();process.exit(fail?1:0);
