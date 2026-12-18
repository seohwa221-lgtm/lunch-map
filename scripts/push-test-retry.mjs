// 휴대폰 푸시 재시도 시험: 푸시 서버가 잠깐 안 될 때(503·429)는 다음 실행에 다시 보내고, 3번째에 그만두는지,
// 영구 오류(400)는 다시 안 보내는지, 없어진 기기(410)는 지우는지 확인. 가짜 푸시 서버(https, 자체 서명 인증서)를 띄워 시험
// 실행: npm i firebase-tools@14 web-push@4 google-auth-library@11 && npx firebase emulators:exec --only firestore --project bugangmatjip 'node scripts/push-test-retry.mjs'
//   (openssl 필요. 실서버가 아니라 에뮬레이터에만 씀)
import https from 'https';import {readFileSync,mkdtempSync} from 'fs';import os from 'os';import path from 'path';import {execFileSync} from 'child_process';import crypto from 'crypto';import {execFile} from 'child_process';import {promisify} from 'util';const ex=promisify(execFile);
if(!process.env.FIRESTORE_EMULATOR_HOST){console.error('에뮬레이터에서만 실행');process.exit(1)}
const H='http://'+process.env.FIRESTORE_EMULATOR_HOST+'/v1/projects/bugangmatjip/databases/(default)/documents';
const api=async(m,u,b)=>{const r=await fetch(H+u,{method:m,headers:{Authorization:'Bearer owner','Content-Type':'application/json'},body:b&&JSON.stringify(b)});return r.json()};
let mode=503,hits=0;
const dir=mkdtempSync(path.join(os.tmpdir(),'pushtest-'));
execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-keyout',dir+'/k.pem','-out',dir+'/c.pem','-days','1','-subj','/CN=127.0.0.1'],{stdio:'ignore'});
https.createServer({key:readFileSync(dir+'/k.pem'),cert:readFileSync(dir+'/c.pem')},(q,r)=>{hits++;r.writeHead(mode);r.end()}).listen(8443);
const ec=crypto.createECDH('prime256v1');ec.generateKeys();
const b64=b=>Buffer.from(b).toString('base64url');
const S=v=>({stringValue:v}),I=v=>({integerValue:String(v)}),B=v=>({booleanValue:v});
await api('PATCH','/push/d1',{fields:{uid:S('u1'),ep:S('https://127.0.0.1:8443/x'),p256:S(b64(ec.getPublicKey())),au:S(b64(crypto.randomBytes(16)))}});
const mk=id=>api('PATCH','/notifs/'+id,{fields:{to:S('u1'),from:S('u2'),n:S('팀 · 이름'),k:S('like'),rid:S('r1'),ts:I(Date.now()),read:B(false)}});
const st=async id=>{const d=await api('GET','/notifs/'+id);return `p=${d.fields.p?.booleanValue} pt=${d.fields.pt?.integerValue}`};
const run=async()=>{try{const r=await ex('node',[new URL('./push-notifs.mjs',import.meta.url).pathname],{env:{...process.env,NODE_TLS_REJECT_UNAUTHORIZED:'0'},timeout:60000});console.log('  ',r.stdout.trim().split('\n').pop())}catch(e){console.log('ERR',e.stderr+'')}};
let fail=0;const expect=async(id,want,label)=>{const s=await st(id);const ok=s===want;if(!ok)fail++;console.log(ok?'PASS':'FAIL',label,s)};
// 1) 503 계속: 1·2회는 pt만, 3회째 그만(p=true), 4회째는 대상 아님
await mk('n1');
mode=503;await run();await expect('n1','p=undefined pt=1','503 run1 → retry');
await run();await expect('n1','p=undefined pt=2','503 run2 → retry');
await run();await expect('n1','p=true pt=2','503 run3 → give up');
hits=0;await run();console.log(hits===0?'PASS':'FAIL','run4 sends nothing (hits='+hits+')');if(hits)fail++;
// 2) 한 번 503 뒤 회복 → 보내고 끝
await mk('n2');mode=503;await run();await expect('n2','p=undefined pt=1','n2 503 → retry');
mode=201;hits=0;await run();await expect('n2','p=true pt=1','n2 recovered → sent');console.log(hits===1?'PASS':'FAIL','n2 sent once');if(hits!==1)fail++;
// 3) 400 (영구 오류) → 다시 안 보냄
await mk('n3');mode=400;await run();await expect('n3','p=true pt=undefined','400 → done, no retry');
// 4) 429 → 재시도
await mk('n4');mode=429;await run();await expect('n4','p=undefined pt=1','429 → retry');
// 5) 410 → 기기 삭제, 알림 끝
mode=410;await run();await expect('n4','p=true pt=1','410 → done');const d=await api('GET','/push/d1');console.log(d.error?'PASS':'FAIL','device deleted');if(!d.error)fail++;
console.log(fail?fail+' FAIL':'ALL PASS');process.exit(fail?1:0);
