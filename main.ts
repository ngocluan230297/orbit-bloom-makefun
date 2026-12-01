import { createServer } from 'node:http';
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Orbit Bloom</title><style>html,body{margin:0;height:100%;overflow:hidden;background:#080b1d;color:#f7f7ff;font-family:Inter,system-ui,sans-serif}canvas{display:block;width:100%;height:100%;touch-action:none}#tip{position:fixed;left:0;right:0;bottom:18px;text-align:center;color:#a7b2e8;font-size:14px;pointer-events:none;letter-spacing:.04em}</style></head><body><canvas id="game"></canvas><div id="tip">DRAG TO PILOT · CATCH THE BLOOMS · SURVIVE THE STORM</div><script>
const c=document.querySelector('#game'),x=c.getContext('2d');let W,H,dpr,px,py,score=0,lives=3,items=[],sparks=[],t=0;
function resize(){dpr=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);px=W/2;py=H*.78}addEventListener('resize',resize);resize();
function spawn(){items.push({x:50+Math.random()*(W-100),y:-30,r:12+Math.random()*13,vy:2+Math.random()*2.6,good:Math.random()>.27,rot:Math.random()*7})}
function burst(a,b,col){for(let i=0;i<14;i++)sparks.push({x:a,y:b,vx:(Math.random()-.5)*6,vy:(Math.random()-.5)*6,life:1,col})}
function drawShip(){x.save();x.translate(px,py);x.shadowBlur=28;x.shadowColor='#66e3ff';x.fillStyle='#75e7ff';x.beginPath();x.moveTo(0,-27);x.lineTo(22,20);x.lineTo(0,13);x.lineTo(-22,20);x.closePath();x.fill();x.fillStyle='#ff65c7';x.beginPath();x.arc(0,-3,7,0,7);x.fill();x.restore()}
function loop(){t++;if(t%28===0)spawn();x.fillStyle='rgba(8,11,29,.28)';x.fillRect(0,0,W,H);let g=x.createRadialGradient(W/2,H*.45,0,W/2,H*.45,H*.8);g.addColorStop(0,'rgba(50,47,126,.18)');g.addColorStop(1,'rgba(8,11,29,0)');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<items.length;i++){let q=items[i];q.y+=q.vy;q.rot+=.02;x.save();x.translate(q.x,q.y);x.rotate(q.rot);x.shadowBlur=20;x.shadowColor=q.good?'#ffdc72':'#ff487f';x.fillStyle=q.good?'#ffdc72':'#ff487f';x.beginPath();for(let k=0;k<8;k++){let a=k*Math.PI/4,r=k%2?q.r:q.r*.45;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.fill();x.restore();if(Math.hypot(q.x-px,q.y-py)<q.r+25){burst(q.x,q.y,q.good?'#ffdc72':'#ff487f');if(q.good)score+=10;else lives--;items.splice(i--,1)}}items=items.filter(q=>q.y<H+50);for(let i=sparks.length-1;i>=0;i--){let s=sparks[i];s.x+=s.vx;s.y+=s.vy;s.life-=.035;x.globalAlpha=Math.max(0,s.life);x.fillStyle=s.col;x.fillRect(s.x,s.y,3,3);if(s.life<=0)sparks.splice(i,1)}x.globalAlpha=1;drawShip();x.fillStyle='#f7f7ff';x.font='700 22px system-ui';x.fillText('ORBIT BLOOM',24,38);x.font='600 16px system-ui';x.fillStyle='#a7b2e8';x.fillText('SCORE '+String(score).padStart(4,'0'),24,64);x.fillStyle='#ff79cb';x.fillText('LIVES '+'✦'.repeat(Math.max(0,lives)),W-145,38);if(lives>0)requestAnimationFrame(loop);else{x.fillStyle='rgba(8,11,29,.85)';x.fillRect(0,0,W,H);x.textAlign='center';x.fillStyle='#fff';x.font='800 44px system-ui';x.fillText('THE STORM WINS',W/2,H/2-20);x.font='18px system-ui';x.fillStyle='#a7b2e8';x.fillText('Refresh to bloom again',W/2,H/2+25);x.textAlign='left'}}
function move(e){const r=c.getBoundingClientRect(),p=e.touches?e.touches[0]:e;px=Math.max(30,Math.min(W-30,p.clientX-r.left));py=Math.max(H*.48,Math.min(H-45,p.clientY-r.top))}c.addEventListener('pointermove',move);c.addEventListener('touchmove',e=>{move(e);e.preventDefault()},{passive:false});loop();
</script></body></html>`;

const server = createServer((req, res) => {
  if (req.url === '/healthz') { res.writeHead(200, {'content-type':'text/plain'}); return res.end('ok'); }
  if (req.url === '/' || req.url === '/index.html') { res.writeHead(200, {'content-type':'text/html; charset=utf-8'}); return res.end(html); }
  res.writeHead(404); res.end('not found');
});
if (process.env.MAKEFUN_BOT_DIR || process.env.MAKEFUN_OUTPUT_DIR) {
  mkdirSync(OUTPUT_DIR, {recursive:true});
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
}
const port = Number(process.env.PORT ?? 3000);
server.listen(port, '0.0.0.0', () => console.log(`Orbit Bloom running on ${port}`));
