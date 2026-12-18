// 대표 사진 고정(cpin) 시험: 회사 관리자·운영자만 대표 사진을 고정·해제하고, 일반 사용자는 고정이 있으면 못 덮어씀.
// 고정한 사진이 지워지거나 숨겨지거나 전체 공개가 아니게 되면 일반 사용자도 좋아요 1등으로 되돌릴 수 있음.
// 가게(places, 누구나 읽음) 대표 사진은 전체 공개 사진만, 구내식당(cafes, 회사 사람만 읽음)은 나만 보기만 빼고.
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-cover-pin.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc,deleteDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
const th=c=>'data:image/jpeg;base64,'+c.repeat(40);
const ph=(pid,vis,c,o={})=>({pid,th:th(c),uid:'u_a',by:'개발 · 김가',ts:1,likes:[],lc:0,co:'aumovio',vis,...o});
const S=async(p,v)=>env.withSecurityRulesDisabled(c=>setDoc(doc(c.firestore(),p),v));
const U=async(p,v)=>env.withSecurityRulesDisabled(c=>updateDoc(doc(c.firestore(),p),v));
const D=async p=>env.withSecurityRulesDisabled(c=>deleteDoc(doc(c.firestore(),p)));
const SUP='eCz6kMRV6XWWYydBk6g5kGGOtR73';
await S('domains/aumovio.com',{co:'aumovio'});
await S('domains/ahnlab.com',{co:'ahnlab'});
await S('companies/aumovio',{name:'A',origin:'o',lat:36,lng:127,domains:['aumovio.com'],uid:'x',ts:1,admins:['u_adm']});
await S('companies/ahnlab',{name:'B',origin:'o',lat:37,lng:127,domains:['ahnlab.com'],uid:'y',ts:1,admins:['u_badm']});
for(const [u,t] of [['u_a','개발 · 김가'],['u_adm','관리 · 박가'],['u_b','보안 · 이가'],['u_badm','보안 · 최가'],[SUP,'운영 · 정가']])await S('users/'+u,{team:t});
const place={name:'x',cat:'한식',lng:127,lat:36,price:'',reserve:false,co:'aumovio',by:'개발 · 김가',uid:'u_a',ts:1};
await S('places/p1',place);
await S('photos/all1',ph('p1','all','A'));
await S('photos/all2',ph('p1','all','B'));
await S('photos/co1',ph('p1','co','C'));
await S('photos/me1',ph('p1','me','D'));
await S('photos/hid1',ph('p1','all','E',{hid:true}));
await S('photos/oth1',ph('p2','all','F'));
await S('cafes/caf-abcd',{co:'aumovio',site:'aumovio',name:'구내식당',lat:36,lng:127,uid:'u_adm',ts:1});
await S('photos/caf1',ph('caf-abcd','co','G'));
await S('photos/caf2',ph('caf-abcd','co','H'));
const ctx=(u,mail)=>env.authenticatedContext(u,{email:mail,email_verified:true}).firestore();
const A=ctx('u_a','kim@aumovio.com'),ADM=ctx('u_adm','park@aumovio.com'),B=ctx('u_b','lee@ahnlab.com'),BADM=ctx('u_badm','choi@ahnlab.com'),SU=ctx(SUP,'seo@aumovio.com');
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,200))}};
const cv=(id,c)=>id?{coverId:id,cover:th(c)}:{coverId:'',cover:''};
const up=(db,v,pid='p1',col='places')=>updateDoc(doc(db,col,pid),v);

// 고정 없을 때: 일반 사용자 좋아요 1등 맞추기
await T('user: cover = 전체 공개 사진 (예전 화면처럼 cpin 없이)',up(A,cv('all1','A')),true);
await T('user: cover = 전체 공개 사진 + cpin 빈칸',up(A,{...cv('all2','B'),cpin:''}),true);
await T('user: cover = 우리 회사만 사진 ✗ (가게 정보는 누구나 봄)',up(A,cv('co1','C')),false);
await T('user: cover = 나만 보기 사진 ✗',up(A,cv('me1','D')),false);
await T('user: cover = 숨긴 사진 ✗',up(A,cv('hid1','E')),false);
await T('user: cover = 다른 가게 사진 ✗',up(A,cv('oth1','F')),false);
await T('user: cover 작은 사진이 다름 ✗',up(A,{coverId:'all1',cover:th('Z')}),false);
await T('user: 대표 고정 ✗',up(A,{...cv('all1','A'),cpin:'all1'}),false);
await T('other company user: cover ✗',up(B,cv('all1','A')),false);
await T('user: 비우기',up(A,cv('','')),true);

