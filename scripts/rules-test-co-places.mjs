// '회사 안' 가게 보안 시험: coPlaces는 그 회사 사람·관리자만 읽고, 후기·사진은 '우리 회사만'·'나만 보기'로만 올라가는지 검사
// 실행: npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-co-places.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {collection,query,where,getDocs,getDoc,doc,setDoc,updateDoc,deleteDoc,writeBatch,serverTimestamp} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73',JPG='data:image/jpeg;base64,'+'A'.repeat(40);
const TM={u_a:'개발 · 김가',u_a2:'품질 · 박나',adm_a:'총무 · 정다',u_b:'보안 · 이나'};
const base=(uid,co,x={})=>({co,cat:'한식',lat:36.5,lng:127.3,price:'',reserve:false,by:TM[uid],ts:1,uid,name:'밥집',...x});
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('companies/ahnlab-com',{name:'B',origin:'판교',lat:37.4,lng:127.1,domains:['ahnlab.com'],uid:'x',ts:1,admins:['adm_b']});
 for(const [u,t] of Object.entries(TM))await S('users/'+u,{team:t,nm:t.split(' · ')[1],dept:t.split(' · ')[0],co:u==='u_b'?'ahnlab-com':'aumovio',agree:1,ts:1});
 await S('coPlaces/cop-base01',base('u_a','aumovio'));await S('coPlaces/cop-del001',base('u_a','aumovio'));await S('places/c111',base('u_a','aumovio'));
 await S('testers/t_a',{co:'aumovio'});await S('members/t_a',{co:'aumovio',via:'admin'});
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const A=ctx('u_a','kim@aumovio.com'),A2=ctx('u_a2','park@aumovio.com'),AD=ctx('adm_a','boss@aumovio.com'),B=ctx('u_b','lee@ahnlab.com'),BD=ctx('adm_b','boss@ahnlab.com'),SU=ctx(SUPER,'s@gmail.com'),G=env.unauthenticatedContext().firestore();
const TA=env.authenticatedContext('t_a',{email:'tester-a@example.com',email_verified:false}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,200))}};
const L=(d,co)=>getDocs(query(collection(d,'coPlaces'),where('co','==',co)));
// 읽기
await T('A list own',L(A,'aumovio'),true);
await T('A get own',getDoc(doc(A,'coPlaces/cop-base01')),true);
await T('tester A list own',L(TA,'aumovio'),true);
await T('super list A',L(SU,'aumovio'),true);
await T('guest list ✗',L(G,'aumovio'),false);
await T('guest list all ✗',getDocs(collection(G,'coPlaces')),false);
await T('guest get ✗',getDoc(doc(G,'coPlaces/cop-base01')),false);
await T('B list A ✗',L(B,'aumovio'),false);
await T('B get A ✗',getDoc(doc(B,'coPlaces/cop-base01')),false);
await T('B admin list A ✗',L(BD,'aumovio'),false);
await T('guest list places (그대로 공개)',getDocs(collection(G,'places')),true);
// 등록
const kk={kid:'12345',kurl:'https://place.map.kakao.com/12345'},nn=o=>{const x={...o};delete x.name;return x};
await T('A create manual',setDoc(doc(A,'coPlaces/cop-new0001'),base('u_a','aumovio')),true);
await T('A create kakao',setDoc(doc(A,'coPlaces/cop-new0002'),nn(base('u_a','aumovio',kk))),true);
await T('A create with ai',setDoc(doc(A,'coPlaces/cop-new0003'),base('u_a','aumovio',{menu:'국밥',ai:{f:['menu'],ts:1}})),true);
await T('A kakao with name ✗',setDoc(doc(A,'coPlaces/cop-new0004'),base('u_a','aumovio',kk)),false);
await T('A bad id ✗',setDoc(doc(A,'coPlaces/c12345678'),base('u_a','aumovio')),false);
await T('A for B ✗',setDoc(doc(A,'coPlaces/cop-new0005'),base('u_a','ahnlab-com')),false);
await T('A extra key ✗',setDoc(doc(A,'coPlaces/cop-new0006'),base('u_a','aumovio',{hid:false})),false);
await T('A cop- id in places ✗',setDoc(doc(A,'places/cop-new0007'),base('u_a','aumovio')),false);
await T('guest create ✗',setDoc(doc(G,'coPlaces/cop-new0008'),base('u_a','aumovio')),false);
await T('tester create ✗',setDoc(doc(TA,'coPlaces/cop-new0009'),base('u_a','aumovio')),false);
// 수정
const ed=(u,x)=>({...x,eby:TM[u],euid:u,ets:serverTimestamp()});
await T('A2 edit info',updateDoc(doc(A2,'coPlaces/cop-base01'),ed('u_a2',{menu:'국밥',price:'1인 9천원'})),true);
await T('A2 edit company ✗',updateDoc(doc(A2,'coPlaces/cop-base01'),ed('u_a2',{co:'ahnlab-com'})),false);
await T('B edit ✗',updateDoc(doc(B,'coPlaces/cop-base01'),ed('u_b',{menu:'x'})),false);
await T('A2 hide ✗',updateDoc(doc(A2,'coPlaces/cop-base01'),{hid:true}),false);
await T('admin hide',updateDoc(doc(AD,'coPlaces/cop-base01'),{hid:true}),true);
await T('admin unhide',updateDoc(doc(AD,'coPlaces/cop-base01'),{hid:false}),true);
await T('A2 clear own eby',updateDoc(doc(A2,'coPlaces/cop-base01'),{eby:''}),true);
await T('A own places by uid (탈퇴)',getDocs(query(collection(A,'coPlaces'),where('co','==','aumovio'),where('uid','==','u_a'))),true);
// 후기·사진
const rv=(u,co,vis,pid='cop-base01')=>({pid,n:TM[u],s:5,t:'맛있어요',d:'01.01',ts:1,uid:u,co,vis,likes:[],lc:0,cc:0});
await T('review co',setDoc(doc(A,'reviews/r_co'),rv('u_a','aumovio','co')),true);
await T('review me',setDoc(doc(A,'reviews/r_me'),rv('u_a','aumovio','me')),true);
await T('review all ✗',setDoc(doc(A,'reviews/r_all'),rv('u_a','aumovio','all')),false);
await T('review co→all ✗',updateDoc(doc(A,'reviews/r_co'),{vis:'all'}),false);
await T('B review ✗',setDoc(doc(B,'reviews/r_b'),rv('u_b','ahnlab-com','co')),false);
await T('guest read co review ✗',getDoc(doc(G,'reviews/r_co')),false);
const ph=(id,vis)=>{const b=writeBatch(A);b.set(doc(A,'photos/'+id),{pid:'cop-base01',th:JPG,uid:'u_a',by:TM.u_a,ts:1,likes:[],lc:0,co:'aumovio',vis});b.set(doc(A,'photoData/'+id),{img:JPG,uid:'u_a'});return b.commit()};
await T('photo co',ph('p_co','co'),true);
await T('photo all ✗',ph('p_all','all'),false);
await T('cover from co photo',updateDoc(doc(A2,'coPlaces/cop-base01'),{cover:JPG,coverId:'p_co'}),true);
await T('admin pin cover',updateDoc(doc(AD,'coPlaces/cop-base01'),{cover:JPG,coverId:'p_co',cpin:'p_co'}),true);
await T('A2 edit info with pinned cover',updateDoc(doc(A2,'coPlaces/cop-base01'),ed('u_a2',{memo:'좋아요'})),true);
await T('A2 clear eby with pinned cover (탈퇴)',updateDoc(doc(A2,'coPlaces/cop-base01'),{eby:''}),true);
await T('A clear by with pinned cover (탈퇴)',updateDoc(doc(A,'coPlaces/cop-base01'),{by:''}),true);
await T('co photo as public place cover ✗',updateDoc(doc(A2,'places/c111'),{cover:JPG,coverId:'p_co'}),false);
// 삭제
await T('B delete ✗',deleteDoc(doc(B,'coPlaces/cop-del001')),false);
await T('A2 delete ✗',deleteDoc(doc(A2,'coPlaces/cop-del001')),false);
await T('A delete own',deleteDoc(doc(A,'coPlaces/cop-del001')),true);
await env.cleanup();console.log(fail?`FAIL ${fail}`:'ALL PASS');process.exit(fail?1:0);
