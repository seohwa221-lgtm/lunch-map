// 이름 선택 보안 시험 (2026-12-18): 가입할 때 팀만 적어도 됨(nm '' · team == dept), 이름을 넣으면 '팀 · 이름' 그대로.
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-nm 'node scripts/rules-test-optional-name.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-nm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
await env.clearFirestore();
await env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});
 await S('companies/aumovio',{name:'A',origin:'본사',lat:36.5,lng:127.3,domains:['aumovio.com'],uid:'x',ts:1,admins:['adm_a']});
 await S('users/u_old',{team:'개발 · 김가',nm:'김가',dept:'개발',co:'aumovio',agree:1,ts:1});
 await S('users/adm_a',{team:'총무 · 최마',nm:'최마',dept:'총무',co:'aumovio',agree:1,ts:1});
 await S('roster/ros@aumovio.com',{co:'aumovio',nm:'홍길',team:'',by:'adm_a',ts:1});
});
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const P=(team,nm,dept)=>({team,nm,dept,co:'aumovio',agree:1,ts:1});
const N1=ctx('u_n1','n1@aumovio.com'),N2=ctx('u_n2','n2@aumovio.com'),OLD=ctx('u_old','kim@aumovio.com'),ADM=ctx('adm_a','boss@aumovio.com'),ROS=ctx('u_ros','ros@aumovio.com');
// 새로 가입: 팀만
await T('new user team only',setDoc(doc(N1,'users/u_n1'),P('품질팀','','품질팀')),true);
await T('team only but team has dot ✗',setDoc(doc(N2,'users/u_n2'),P('품질팀 · ','','품질팀')),false);
await T('team only but team differs ✗',setDoc(doc(N2,'users/u_n2'),P('개발팀','','품질팀')),false);
await T('no nm field ✗',setDoc(doc(N2,'users/u_n2'),{team:'품질팀',dept:'품질팀',co:'aumovio',agree:1,ts:1}),false);
await T('bad nm ✗',setDoc(doc(N2,'users/u_n2'),P('품질팀 · 😀','😀','품질팀')),false);
await T('empty dept ✗',setDoc(doc(N2,'users/u_n2'),P('','','')),false);
await T('new user team + name',setDoc(doc(N2,'users/u_n2'),P('품질팀 · 박다','박다','품질팀')),true);
// 기존 사용자가 이름 지우기·다시 넣기
await T('old user removes name',updateDoc(doc(OLD,'users/u_old'),{team:'개발',nm:''}),true);
await T('old user adds name back',updateDoc(doc(OLD,'users/u_old'),{team:'개발 · 김가',nm:'김가'}),true);
await T('name removed but team keeps name ✗',updateDoc(doc(OLD,'users/u_old'),{nm:''}),false);
// 회사 관리자가 이름 비우기
await T('co admin clears name',updateDoc(doc(ADM,'users/u_old'),{team:'개발',nm:''}),true);
await T('co admin bad team ✗',updateDoc(doc(ADM,'users/u_old'),{team:'개발 · ',nm:''}),false);
// 미리 등록된 사람은 명단 이름 그대로
await T('roster user team only (2026-12-18: 이름 선택)',setDoc(doc(ROS,'users/u_ros'),P('생산','','생산')),true);
await T('roster user with roster name',setDoc(doc(ROS,'users/u_ros'),P('생산 · 홍길','홍길','생산')),true);
console.log(fail?`${fail} FAILED`:'ALL PASS');await env.cleanup();process.exit(fail?1:0);
