const fs=require('fs')
let h=fs.readFileSync('Tempo-em-Reels.html','utf8')
h=h.replace('aside,section div{container-type:inline-size}','aside{container-type:inline-size}').replace('svg{width:43%', 'aside svg{width:43%')
.replace('</style>',`
#stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:32px 0;gap:16px}
#stats div{width:100%;min-width:0;display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:16px;row-gap:4px;align-items:center;justify-content:normal;padding:22px;background:#201f21;border:1px solid #454348;border-radius:16px;--accent:#ff79ae}
#stats div:nth-child(2){--accent:#ffea51}
#stats div:last-child{--accent:#c8b2ff}
#stats svg{position:static;animation:none;width:44px;height:44px;grid-row:1/3;color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent);border-radius:12px;padding:10px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#stats b{font:750 clamp(26px,2.8vw,40px)/1.12 "Segoe UI",Arial,sans-serif;letter-spacing:-.025em;color:var(--accent);font-variant-numeric:tabular-nums}
#stats small{font:500 17px/1.35 "Segoe UI",Arial,sans-serif;color:#fff;text-align:left}
@media(max-width:1100px){#stats div{display:flex;flex-direction:column;align-items:flex-start;padding:16px;gap:6px}#stats svg{margin-bottom:6px}}
@media(max-width:800px){#stats{grid-template-columns:minmax(0,1fr);padding:22px 0;gap:10px}#stats div{display:grid;grid-template-columns:44px minmax(0,1fr);padding:15px 18px;gap:3px 16px;align-items:center}#stats svg{margin:0}#stats b{font-size:clamp(27px,8.8vw,36px)}}
@media(max-width:355px){#stats div{padding:14px;column-gap:11px}#stats b{font-size:25px}#stats small{font-size:16px}}
@media(max-width:800px){.poster{grid-template-columns:minmax(0,1fr)}.display{font-size:clamp(26px,7.5vw,34px)}}
</style>`)
.replace(/impact\(\);\$\('stats'\).innerHTML=.*/, `impact()
const symbols=['M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 3v4m10-4v4M3 10h18M7 15h4','M3 20h18M5 16v-5m7 5V4m7 12V8','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2']
$('stats').innerHTML=[[reels(t*7),'Reels por semana'],[reels(t*365),'Reels por ano'],[fmt(t*365/1440,2),'Dias por ano no feed']].map(([a,b],i)=>'<div><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[i]+'"/></svg><b>'+a+'</b><small>'+b+'</small></div>').join('')`)
fs.mkdirSync('site',{recursive:true})
fs.writeFileSync('site/index.html',h)
fs.writeFileSync('index.html',h)
fs.writeFileSync('Tempo-em-Reels-Atualizado.html',h)
fs.writeFileSync('check.html',h.replace('</html>',`<style>::-webkit-scrollbar{display:none}</style><script>document.body.classList.add('paused');if(location.hash){$('s').value=1;set(1440)}$('stats').scrollIntoView()</script></html>`))
