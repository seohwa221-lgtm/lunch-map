// scripts/rules-test-*.mjs 를 전부 차례로 실행하고 결과를 한눈에 보여 줍니다.
// 직접 실행하지 말고 Firestore 에뮬레이터 안에서 실행하세요:
//   npx firebase emulators:exec --only firestore --project demo-all 'node scripts/run-rules-tests.mjs'
// 시험 파일마다 쓰는 프로젝트 이름(projectId)이 달라도 서로 데이터가 섞이지 않게, 시작 전에 비웁니다.
import {readdirSync,readFileSync} from 'fs';
import {spawnSync} from 'child_process';
const dir=new URL('./',import.meta.url);
const files=readdirSync(dir).filter(f=>/^rules-test-.*\.mjs$/.test(f)).sort();
const only=process.argv[2];            // 예: node scripts/run-rules-tests.mjs dm  → rules-test-dm.mjs 만
const targets=only?files.filter(f=>f.includes(only)):files;
if(!targets.length){console.error('시험 파일을 못 찾았습니다');process.exit(2)}
const results=[];
for(const f of targets){
  const pid=(readFileSync(new URL(f,dir),'utf8').match(/projectId:\s*['"]([^'"]+)['"]/)||[])[1];
  if(pid)await fetch(`http://127.0.0.1:8080/emulator/v1/projects/${pid}/databases/(default)/documents`,{method:'DELETE'}).catch(()=>{});
  console.log(`\n===== ${f} =====`);
  const t=Date.now();
  const r=spawnSync(process.execPath,[new URL(f,dir).pathname],{encoding:'utf8',cwd:new URL('../',dir).pathname});
  const out=(r.stdout||'')+(r.stderr||'');
  const lines=out.split('\n');
  const fails=lines.filter(l=>/^FAIL/.test(l));
  const pass=lines.filter(l=>/^PASS/.test(l)).length;
  // 통과 줄은 길어서 접고, 실패 줄과 마지막 요약만 보여 줍니다
  console.log(fails.join('\n')||'(실패 없음)');
  console.log(lines.filter(l=>l.trim()&&!/@firebase|false for|evaluation error/.test(l)).slice(-1).join('\n'));
  results.push({f,ok:r.status===0,pass,fail:fails.length,sec:((Date.now()-t)/1000).toFixed(1)});
}
console.log('\n===== 요약 =====');
for(const x of results)console.log(`${x.ok?'✅':'❌'} ${x.f}  통과 ${x.pass} / 실패 ${x.fail}  (${x.sec}초)`);
const bad=results.filter(x=>!x.ok);
console.log(bad.length?`\n${bad.length}개 시험 파일에서 실패했습니다.`:`\n시험 ${results.length}개 파일 모두 통과`);
process.exit(bad.length?1:0);
