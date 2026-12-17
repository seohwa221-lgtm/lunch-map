const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:760,height:800},deviceScaleFactor:2});
for(const [f,o] of process.argv.slice(2).map(a=>a.split('='))){await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.locator('#c').screenshot({path:o});}
await b.close();})();
