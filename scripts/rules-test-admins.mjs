// 회사 관리자 지정 보안 시험: 회사 관리자는 같은 회사 사람만 관리자로 올리고, 다른 관리자는 못 빼고, 자기만 그만둘 수 있는지 검사
// 실행: npm i firebase-tools@14 @firebase/rules-unit-testing firebase@11 --legacy-peer-deps && npx firebase emulators:exec --only firestore --project demo-gm 'node scripts/rules-test-admins.mjs'
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {readFileSync} from 'fs';
import {doc,setDoc,updateDoc,getDoc} from 'firebase/firestore';
const env=await initializeTestEnvironment({projectId:'demo-gm',firestore:{rules:readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'),host:'127.0.0.1',port:8080}});
const SUPER='eCz6kMRV6XWWYydBk6g5kGGOtR73';
const co=(name,dom,admins,x={})=>({name,origin:'본사',lat:36.5,lng:127.3,domains:[dom],uid:'x',ts:1,admins,...x});
const reset=()=>env.withSecurityRulesDisabled(async c=>{const d=c.firestore();const S=(p,v)=>setDoc(doc(d,p),v);
 await S('domains/aumovio.com',{co:'aumovio'});await S('domains/ahnlab.com',{co:'ahnlab-com'});
 await S('companies/aumovio',co('A','aumovio.com',['adm_a']));
 await S('companies/ahnlab-com',co('B','ahnlab.com',['adm_b']));
 const U=(uid,c,email,nm='김가')=>Promise.all([S('users/'+uid,{team:'개발 · '+nm,nm,dept:'개발',co:c,agree:1,ts:1}),email?S('private/'+uid,{email,co:c,ts:1}):null]);
 await U('adm_a','aumovio','boss@aumovio.com');await U('adm_b','ahnlab-com','boss@ahnlab.com');
 await U('u_a','aumovio','kim@aumovio.com');              // 회사 메일로 들어온 A 사람
 await U('u_card','aumovio','card@gmail.com');            // 명함 승인으로 들어온 A 사람 (개인 메일)
 await S('members/u_card',{co:'aumovio',via:'card',by:'adm_a',ts:1});
 await U('u_b','ahnlab-com','lee@ahnlab.com');            // B 사람
 await U('u_fake','aumovio','fake@ahnlab.com');           // 프로필엔 A라고 적혔지만 실제로는 B 메일
 await U('u_moved','aumovio','moved@aumovio.com');        // A 메일이지만 운영자가 B로 옮긴 사람
 await S('members/u_moved',{co:'ahnlab-com',via:'admin',by:SUPER,ts:1});
 await U('u_nopriv','aumovio',null);                      // 가입 메일 정보 없음 (members도 없음)
 await U('u_gmail','aumovio','someone@gmail.com');        // 개인 메일, 회사 소속 없음
 await U('t_a','aumovio','tester-a@example.com');         // 시험 계정
 await S('members/t_a',{co:'aumovio',via:'admin',by:SUPER,ts:1});await S('testers/t_a',{co:'aumovio',email:'tester-a@example.com',pw:'x'.repeat(16),by:SUPER,ts:1});
});
await reset();
const ctx=(uid,email)=>env.authenticatedContext(uid,{email,email_verified:true}).firestore();
const AD=ctx('adm_a','boss@aumovio.com'),BD=ctx('adm_b','boss@ahnlab.com'),A=ctx('u_a','kim@aumovio.com'),SU=ctx(SUPER,'seohwa@gmail.com');
let fail=0;const T=async(name,p,ok)=>{try{await (ok?assertSucceeds(p):assertFails(p));console.log('PASS',name)}catch(e){fail++;console.log('FAIL',name,String(e).slice(0,160))}};
const admins=async()=>{let a;await env.withSecurityRulesDisabled(async c=>{a=(await getDoc(doc(c.firestore(),'companies/aumovio'))).data().admins});return a};
const up=(db,list,x={})=>updateDoc(doc(db,'companies/aumovio'),{admins:list,...x});

// 회사 관리자가 올리기
await T('admin A promotes domain member',up(AD,['adm_a','u_a']),true);
await T('admin A promotes card member',up(AD,['adm_a','u_a','u_card']),true);
await reset();
await T('admin A promotes other co person ✗',up(AD,['adm_a','u_b']),false);
await T('admin A promotes profile-only fake ✗',up(AD,['adm_a','u_fake']),false);
await T('admin A promotes moved-out person ✗',up(AD,['adm_a','u_moved']),false);
await T('admin A promotes no-email person ✗',up(AD,['adm_a','u_nopriv']),false);
await T('admin A promotes gmail person ✗',up(AD,['adm_a','u_gmail']),false);
await T('admin A promotes tester ✗',up(AD,['adm_a','t_a']),false);
await T('admin A promotes unknown uid ✗',up(AD,['adm_a','nobody']),false);
await T('admin A promotes two at once ✗',up(AD,['adm_a','u_a','u_card']),false);
await T('admin A duplicates self ✗',up(AD,['adm_a','adm_a']),false);
await T('admin A promotes + hides co ✗',up(AD,['adm_a','u_a'],{hidden:true}),false);
await T('admin A promotes + color ✗',up(AD,['adm_a','u_a'],{color:'#123456'}),false);
await T('admin A promotes + rename at once ✗',up(AD,['adm_a','u_a'],{name:'A2'}),false);
await T('admin A replaces list ✗',up(AD,['u_a']),false);
await T('admin A prepends ✗',up(AD,['u_a','adm_a']),false);
await T('admin B promotes into A ✗',up(BD,['adm_a','u_b']),false);
await T('member A promotes self ✗',up(A,['adm_a','u_a']),false);
await T('admin A hides co ✗',updateDoc(doc(AD,'companies/aumovio'),{hidden:true}),false);
await T('admin A renames co',updateDoc(doc(AD,'companies/aumovio'),{name:'A 회사'}),true);
// 빼기·그만두기
await env.withSecurityRulesDisabled(async c=>{await updateDoc(doc(c.firestore(),'companies/aumovio'),{admins:['adm_a','u_a']})});
const UA=ctx('u_a','kim@aumovio.com');
await T('admin A removes other admin ✗',up(AD,['adm_a']),false);
await T('admin u_a removes adm_a ✗',up(UA,['u_a']),false);
await T('admin u_a steps down',up(UA,['adm_a']),true);
await T('ex-admin u_a re-adds self ✗',up(UA,['adm_a','u_a']),false);
await T('admin A steps down (last)',up(AD,[]),true);
await T('ex-admin A re-adds self ✗',up(AD,['adm_a']),false);
// 운영자는 마음대로
await T('super sets admins',up(SU,['adm_a','u_a','u_card']),true);
await T('super removes one',up(SU,['adm_a','u_card']),true);
// 10명 넘게는 안 됨
await env.withSecurityRulesDisabled(async c=>{await updateDoc(doc(c.firestore(),'companies/aumovio'),{admins:['adm_a','x1','x2','x3','x4','x5','x6','x7','x8','x9']})});
await T('admin A promotes 11th ✗',up(AD,['adm_a','x1','x2','x3','x4','x5','x6','x7','x8','x9','u_a']),false);
console.log('admins now',JSON.stringify(await admins()));
await env.cleanup();
console.log(fail?`${fail} FAILED`:'ALL PASS');process.exit(fail?1:0);