// 관리자 고정
await T('admin: 우리 회사만 사진 고정 ✗',up(ADM,{...cv('co1','C'),cpin:'co1'}),false);
await T('admin: 숨긴 사진 고정 ✗',up(ADM,{...cv('hid1','E'),cpin:'hid1'}),false);
await T('admin: cpin과 cover가 다름 ✗',up(ADM,{...cv('all2','B'),cpin:'all1'}),false);
await T('admin: 고정하면서 다른 칸도 ✗',up(ADM,{...cv('all1','A'),cpin:'all1',memo:'x'}),false);
await T('other company admin: 고정 ✗',up(BADM,{...cv('all1','A'),cpin:'all1'}),false);
await T('admin: 전체 공개 사진 고정',up(ADM,{...cv('all1','A'),cpin:'all1'}),true);

// 고정 중에는 일반 사용자가 못 덮어씀
await T('user (pinned): 다른 사진으로 ✗',up(A,{...cv('all2','B'),cpin:''}),false);
await T('user (pinned): cover만 바꾸기(예전 화면) ✗',up(A,cv('all2','B')),false);
await T('user (pinned): 비우기 ✗',up(A,{...cv('',''),cpin:''}),false);
await T('user (pinned): 가게 정보 수정은 됨',up(A,{memo:'맛있음',eby:'개발 · 김가',euid:'u_a',ets:(await import('firebase/firestore')).serverTimestamp()}),true);

// 고정한 사진이 숨겨지면 일반 사용자가 되돌림
await U('photos/all1',{hid:true});
await T('user (pinned hidden): 좋아요 1등으로 되돌리기',up(A,{...cv('all2','B'),cpin:''}),true);
await U('photos/all1',{hid:false});
// 공개 범위가 바뀌면
await T('admin: 다시 고정',up(ADM,{...cv('all1','A'),cpin:'all1'}),true);
await U('photos/all1',{vis:'co'});
await T('user (pinned now co): cpin 남기고 바꾸기 ✗',up(A,cv('all2','B')),false);
await T('user (pinned now co): 되돌리기',up(A,{...cv('all2','B'),cpin:''}),true);
await U('photos/all1',{vis:'all'});
// 지워지면
await T('admin: 또 고정',up(ADM,{...cv('all1','A'),cpin:'all1'}),true);
await D('photos/all1');
await T('user (pinned deleted): 되돌리기',up(A,{...cv('all2','B'),cpin:''}),true);
await S('photos/all1',ph('p1','all','A'));

// 관리자 해제, 운영자
await T('super: 고정 (다른 회사 소속이어도 운영자)',up(SU,{...cv('all1','A'),cpin:'all1'}),true);
await T('admin: 고정 풀기 (좋아요 1등으로)',up(ADM,{...cv('all2','B'),cpin:''}),true);
await T('admin: 고정 풀고 비우기',up(ADM,{...cv('',''),cpin:''}),true);

// 가게 새로 만들 때 cpin 못 넣음
await T('user: 가게 만들기에 cpin ✗',setDoc(doc(A,'places','c123'),{...place,ts:2,cpin:'all1'}),false);

// 구내식당: 우리 회사만 사진도 대표 가능
await T('caf user: cover = 우리 회사만 사진',up(A,cv('caf1','G'),'caf-abcd','cafes'),true);
await T('caf user: 고정 ✗',up(A,{...cv('caf1','G'),cpin:'caf1'},'caf-abcd','cafes'),false);
await T('caf admin: 고정',up(ADM,{...cv('caf2','H'),cpin:'caf2'},'caf-abcd','cafes'),true);
await T('caf user (pinned): 바꾸기 ✗',up(A,{...cv('caf1','G'),cpin:''},'caf-abcd','cafes'),false);
await T('caf other company admin: 고정 ✗',up(BADM,{...cv('caf1','G'),cpin:'caf1'},'caf-abcd','cafes'),false);
await D('photos/caf2');
await T('caf user (pinned deleted): 되돌리기',up(A,{...cv('caf1','G'),cpin:''},'caf-abcd','cafes'),true);
await T('caf admin: 고정 풀기',up(ADM,{...cv('caf1','G'),cpin:''},'caf-abcd','cafes'),true);
await T('caf admin: 만들 때 cpin ✗',setDoc(doc(ADM,'cafes','caf-wxyz'),{co:'aumovio',site:'aumovio',name:'식당2',lat:36,lng:127,uid:'u_adm',ts:1,cpin:''}),false);

await env.cleanup();
console.log(fail?`${fail} FAIL`:'ALL PASS');process.exit(fail?1:0);
