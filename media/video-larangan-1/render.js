// node render.js '[3.6,6.2,...]' out.mp4  -> video tanpa suara, 30 fps
const {chromium}=require('playwright');const {spawn}=require('child_process');
(async()=>{const VO=JSON.parse(process.argv[2]);const out=process.argv[3];
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.addInitScript(v=>{window.VO=v},VO);
await p.goto('file:///tmp/l1/vid/index.html?render');await p.waitForTimeout(800);
const END=await p.evaluate(()=>window.__END);const FPS=30,N=Math.ceil(END*FPS);
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-preset','medium',out],{stdio:['pipe','inherit','inherit']});
for(let i=0;i<N;i++){await p.evaluate(t=>window.__seek(t),i/FPS);const buf=await p.screenshot({type:'jpeg',quality:92});
 if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if(i%150===0)console.error('frame',i,'/',N)}
ff.stdin.end();await new Promise(r=>ff.on('close',r));const S=await p.evaluate(()=>window.__S);await b.close();console.log(JSON.stringify({END,S}))})();
