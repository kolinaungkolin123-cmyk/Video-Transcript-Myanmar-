(function(){
const CSS=`
input[type=checkbox]{width:auto;margin:0 8px 0 0}
input[type=range]{padding:0}
input[type=color]{height:42px;padding:2px}
textarea{width:100%;padding:11px;border-radius:12px;border:1px solid var(--bd);background:var(--bg);color:var(--tx);font:inherit;margin-bottom:6px;min-height:200px;font-size:.9rem;resize:vertical}
button.dk{background:#1b1e2b;color:#fff}
video,audio{width:100%;margin-top:8px;border-radius:12px}
.drop{display:block;border:2px dashed #c4c7f2;background:var(--soft);border-radius:20px;text-align:center;padding:26px 10px;cursor:pointer}
.drop b{display:block;font-size:1.15rem;margin-top:6px}.drop small{color:var(--mut)}
.or{display:flex;align-items:center;gap:10px;color:var(--mut);margin:12px 0;font-size:.9rem}.or:before,.or:after{content:"";flex:1;height:1px;background:var(--bd)}
.row input{flex:1;min-width:0}.row button{width:auto;white-space:nowrap}
.pb{height:10px;background:var(--bd);border-radius:6px;overflow:hidden;margin-top:8px}.pb i{display:block;height:100%;width:0;background:var(--pri);transition:width .3s}
.seg{display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap}.seg button{margin:0;flex:1;min-width:64px;background:transparent;color:var(--tx);border:1px solid var(--bd)}
.seg button.on{background:var(--pri);color:#fff;border-color:var(--pri)}
.cpre{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:8px}
.cpre button{margin:0;background:transparent;color:var(--tx);border:1px solid var(--bd)}
.cpre button.on{background:var(--pri);color:#fff;border-color:var(--pri)}
.chk{display:flex;align-items:center;margin:8px 0;font-weight:600}.chk label{color:var(--tx);font-size:.95rem}
.st{padding:8px 0;border-bottom:1px solid var(--bd)}.st small{display:block;color:var(--mut)}
#chk div{font-size:.9rem;margin-top:4px}
#stage{position:relative;background:#000;border-radius:12px;overflow:hidden;touch-action:none;user-select:none;margin:8px auto}
#pc{display:block;width:100%;height:100%}
#bbox{position:absolute;border:2px dashed #ff5252;touch-action:none;cursor:move}
#cbox{position:absolute;border:2px solid #ffd600;box-shadow:0 0 0 999px rgba(0,0,0,.55);touch-action:none;cursor:move;display:none}
.hd{position:absolute;right:-2px;bottom:-2px;width:26px;height:26px;border-radius:6px 0 6px 0;touch-action:none}
#ssample,#wms{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;touch-action:none;cursor:move;padding:2px 6px;border:1px dashed rgba(255,255,255,.7);text-shadow:-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000,2px 2px 0 #000;text-align:center}
.sw{display:flex;gap:8px;margin:4px 0 8px}.sw button{margin:0;width:42px;height:34px;border:2px solid var(--bd)}
.pn{display:none}.pn.on{display:block}
.sp{display:inline-block;width:14px;height:14px;border:2px solid var(--bd);border-top-color:var(--pri);border-radius:50%;animation:spin .8s linear infinite;vertical-align:-2px}
@keyframes spin{to{transform:rotate(360deg)}}
.pb2.ind i{width:35%!important;animation:slide 1.1s ease-in-out infinite}
@keyframes slide{0%{margin-left:-35%}100%{margin-left:100%}}
`;
const HTML=`
<div class="card" id="qinfo"></div>

<div class="card">
<label class="drop"><input type="file" id="vf" accept="video/*" hidden>
 <span style="font-size:2rem">⬆️</span><b>Video ဖိုင် ရွေးပါ</b><small>MP4, MOV, MKV</small></label>
<div class="or">သို့မဟုတ် Link ထည့်ပါ</div>
<div class="row"><input id="url" placeholder="TikTok / YouTube link ထည့်ပါ">
 <button class="sec" id="pst">📋 Paste</button><button class="dk" id="dlb">⬇ ဒေါင်းမည်</button></div>
<div id="dp" style="display:none"><div class="pb"><i id="pbar"></i></div><div id="ptx" class="wn" style="margin-top:4px"></div></div>
<label style="display:block;margin-top:8px">Link ရနိုင်သည်: YouTube · TikTok (720p အထိ ဒေါင်းမည်)</label></div>

<div class="card" id="vwc" style="display:none">
<h2>🎞 Video</h2>
<div id="stage"><canvas id="pc"></canvas>
 <div id="bbox"><div class="hd" id="bh" style="background:#ff5252"></div></div>
 <div id="cbox"><div class="hd" id="ch" style="background:#ffd600"></div></div>
 <div id="ssample">စာတန်းနမူနာ</div><div id="wms">Watermark</div></div>
<video id="vplay" playsinline preload="auto" style="position:absolute;width:2px;height:2px;opacity:.01;pointer-events:none;margin:0"></video>
<div class="row" style="margin-top:8px"><button class="sec" id="pp" style="width:56px;padding:8px">▶</button>
 <input type="range" id="seek" min="0" max="1000" value="0" style="flex:1"><span id="ptime" class="wn" style="white-space:nowrap">0:00</span></div>
<div id="vlen" class="wn" style="margin:6px 0">စုစုပေါင်း -</div>
<h2 style="margin-top:10px">✂ ဖြတ်ယူမည်</h2>
<label>စချိန် (ဥပမာ 1:30)</label>
<div class="row"><input id="t0" value="0:00" inputmode="numeric"><button class="sec" id="s0">📍 ယခုနေရာ</button></div>
<input type="range" id="r0" min="0" max="1" step="1" value="0">
<label>ဆုံးချိန်</label>
<div class="row"><input id="t1" value="0:00" inputmode="numeric"><button class="sec" id="s1">📍 ယခုနေရာ</button></div>
<input type="range" id="r1" min="0" max="1" step="1" value="1">
<div id="tinfo" class="ok" style="font-weight:600">ယူမည့်ကြာချိန်: -</div>
<button class="sec" id="tpv">▶ ဖြတ်မည့်အပိုင်း ကြည့်</button>
<div class="row" style="margin-top:8px"><button id="tgo">✂ ဖြတ်မည်</button><button class="sec" id="tundo">↩ မူရင်းပြန်ထား</button></div>
<div id="tpw" style="display:none"><div class="pb"><i id="tpb"></i></div><div id="tpt" class="wn" style="margin-top:4px"></div></div>
</div>

<div class="card" id="tc" style="display:none">
<div class="tabs" id="tabs"><button class="on" data-t="0">ဗီဒီယို</button><button data-t="1">Blur</button><button data-t="2">စာတန်း</button><button data-t="3">အရောင်</button><button data-t="4">အသံ</button></div>

<div class="pn on" id="p0">
 <label>Recap / Dubbing</label>
 <div class="seg" id="gmode"><button class="on" data-v="recap">Recap</button><button data-v="dub">Dubbing</button></div>
 <small id="mhint" class="wn">Recap = လူတစ်ယောက်တည်း ပြောတဲ့ video</small>
 <label style="display:block;margin-top:10px">Video Size</label>
 <div class="seg" id="gsize"><button class="on" data-v="9:16">9:16</button><button data-v="3:4">3:4</button><button data-v="16:9">16:9</button><button data-v="1:1">1:1</button></div>
 <label>Quality (ဖုန်းအတွက် 720p က ပိုမြန်သည်)</label>
 <div class="seg" id="gq"><button class="on" data-v="720">720p</button><button data-v="1080">1080p</button></div>
 <div class="chk"><input type="checkbox" id="cropon"><label for="cropon">Crop ဖြတ်မည် (အပေါ်က video မှာ အဝါကွက် ပေါ်လာမယ် – ရွှေ့/ဆွဲချိန်ပါ)</label></div>
</div>

<div class="pn" id="p1">
 <div class="chk"><input type="checkbox" id="bon" checked><label for="bon">မူရင်းစာတန်း Blur (အပေါ်က အနီကွက်ကို ရွှေ့/ဆွဲချိန်ပါ)</label></div>
 <label>စာတန်း Blur ပမာဏ: <b id="bsv">20</b></label>
 <input type="range" id="bs" min="3" max="60" value="20">
 <div class="chk"><input type="checkbox" id="bgon" checked><label for="bgon">နောက်ခံ Blur (CapCut လို)</label></div>
 <label>နောက်ခံ Blur ပမာဏ: <b id="bgv">30</b></label>
 <input type="range" id="bgb" min="5" max="60" value="30">
 <div class="chk"><input type="checkbox" id="flip"><label for="flip">Video ကို ဘယ်ညာလှန်မည်</label></div>
</div>

<div class="pn" id="p2">
 <div class="chk"><input type="checkbox" id="son" checked><label for="son">မြန်မာစာတန်း ထိုးမည် (အပေါ်က စာကို ရွှေ့ချိန်ပါ)</label></div>
 <label>စာတန်းပုံစံ</label>
 <div class="seg" id="gln"><button class="on" data-v="1">1 Line</button><button data-v="2">2 Line</button></div>
 <label>တစ်ကြောင်းကို စာလုံးရေ (ဗလာထားရင် Auto – video အကျယ်နဲ့ အလိုအလျောက်ကိုက်မယ်)</label>
  <input type="number" id="maxc" min="3" max="30" placeholder="Auto" value="">
 <label>အရောင်</label><div class="sw" id="sw"></div>
 <input type="color" id="scol" value="#ffffff">
 <label>Font</label><select id="fsel"></select>
 <label>စာအရွယ်အစား: <b id="fsv">6</b>%</label>
 <input type="range" id="fsz" min="3" max="14" step="0.5" value="6">
 <hr style="border:0;border-top:1px solid var(--bd);margin:12px 0">
 <div class="chk"><input type="checkbox" id="wmon"><label for="wmon">Watermark ထည့်မည် (စာကို ရွှေ့ချိန်ပါ)</label></div>
 <input id="wmtext" value="@MyChannel">
 <label>Watermark အရွယ်အစား: <b id="wsv">4</b>%</label>
 <input type="range" id="wsz" min="2" max="12" step="0.5" value="4">
 <hr style="border:0;border-top:1px solid var(--bd);margin:12px 0">
 <label>🔊 ထွက်လာမယ့် video ရဲ့ အသံ တိုးမည်: <b id="vv">100</b>%</label>
 <input type="range" id="vol" min="100" max="1000" step="50" value="100">
 <small class="wn">1000% အထိ တိုးလို့ရ။ ကျယ်လွန်းရင် အသံကွဲမှာစိုးလို့ limiter ပါပါတယ်</small>
</div>

<div class="pn" id="p3">
 <label>အရောင် ချိန်ပြီးသား ၁၀ မျိုး (နှိပ်ရုံပဲ)</label>
 <div class="cpre" id="cpre"></div>
 <label>လင်းမှု: <b id="cbv">0</b></label>
 <input type="range" id="cb" min="-30" max="30" value="0">
 <label>Contrast: <b id="ccv">100</b>%</label>
 <input type="range" id="cc" min="70" max="140" value="100">
 <label>အရောင်စွဲ (Saturation): <b id="csv">100</b>%</label>
 <input type="range" id="cs" min="0" max="160" value="100">
 <label>အေး ⟷ အပူ: <b id="cwv">0</b></label>
 <input type="range" id="cw" min="-50" max="50" value="0">
 <button class="sec" id="crs">↩ မူရင်းအရောင်</button>
</div>

<div class="pn" id="p4">
 <label>အသံရွေး</label>
 <select id="voice">
  <optgroup label="ယောက်ျား"><option value="thiha">Thiha – လူငယ်</option><option value="minmin">Min Min – လူလတ်</option><option value="zawgyi">Zaw Gyi – လူကြီး</option></optgroup>
  <optgroup label="မိန်းမ"><option value="nilar">Nilar</option><option value="khinkhin">Khin Khin – အသံနိမ့် ရင့်ကျက်</option><option value="mini">Mi Ni – အသံမြင့် နုပျို</option></optgroup>
  <optgroup label="🎤 Voice Clone (အခမဲ့)"><option value="clone">ကိုယ့်အသံ (Clone)</option></optgroup>
 </select>
 <div id="clbox" style="display:none;margin:8px 0;padding:10px;border:1px dashed #6366f1;border-radius:12px">
  <small class="wn">ကြိုက်တဲ့သူရဲ့ အသံ (ကိုယ့်အသံ၊ သူငယ်ချင်း၊ ပြောသူ…) sample ထည့်ပြီး recap ကို အဲဒီအသံနဲ့ ထုတ်နိုင်ပါတယ်။ ခွင့်ပြုချက်ရထားတဲ့ အသံကိုသာ သုံးပါ။ အခမဲ့ Hugging Face Space သုံးလို့ နှေးနိုင်/တစ်ခါတလေ မရနိုင်ပါ။</small>
  <label>သိမ်းထားတဲ့ အသံများ (ဒီထဲက ရွေးပါ)</label>
  <select id="cid"></select>
  <button class="sec" id="cldel">🗑 ရွေးထားတဲ့အသံ ဖျက်မည်</button>
  <label>အခြေခံအသံ (ရွေးထားတဲ့အသံနဲ့ ဆင်တဲ့ ကျား/မ)</label>
  <select id="cbase"><option value="thiha">ယောက်ျား (Thiha)</option><option value="nilar">မိန်းမ (Nilar)</option></select>
  <label>အသံအသစ် ထည့်ရန် – နာမည်</label>
  <input type="text" id="cname" maxlength="40" placeholder="ဥပမာ - ဒေါ်ခင်၊ ဇာတ်ကားပြောသူ">
  <label>sample ဖိုင် (၁၀–၃၀ စက္ကန့်၊ ဆူညံသံ/ဂီတ မပါ၊ audio သို့ video ဖိုင်)</label>
  <input type="file" id="clf" accept="audio/*,video/*">
  <button class="sec" id="clup">⬆ အသံသစ် သိမ်းမည်</button>
  <div id="clst" class="wn"></div>
 </div>
 <label>အသံ Effect</label>
 <select id="fx"><option value="none">မရှိ</option><option value="echo">Echo (ပဲ့တင်)</option><option value="hall">Hall (ခန်းမ)</option><option value="cave">Cave (ဂူ)</option><option value="robot">Robot</option><option value="phone">ဖုန်းပြောသံ</option><option value="radio">ရေဒီယို</option><option value="mega">ကြေညာသံ (Megaphone)</option><option value="warm">Warm (ဘေ့စ်ကြွယ်)</option><option value="clear">Clear (ကြည်လင်)</option><option value="chorus">Chorus</option><option value="trailer">Movie Trailer</option></select>
 <label>အသေးစိတ် ချိန်ရန် – အနိမ့်/အမြင့်: <b id="pv">0</b> Hz</label>
 <input type="range" id="pitch" min="-50" max="50" step="5" value="0">
 <label>အမြန်နှုန်း: <b id="rv">0</b> %</label>
 <input type="range" id="rate" min="-50" max="50" step="5" value="0">
 <input id="stext" value="မင်္ဂလာပါ။ ဒီအသံကို စမ်းသပ်နေပါတယ်။">
 <button class="sec" id="prev">▶ စမ်းနားထောင်</button>
 <audio id="pa" controls style="display:none"></audio><div id="pmsg" class="er"></div>
</div>
</div>

<div class="card">
<div class="chk"><input type="checkbox" id="hk" checked><label for="hk">🎣 အစ ၃ စက္ကန့် Hook ထည့်မည် (Gemini key ရှိမှ အလုပ်လုပ်သည်)</label></div>
<button id="go" style="margin:0">စတင်မည်</button>
<h2 style="margin-top:12px">လုပ်ဆောင်ချက်</h2><div id="steps"></div>
<button class="sec" id="nj" style="display:none">➕ Video အသစ်ထုတ်မည်</button>
<small id="njh" class="wn" style="display:none">အရင်ထုတ်နေတာ ဆက်အလုပ်လုပ်နေပါမယ် – Menu → History မှာ ကြည့်လို့ရပါတယ်</small></div>

<div class="card" id="tx" style="display:none">
<h2>မူရင်းစာ (Copy → Gemini မှာ paste)</h2>
<textarea id="src" readonly></textarea>
<button class="sec" id="cp">📋 Copy</button>
<h2 style="margin-top:14px">Gemini ပြန်ပေးတဲ့ မြန်မာစာ ထည့်ပါ</h2>
<textarea id="tr" placeholder="1 | 0:00.2 | မြန်မာစာ..."></textarea>
<button class="sec" id="ck">✔ စစ်ဆေးမည်</button>
<div id="chk"></div>
<button id="ct">ဆက်သွား ▶</button>
<div id="steps2" style="margin-top:12px"></div></div>

<div class="card" id="oc" style="display:none"><h2>ရလဒ်</h2>
<video id="ov" controls></video><a class="btn" id="dl">⬇ MP4 ဒေါင်းလုဒ်</a>
<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--bd)">
 <h2 style="margin:0 0 8px">🖼 Thumbnail</h2>
 <button class="sec" id="tbgo" style="width:100%">🖼 Thumbnail ယူမည်</button>
 <div id="tbbox" style="display:none">
  <canvas id="tbc" style="width:100%;border-radius:12px;background:#000;margin-top:8px"></canvas>
  <label>ပုံပေါ်က စာ (ပြင်လို့ရတယ်)</label>
  <textarea id="tbt" rows="2" placeholder="Thumbnail စာ..."></textarea>
  <label>စာအရောင်</label><div class="sw" id="tbcol"></div>
  <label>စာအရွယ်အစား: <b id="tbsv">11%</b></label><input type="range" id="tbs" min="6" max="18" value="11">
  <div class="row"><button class="sec" id="tbn">🔄 ပုံအသစ်</button><button class="sec" id="tbw">✍ စာအသစ်</button></div>
  <a class="btn" id="tbd">⬇ Thumbnail ဒေါင်းလုဒ် (JPG)</a>
  <div id="tbm" class="wn" style="margin-top:6px"></div>
 </div></div></div>
<canvas id="cv" style="display:none"></canvas>`;

window.Recap={init(root){
if(!document.getElementById("rcss")){
  const s=document.createElement("style");s.id="rcss";s.textContent=CSS;document.head.appendChild(s);
  const l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Noto+Serif+Myanmar:wght@400;700&family=Padauk:wght@400;700&display=swap";document.head.appendChild(l)}
root.innerHTML=HTML;
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),sleep=ms=>new Promise(r=>setTimeout(r,ms)),post=OX.post,esc=OX.esc;
const MAXS=900;
let JID=null,SRCID=null,mode="recap",size="9:16",Q=720,LN=1,SUB={by:0,bh:2},WMB={by:0,bh:2},DUR=0,until=0,RUN=0,raf=0,sk=false,OUT="steps";
const B={x:.08,y:.78,w:.84,h:.14},SB={x:.5,y:.86},WM={x:.82,y:.07},CR={x:.1,y:.1,w:.8,h:.8};
const FONTS=[["Noto Sans – Bold","'Noto Sans Myanmar'",700],["Noto Sans – Regular","'Noto Sans Myanmar'",400],["Noto Serif – Bold","'Noto Serif Myanmar'",700],["Padauk – Bold","'Padauk'",700],["Padauk – Regular","'Padauk'",400]];
FONTS.forEach((f,i)=>{const o=document.createElement("option");o.value=i;o.textContent=f[0];$("fsel").appendChild(o)});
const V=$("vplay");

/* အရောင် preset ၁၀ မျိုး: [နာမည်, လင်းမှု, contrast, saturation, အပူအေး] */
const PRE=[["ပုံမှန်",0,100,100,0],["အပူ",3,105,112,35],["အေးမြ",0,105,105,-35],["ကြည်လင်",3,115,135,5],["Cinematic",-4,118,92,-12],["နူးညံ့",6,92,95,10],["အဖြူအမည်း",0,112,0,0],["Vintage",0,95,70,28],["မှောင်",-15,115,100,0],["လင်းလက်",12,100,112,5]];
function setCol(a){["cb","cc","cs","cw"].forEach((k,i)=>$(k).value=a[i])}
function colOn(){return !!(+$("cb").value||+$("cc").value!=100||+$("cs").value!=100||+$("cw").value)}
PRE.forEach((p,i)=>{const b=document.createElement("button");b.textContent=p[0];
  b.onclick=()=>{setCol(p.slice(1));[...$("cpre").children].forEach((x,k)=>x.classList.toggle("on",k==i));layout()};$("cpre").appendChild(b)});
["cb","cc","cs","cw"].forEach(k=>$(k).addEventListener("input",()=>{[...$("cpre").children].forEach(x=>x.classList.remove("on"))}));
$("crs").onclick=()=>{setCol([0,100,100,0]);[...$("cpre").children].forEach(x=>x.classList.remove("on"));layout()};

function showQ(){const m=OX.me();if(!m)return;
  $("qinfo").innerHTML="🎞 ထုတ်ခွင့်ကျန်: အခမဲ့ <b>"+m.free+"</b> ပုဒ် · Package <b>"+m.vids+"</b> ပုဒ် <span class=\"wn\">(တစ်ပုဒ် အများဆုံး "+m.max+" မိနစ်)</span>"+
   '<div style="margin-top:4px">'+(m.hasGem?"✅ Gemini ဘာသာပြန် အလိုအလျောက်":'<span class="wn">⚠ Gemini key မထည့်ရသေးပါ (Menu → Account) – ဘာသာပြန်စာကို ကိုယ်တိုင်ထည့်ရမည်</span>')+"</div>"}
OX.refresh().then(showQ);

const editCrop=()=>$("cropon").checked&&$("p0").classList.contains("on");
$("tabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;
  [...$("tabs").children].forEach(x=>x.classList.toggle("on",x===b));
  for(let i=0;i<5;i++)$("p"+i).classList.toggle("on",i==b.dataset.t);layout()};
function grp(id,cb){const el=$(id);el.onclick=e=>{const b=e.target.closest("button");if(!b)return;
  [...el.children].forEach(x=>x.classList.remove("on"));b.classList.add("on");cb(b.dataset.v)}}
grp("gmode",v=>{mode=v;$("mhint").textContent=v=="dub"?"Dubbing = လူ ၂ ယောက်နှင့်အထက် အပြန်အလှန်စကားပြောတဲ့ video – စကားပြောတဲ့ အချိန်ကို မူရင်းနဲ့ ကိုက်အောင် ညှိပေးမယ် (အသံတစ်မျိုးတည်း သုံးမယ်)":"Recap = လူတစ်ယောက်တည်း ပြောတဲ့ video"});
grp("gsize",v=>{size=v;layout()});grp("gq",v=>{Q=+v});grp("gln",v=>{LN=+v;layout()});
function WH(){const e=n=>Math.round(n/2)*2;
  if(size=="9:16")return{W:e(Q),H:e(Q*16/9)};if(size=="3:4")return{W:e(Q),H:e(Q*4/3)};
  if(size=="16:9")return{W:e(Q*16/9),H:e(Q)};return{W:e(Q),H:e(Q)}}

const bx=(el,x,y,w,h)=>{el.style.left=x*100+"%";el.style.top=y*100+"%";el.style.width=w*100+"%";el.style.height=h*100+"%"};
function applyUI(){
  const ec=editCrop(),H=$("stage").clientHeight||300,f=FONTS[$("fsel").value];
  bx($("bbox"),B.x,B.y,B.w,B.h);$("bbox").style.display=(!ec&&$("bon").checked)?"block":"none";
  $("bbox").style.backdropFilter=$("bbox").style.webkitBackdropFilter="blur("+Math.max(2,$("bs").value/4)+"px)";
  const s=$("ssample");s.style.left=SB.x*100+"%";s.style.top=SB.y*100+"%";s.style.display=(!ec&&$("son").checked)?"block":"none";
  s.style.whiteSpace="pre";s.textContent=LN==2?"စာတန်းနမူနာ\nနှစ်ကြောင်း":"စာတန်းနမူနာ";
  s.style.color=$("scol").value;s.style.fontFamily=f[1]+",sans-serif";s.style.fontWeight=f[2];s.style.fontSize=$("fsz").value/100*H+"px";
  const w=$("wms");w.textContent=$("wmtext").value||"Watermark";w.style.left=WM.x*100+"%";w.style.top=WM.y*100+"%";
  w.style.display=(!ec&&$("wmon").checked)?"block":"none";w.style.color="#fff";w.style.fontFamily=f[1]+",sans-serif";w.style.fontWeight=f[2];w.style.fontSize=$("wsz").value/100*H+"px";
  $("cbox").style.display=ec?"block":"none";bx($("cbox"),CR.x,CR.y,CR.w,CR.h);
  $("bsv").textContent=$("bs").value;$("bgv").textContent=$("bgb").value;$("fsv").textContent=$("fsz").value;$("wsv").textContent=$("wsz").value;
  $("cbv").textContent=$("cb").value;$("ccv").textContent=$("cc").value;$("csv").textContent=$("cs").value;$("cwv").textContent=$("cw").value;
  $("pv").textContent=$("pitch").value;$("rv").textContent=$("rate").value;$("vv").textContent=$("vol").value}
function redraw(){
  if(!V.videoWidth)return;
  const vw=V.videoWidth,vh=V.videoHeight,c=$("pc"),g=c.getContext("2d");
  if(editCrop()){
    const k=720/Math.max(vw,vh),cw=Math.round(vw*k),ch=Math.round(vh*k);
    if(c.width!=cw||c.height!=ch){c.width=cw;c.height=ch}
    g.drawImage(V,0,0,cw,ch);return}
  const {W,H}=WH(),k=720/Math.max(W,H),cw=Math.round(W*k),ch=Math.round(H*k),C=$("cropon").checked?CR:{x:0,y:0,w:1,h:1};
  if(c.width!=cw||c.height!=ch){c.width=cw;c.height=ch}
  const cf=colOn()?"brightness("+(1+(+$("cb").value)/100)+") contrast("+((+$("cc").value)/100)+") saturate("+((+$("cs").value)/100)+")":"";
  const sx=C.x*vw,sy=C.y*vh,sw=C.w*vw,sh=C.h*vh;
  g.save();g.fillStyle="#000";g.fillRect(0,0,cw,ch);
  if($("flip").checked){g.translate(cw,0);g.scale(-1,1)}
  if($("bgon").checked){const s=Math.max(cw/sw,ch/sh);g.filter="blur("+($("bgb").value*cw/540)+"px) "+cf;
    g.drawImage(V,sx,sy,sw,sh,(cw-sw*s)/2,(ch-sh*s)/2,sw*s,sh*s);g.filter="none"}
  const s2=Math.min(cw/sw,ch/sh);g.filter=cf||"none";g.drawImage(V,sx,sy,sw,sh,(cw-sw*s2)/2,(ch-sh*s2)/2,sw*s2,sh*s2);g.filter="none";g.restore();
  const wv=+$("cw").value;
  if(Math.abs(wv)>1){g.save();g.globalCompositeOperation="overlay";g.fillStyle=wv>0?"rgb(255,140,40)":"rgb(40,140,255)";g.globalAlpha=Math.min(.35,Math.abs(wv)/100*.7);g.fillRect(0,0,cw,ch);g.restore()}}
function layout(){
  let asp;if(editCrop()&&V.videoWidth)asp=V.videoWidth/V.videoHeight;else{const {W,H}=WH();asp=W/H}
  const st=$("stage");st.style.aspectRatio=asp;st.style.width="min(100%,"+(60*asp)+"vh)";applyUI();redraw()}
function drag(el,get,mv){el.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();el.setPointerCapture(e.pointerId);
  const r=$("stage").getBoundingClientRect(),x0=e.clientX,y0=e.clientY,s=get();
  const m=ev=>{mv(s,(ev.clientX-x0)/r.width,(ev.clientY-y0)/r.height);applyUI();redraw()};
  const u=()=>{el.removeEventListener("pointermove",m);el.removeEventListener("pointerup",u)};
  el.addEventListener("pointermove",m);el.addEventListener("pointerup",u)})}
drag($("bbox"),()=>({...B}),(s,dx,dy)=>{B.x=clamp(s.x+dx,0,1-B.w);B.y=clamp(s.y+dy,0,1-B.h)});
drag($("bh"),()=>({...B}),(s,dx,dy)=>{B.w=clamp(s.w+dx,.04,1-B.x);B.h=clamp(s.h+dy,.03,1-B.y)});
drag($("ssample"),()=>({...SB}),(s,dx,dy)=>{SB.x=clamp(s.x+dx,0,1);SB.y=clamp(s.y+dy,0,1)});
drag($("wms"),()=>({...WM}),(s,dx,dy)=>{WM.x=clamp(s.x+dx,0,1);WM.y=clamp(s.y+dy,0,1)});
drag($("cbox"),()=>({...CR}),(s,dx,dy)=>{CR.x=clamp(s.x+dx,0,1-CR.w);CR.y=clamp(s.y+dy,0,1-CR.h)});
drag($("ch"),()=>({...CR}),(s,dx,dy)=>{CR.w=clamp(s.w+dx,.1,1-CR.x);CR.h=clamp(s.h+dy,.1,1-CR.y)});
["bon","bs","bgon","bgb","flip","son","scol","fsel","fsz","wmon","wmtext","wsz","cropon","pitch","rate","vol","cb","cc","cs","cw"].forEach(k=>{
  $(k).addEventListener("input",layout);$(k).addEventListener("change",layout)});
["#ffffff","#ffe600","#00e5ff","#76ff03","#ff5252","#ff9100"].forEach(c=>{
  const b=document.createElement("button");b.style.background=c;b.onclick=()=>{$("scol").value=c;applyUI()};$("sw").appendChild(b)});
window.addEventListener("resize",applyUI);

const ft=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),c=s%60;return(h?h+":"+String(m).padStart(2,"0"):m)+":"+String(c).padStart(2,"0")};
const parseT=v=>{const a=String(v).trim().split(":").map(Number);if(!a.length||a.some(isNaN))return NaN;return a.reduce((x,y)=>x*60+y,0)};
function tinfo(){const s=+$("r0").value,e=+$("r1").value;$("tinfo").textContent="ယူမည့်ကြာချိန်: "+ft(e-s)+"  ("+ft(s)+" → "+ft(e)+")"}
function setR(w,val){let s=+$("r0").value,e=+$("r1").value;val=Math.round(clamp(val,0,Math.floor(DUR)));
  if(w==0){s=Math.min(val,e-1);$("r0").value=s;$("t0").value=ft(s)}else{e=Math.max(val,s+1);$("r1").value=e;$("t1").value=ft(e)}tinfo()}
function loop(){redraw();raf=V.paused?0:requestAnimationFrame(loop)}
V.addEventListener("play",()=>{$("pp").textContent="⏸";if(!raf)loop()});
V.addEventListener("pause",()=>{$("pp").textContent="▶";redraw()});
V.addEventListener("loadedmetadata",()=>{
  DUR=V.duration||0;const m=Math.max(1,Math.floor(DUR));
  $("r0").max=$("r1").max=m;$("r0").value=0;$("r1").value=m;$("t0").value="0:00";$("t1").value=ft(m);tinfo();
  $("vlen").className=DUR>MAXS+5?"er":"wn";
  $("vlen").textContent="စုစုပေါင်း "+ft(DUR)+(DUR>MAXS+5?" – ၁၅ မိနစ်ထက် ကျော်နေပါတယ်၊ အောက်က ဖြတ်ယူပါ":"");
  $("vwc").style.display="block";$("tc").style.display="block";layout();V.currentTime=Math.min(1,DUR/3)});
V.addEventListener("timeupdate",()=>{
  if(until&&V.currentTime>=until){V.pause();until=0}
  if(DUR){if(!sk)$("seek").value=V.currentTime/DUR*1000;$("ptime").textContent=ft(V.currentTime)+" / "+ft(DUR)}});
["seeked","loadeddata"].forEach(e=>V.addEventListener(e,redraw));
$("pp").onclick=()=>{V.paused?V.play():V.pause()};
$("seek").addEventListener("pointerdown",()=>sk=true);["pointerup","change"].forEach(e=>$("seek").addEventListener(e,()=>sk=false));
$("seek").oninput=()=>{if(DUR)V.currentTime=DUR*$("seek").value/1000};
$("r0").oninput=()=>setR(0,+$("r0").value);$("r1").oninput=()=>setR(1,+$("r1").value);
$("t0").onchange=()=>{const v=parseT($("t0").value);setR(0,isNaN(v)?0:v)};
$("t1").onchange=()=>{const v=parseT($("t1").value);setR(1,isNaN(v)?DUR:v)};
$("s0").onclick=()=>setR(0,V.currentTime);$("s1").onclick=()=>setR(1,V.currentTime);
$("tpv").onclick=()=>{V.currentTime=+$("r0").value;until=+$("r1").value;V.play()};
const loadSrc=u=>{V.src=u};
function upload(f){return new Promise((res,rej)=>{const x=new XMLHttpRequest(),fd=new FormData();fd.append("file",f);
  x.open("POST",OX.API+"/api/upload");x.setRequestHeader("X-Token",localStorage.ox_tok||"");
  x.upload.onprogress=e=>draw([{s:"run",n:"Video Upload လုပ်နေသည်",m:Math.round(e.loaded/e.total*100)+"%"}]);
  x.onload=()=>x.status==200?res(JSON.parse(x.responseText).id):rej(new Error(x.status==401?"ပြန်ဝင်ပါ":"Upload မအောင်မြင်ပါ"));
  x.onerror=()=>rej(new Error("Network Error"));x.send(fd)})}
async function ensureId(){if(SRCID)return SRCID;const f=$("vf").files[0];if(!f)throw new Error("Video မရွေးရသေးပါ");SRCID=await upload(f);return SRCID}
function setTP(p,msg,cls){$("tpw").style.display="block";$("tpb").style.width=p+"%";$("tpt").className=cls||"wn";$("tpt").textContent=msg}
$("tgo").onclick=async()=>{
  const s=+$("r0").value,e=+$("r1").value;
  if(e-s<1){alert("ဆုံးချိန်က စချိန်ထက် ကြီးရပါမယ်");return}
  if(s<=0&&e>=Math.floor(DUR)){alert("Video တစ်ခုလုံး ယူမည်ဆိုတော့ ဖြတ်စရာ မလိုပါ");return}
  $("tgo").disabled=true;$("tundo").disabled=true;setTP(0,"ပြင်ဆင်နေသည်...");
  try{const id=await ensureId();await post("/api/trim",{id,start:s,end:e});
    while(true){const j=await (await OX.f("/api/trim/"+id)).json();
      if(j.s=="err"){setTP(0,"❌ "+j.m,"er");break}
      if(j.s=="ok"){setTP(100,"✅ ဖြတ်ပြီးပါပြီ","ok");loadSrc(OX.u("/api/src/"+id)+"&t="+Date.now());break}
      setTP(j.p,"ဖြတ်နေသည် "+j.p+"%");await sleep(700)}
  }catch(e){setTP(0,"❌ "+e.message,"er")}
  $("tgo").disabled=false;$("tundo").disabled=false};
$("tundo").onclick=async()=>{if(!SRCID){alert("မဖြတ်ရသေးပါ");return}$("tundo").disabled=true;
  try{await post("/api/untrim",{id:SRCID});loadSrc(OX.u("/api/src/"+SRCID)+"&t="+Date.now());setTP(0,"↩ မူရင်း video ပြန်ထားပြီး","ok")}catch(e){setTP(0,"❌ "+e.message,"er")}
  $("tundo").disabled=false};

$("vf").onchange=()=>{const f=$("vf").files[0];if(!f)return;SRCID=null;$("tpw").style.display="none";loadSrc(URL.createObjectURL(f))};
$("pst").onclick=async()=>{try{$("url").value=await navigator.clipboard.readText()}catch(e){alert("Paste မရပါ – link ကို ကိုယ်တိုင် ထည့်ပါ")}};
function setP(p,msg){$("dp").style.display="block";$("pbar").style.width=p+"%";$("ptx").className=msg&&msg[0]=="❌"?"er":(p>=100?"ok":"wn");$("ptx").textContent=msg||(p>=100?"✅ ဒေါင်းပြီးပါပြီ – အပေါ်မှာ ကြည့်လို့ရပါပြီ":"ဒေါင်းနေသည် "+p+"%")}
$("dlb").onclick=async()=>{const u=$("url").value.trim();if(!u)return;
  $("dlb").disabled=true;setP(0);
  try{const {id}=await (await post("/api/dl",{url:u})).json();
    while(true){const j=await (await OX.f("/api/dl/"+id)).json();setP(j.p,j.s=="err"?"❌ "+j.m:null);
      if(j.s=="ok"){SRCID=id;$("vf").value="";$("tpw").style.display="none";loadSrc(OX.u("/api/src/"+id));$("vwc").scrollIntoView();break}
      if(j.s=="err")break;await sleep(700)}
  }catch(e){setP(0,"❌ Network Error")}
  $("dlb").disabled=false};

/* Voice Clone */
function clTog(){const on=$("voice").value=="clone";$("clbox").style.display=on?"block":"none";if(on)clStat()}
async function clStat(sel){try{const j=await (await OX.f("/api/clone")).json(),c=$("cid"),keep=sel||c.value;
  c.innerHTML=(j.items||[]).map(x=>'<option value="'+x.id+'">'+OX.esc(x.name)+" ("+x.sec+" စက္ကန့်)</option>").join("");
  if(keep&&[...c.options].some(o=>o.value==keep))c.value=keep;
  $("clst").className=(j.items||[]).length?"ok":"wn";$("clst").textContent=(j.items||[]).length?"✅ သိမ်းထားတဲ့အသံ "+j.items.length+" ခု":"⚠ အသံ မရှိသေးပါ – အောက်မှာ sample ထည့်ပါ"}catch(e){}}
$("voice").addEventListener("change",clTog);
$("clup").onclick=async()=>{const f=$("clf").files[0];if(!f){$("clst").className="er";$("clst").textContent="⚠ sample ဖိုင် အရင်ရွေးပါ";return}
  $("clup").disabled=true;$("clst").className="wn";$("clst").textContent="တင်နေသည်...";
  try{const nm=($("cname").value.trim()||f.name.replace(/\.[^.]+$/,"")).slice(0,40),fd=new FormData();fd.append("file",f);
    const r=await OX.f("/api/clone?name="+encodeURIComponent(nm),{method:"POST",body:fd}),j=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(j.error||"မအောင်မြင်ပါ");$("cname").value="";$("clf").value="";await clStat(j.id)}catch(e){$("clst").className="er";$("clst").textContent="❌ "+e.message}
  $("clup").disabled=false};
$("cldel").onclick=async()=>{const id=$("cid").value;if(!id||!confirm("ဒီအသံကို ဖျက်မလား?"))return;await OX.post("/api/clone/del",{id});clStat()};

$("prev").onclick=async()=>{const cl=$("voice").value=="clone";$("pmsg").style.color=cl?"#92400e":"";$("pmsg").textContent=cl?"⏳ Clone အသံ ထုတ်နေသည် – ပထမဆုံးအကြိမ် ၁ မိနစ်လောက် ကြာနိုင်ပါတယ်":"";$("prev").disabled=true;
  try{const r=await post("/api/preview",{text:$("stext").value,voice:$("voice").value,cbase:$("cbase").value,cid:$("cid").value,pitch:$("pitch").value,rate:$("rate").value,fx:$("fx").value,vol:$("vol").value});
    if(!r.ok)throw new Error(await r.text());
    $("pmsg").textContent="";$("pa").src=URL.createObjectURL(await r.blob());$("pa").style.display="block";$("pa").play();
  }catch(e){$("pmsg").style.color="";$("pmsg").textContent="❌ "+e.message}
  $("prev").disabled=false};

/* စာတန်း: 1 Line / 2 Line */
const SYL=/(?<!\u1039)([\u1000-\u1021\u1025-\u1029\u103F\u1040-\u1049\u104C-\u104F])(?![\u103A\u1039])/g;
function chunks(text,ln,maxW,mw,man){const out=[];
  text.split(/(?<=[၊။,.!?])/).forEach(part=>{
    const t=part.replace(SYL,"|$1").split("|").filter(Boolean);let i=0;
    while(i<t.length){
      /* ln ကြောင်းအထိ video အကျယ်ထဲ ဆန့်သလောက် ယူ */
      let j=i,lines=1,cur="",cn=0;
      while(j<t.length){const nx=cur+t[j];
        if(cur&&(mw(nx.trim())>maxW||(man&&cn>=man))){if(lines>=ln)break;lines++;cur=t[j];cn=1}
        else{cur=nx;cn++}
        j++}
      const c=t.slice(i,j);i=j;const s=c.join("").trim();if(!s)continue;
      if(ln==1||mw(s)<=maxW){out.push(s);continue}
      let bk=1,bb=1e9;           /* 2 ကြောင်း – နှစ်ကြောင်းညီအောင် ခွဲ */
      for(let k=1;k<c.length;k++){const m=Math.max(mw(c.slice(0,k).join("").trim()),mw(c.slice(k).join("").trim()));if(m<bb){bb=m;bk=k}}
      out.push(c.slice(0,bk).join("").trim()+"\n"+c.slice(bk).join("").trim())}});
  return out}
function band(yc,fs,H,ln){const bh=Math.min(H,Math.round(fs*(ln==2?3.9:2.6)/2)*2),by=clamp(Math.round(yc-bh/2),0,H-bh);return{by,bh}}
function renderPNG(txt,cw,ch,px,py,fs,color,alpha){const f=FONTS[$("fsel").value],c=$("cv");c.width=cw;c.height=ch;const x=c.getContext("2d");x.clearRect(0,0,cw,ch);
  x.font=f[2]+" "+fs+"px "+f[1]+",sans-serif";x.globalAlpha=alpha;x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";x.lineWidth=fs*.2;x.strokeStyle="#000";
  const L=txt.split("\n"),lh=fs*1.18,y0=py-(L.length-1)*lh/2;
  L.forEach((t,i)=>x.strokeText(t,px,y0+i*lh));x.fillStyle=color;L.forEach((t,i)=>x.fillText(t,px,y0+i*lh));return c.toDataURL("image/png")}
async function loadFont(){const f=FONTS[$("fsel").value];await document.fonts.load(f[2]+" 40px "+f[1],"မြန်မာကခ");await document.fonts.ready}
async function makeSubs(id,hk){const {W,H}=WH(),man=Math.max(0,+$("maxc").value||0),map={};const fs=$("fsz").value/100*H;SUB=band(SB.y*H,fs,H,LN);
  $("tr").value.split("\n").forEach(l=>{const m=l.match(/^[^\d]*?(\d+)\s*[|｜]\s*[\d:.]+\s*[|｜]\s*(.*\S)\s*$/);if(m&&!map[m[1]])map[m[1]]=m[2].trim()});
  const ks=Object.keys(map).map(Number).sort((a,b)=>a-b);await loadFont();
  const fo=FONTS[$("fsel").value],cx=$("cv").getContext("2d"),mw=s=>{cx.font=fo[2]+" "+fs+"px "+fo[1]+",sans-serif";return cx.measureText(s).width},maxW=Math.max(fs*2,Math.min(W*.92,2*Math.min(SB.x,1-SB.x)*W)-fs*.5),sw=s=>Math.max(1,(s.match(SYL)||[]).length+(/[၊။,.!?]\s*$/.test(s)?2:0));
  const mk=t=>chunks(t,LN,maxW,mw,man).map(s=>({w:sw(s),png:renderPNG(s,W,SUB.bh,SB.x*W,SB.y*H-SUB.by,fs,$("scol").value,1)}));
  for(let i=0;i<ks.length;i++){draw([{s:"run",n:"စာတန်းပုံ ဆွဲနေသည်",m:(i+1)+"/"+ks.length}]);
    const parts=mk(map[ks[i]]);if(parts.length)await post("/api/subs",{id,seg:ks[i]-1,parts})}
  if(hk&&hk.text){const parts=mk(hk.text);if(parts.length)await post("/api/subs",{id,seg:-1,parts})}}
async function makeWM(id){const {W,H}=WH();await loadFont();const fs=$("wsz").value/100*H;WMB=band(WM.y*H,fs,H,1);
  await post("/api/wm",{id,png:renderPNG($("wmtext").value,W,WMB.bh,WM.x*W,WM.y*H-WMB.by,fs,"#ffffff",.85)})}

const WT=[5,20,5,25,25,20],TM={};
function pct(s){if(s.s=="ok")return 100;if(s.s!="run")return null;const m=s.m||"",b=m.match(/(\d+)\s*%/),a=m.match(/(\d+)\s*\/\s*(\d+)/);
  if(b)return Math.min(100,+b[1]);if(a&&+a[2])return Math.min(100,Math.round(a[1]*100/a[2]));return null}
function draw(steps){const full=steps.length==6;let tot=0,ws=0;
  steps.forEach((s,i)=>{const w=full?WT[i]:1,p=pct(s);ws+=w;tot+=w*((p==null?0:p)/100)});
  const all=ws?Math.round(tot*100/ws):0;
  let h='<div style="font-weight:700">စုစုပေါင်း '+all+'%</div><div class="pb2"><i style="width:'+all+'%"></i></div><div style="height:10px"></div>';
  h+=steps.map(s=>{const p=pct(s),k=s.n;let ic,bar="",extra="";
    if(s.s=="run"){if(!TM[k])TM[k]=Date.now();ic='<span class="sp"></span>';
      if(p!=null)bar='<div class="pb2"><i style="width:'+p+'%"></i></div>';
      else{bar='<div class="pb2 ind"><i></i></div>';extra=" · "+Math.round((Date.now()-TM[k])/1000)+" စက္ကန့်"}
    }else{delete TM[k];ic={ok:"✅",err:"❌",pause:"✋",wait:"⚪"}[s.s]||"⚪"}
    const pt=(s.s=="run"&&p!=null)?" — <b>"+p+"%</b>":(s.s=="ok"?" — <b>100%</b>":"");
    return '<div class="st">'+ic+" "+esc(s.n)+pt+extra+(s.m?"<small>"+esc(s.m)+"</small>":"")+bar+"</div>"}).join("");
  $(OUT).innerHTML=h}
function showNJ(){const host=OUT=="steps2"?$("tx"):$("steps").parentElement;host.appendChild($("nj"));host.appendChild($("njh"));$("nj").style.display="block";$("njh").style.display="block"}

/* Thumbnail */
let TID=null,TBN=0,TWN=0,TBI=null,TBC="#FFE600",TBU=null;
function tbReset(){TBN=0;TWN=0;TBI=null;$("tbbox").style.display="none";$("tbgo").style.display="block";$("tbm").textContent=""}
async function tbFont(){const f=FONTS[$("fsel").value];try{await document.fonts.load("700 40px "+f[1],"မြန်မာကခ");await document.fonts.ready}catch(e){}return f}
function tbLines(cx,txt,maxW){const out=[];txt.split("\n").forEach(p=>{p=p.trim();if(!p)return;let cur="";
  p.replace(SYL,"|$1").split("|").filter(Boolean).forEach(s=>{if(cur&&cx.measureText((cur+s).trim()).width>maxW){out.push(cur.trim());cur=s}else cur+=s});
  if(cur.trim())out.push(cur.trim())});return out}
async function tbDraw(){if(!TBI)return;const f=await tbFont(),c=$("tbc"),W=TBI.width,H=TBI.height;c.width=W;c.height=H;const x=c.getContext("2d");
  x.drawImage(TBI,0,0);const g=x.createLinearGradient(0,0,0,H*.5);g.addColorStop(0,"rgba(0,0,0,.8)");g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,W,H*.5);
  let fs=Math.min(W,H)*(+$("tbs").value)/100,L;const txt=$("tbt").value;
  for(let k=0;k<10;k++){x.font="700 "+fs+"px "+f[1]+",sans-serif";L=tbLines(x,txt,W*.9);if(L.length<=4)break;fs*=.92}
  x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";x.lineWidth=fs*.24;x.strokeStyle="#000";x.shadowColor="rgba(0,0,0,.75)";x.shadowBlur=fs*.18;
  const lh=fs*1.25,y0=H*.035+fs*.75;L.forEach((t,i)=>x.strokeText(t,W/2,y0+i*lh));x.shadowBlur=0;x.fillStyle=TBC;L.forEach((t,i)=>x.fillText(t,W/2,y0+i*lh));
  c.toBlob(b=>{if(!b)return;if(TBU)URL.revokeObjectURL(TBU);TBU=URL.createObjectURL(b);$("tbd").href=TBU;$("tbd").download="thumbnail_"+Date.now()+".jpg"},"image/jpeg",.93)}
async function tbImg(){$("tbn").disabled=true;$("tbm").className="wn";$("tbm").textContent="⏳ ပုံရွေးနေသည်...";
  try{const r=await OX.f("/api/thumb/"+TID+"?n="+TBN);if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.error||"မအောင်မြင်ပါ")}
    TBI=await createImageBitmap(await r.blob());await tbDraw();$("tbm").textContent=""}
  catch(e){$("tbm").className="er";$("tbm").textContent="❌ "+e.message}$("tbn").disabled=false}
async function tbTxt(){$("tbw").disabled=true;
  try{const r=await post("/api/thumb/text",{id:TID,n:TWN}),j=await r.json();if(!r.ok)throw new Error(j.error||"မအောင်မြင်ပါ");$("tbt").value=j.text;await tbDraw();
    if(!j.ai){$("tbm").className="wn";$("tbm").textContent="ℹ Gemini နဲ့ မရလို့ ဇာတ်ကြောင်းထဲက စာကို ယူထားတယ် – ကိုယ်တိုင် ပြင်ပါ"}}
  catch(e){$("tbm").className="er";$("tbm").textContent="❌ "+e.message}$("tbw").disabled=false}
["#FFE600","#FFFFFF","#FF3B30","#00E5FF"].forEach(c=>{const b=document.createElement("button");b.style.background=c;b.onclick=()=>{TBC=c;tbDraw()};$("tbcol").appendChild(b)});
$("tbgo").onclick=async()=>{if(!TID)return;$("tbgo").style.display="none";$("tbbox").style.display="block";await Promise.all([tbImg(),tbTxt()])};
$("tbn").onclick=()=>{TBN++;tbImg()};$("tbw").onclick=()=>{TWN++;tbTxt()};
$("tbt").addEventListener("input",tbDraw);$("tbs").addEventListener("input",()=>{$("tbsv").textContent=$("tbs").value+"%";tbDraw()});

async function poll(tk,id){let fails=0,wt=0;
  while(tk==RUN){let j;
    try{j=await (await OX.f("/api/job/"+id)).json();fails=0}
    catch(e){fails++;if(fails>=3){if(tk==RUN)draw([{s:"err",n:"Network Error",m:"Server ချိတ်မရတော့ပါ – Termux link ပြောင်းသွားနိုင်ပါတယ်"}]);return}await sleep(2000);continue}
    if(tk!=RUN)return;
    draw(j.steps||[]);
    if(j.status=="wait"){
      const me=OX.me();
      if(j.tr){$("src").value=j.text||"";$("tr").value=j.tr;await proceed(id,tk,j.hook);return}
      if(j.draft){$("src").value=j.text||"";$("tr").value=j.draft;$("tx").style.display="block";$("tx").scrollIntoView();
        $("chk").innerHTML='<div class="wn">✍ Google Translate နဲ့ မူကြမ်း ရေးပေးထားတယ် – ဖတ်ပြီး ပြင်စရာရှိရင် ပြင်ပါ၊ ပြီးမှ "ဆက်သွား ▶" နှိပ်ပါ'+(j.tr_err?" · "+esc(j.tr_err):"")+"</div>";return}
      if(!j.tr_err&&me&&me.hasGem&&wt<4){wt++;await sleep(1500);continue}
      if($("tx").style.display=="none"){$("src").value=j.text;$("tx").style.display="block";$("tx").scrollIntoView()}
      if(j.tr_err)$("chk").innerHTML='<div class="wn">⚠ '+esc(j.tr_err)+"</div>";
      return}
    if(j.status=="done"){TID=id;tbReset();$("ov").src=OX.u("/api/video/"+id);$("dl").href=OX.u("/api/video/"+id+"?dl=1");$("oc").style.display="block";$("oc").scrollIntoView();showNJ();OX.refresh().then(showQ);return}
    if(j.status=="error"){showNJ();OX.refresh().then(showQ);return}
    await sleep(1000)}}

$("go").onclick=async()=>{
  if(!SRCID&&!$("vf").files[0]){alert("Video (ဖိုင်/link) ရွေးပါ");return}
  await OX.refresh();showQ();const me=OX.me();
  if(me&&!me.hasKey){alert("AssemblyAI API key မသိမ်းရသေးပါ – Menu → Account မှာ သိမ်းပါ");OX.go("account");return}
  if(me&&me.free<1&&me.vids<1){alert("Video ထုတ်ခွင့် မကျန်တော့ပါ – Package ဝယ်ပါ");OX.go("package");return}
  if(DUR>MAXS+5){alert("Video က ၁၅ မိနစ်ထက် ကျော်နေပါတယ် – အောက်က ✂ ဖြတ်ယူမည်နဲ့ ဖြတ်ပါ");return}
  OUT="steps";$("steps2").innerHTML="";
  $("go").disabled=true;$("oc").style.display="none";$("tx").style.display="none";$("tr").value="";$("tr").readOnly=false;$("chk").innerHTML="";$("ck").disabled=false;$("ct").disabled=false;
  const tk=RUN;
  try{const id=await ensureId();JID=id;
    const r=await post("/api/transcribe",{id,aai:"account",mode});const j=await r.json().catch(()=>({}));
    if(!r.ok){draw([{s:"err",n:"မအောင်မြင်ပါ",m:j.error||"Error"}]);if(r.status==402)OX.go("package");$("go").disabled=false;return}
    await poll(tk,id)
  }catch(e){draw([{s:"err",n:"Network Error",m:e.message}])}
  if(tk==RUN)$("go").disabled=false};

$("cp").onclick=async()=>{const t=$("src").value;
  try{await navigator.clipboard.writeText(t)}catch(e){$("src").select();document.execCommand("copy")}
  $("cp").textContent="✅ Copy ကူးပြီး";setTimeout(()=>$("cp").textContent="📋 Copy",1500)};
function show(j){let h="";
  (j.errors||[]).forEach(e=>h+='<div class="er">❌ '+esc(e)+"</div>");
  (j.warnings||[]).slice(0,10).forEach(e=>h+='<div class="wn">⚠ '+esc(e)+"</div>");
  if(j.ok)h='<div class="ok">✅ မှန်ပါသည် ('+j.count+"/"+j.total+" ကြောင်း)</div>"+h;$("chk").innerHTML=h}
$("ck").onclick=async()=>show(await (await post("/api/check",{id:JID,text:$("tr").value})).json());

async function proceed(id,tk,hook){
  const auto=$("tx").style.display=="none";
  OUT=auto?"steps":"steps2";if(!auto){$("steps").innerHTML="";$("tr").readOnly=true}
  $("ct").disabled=true;
  const back=()=>{$("ct").disabled=false;$("tr").readOnly=false;OUT="steps"};
  try{
    const c=await (await post("/api/check",{id,text:$("tr").value})).json();
    if(!c.ok){$("tx").style.display="block";show(c);back();return}
    const hk=($("hk").checked&&hook&&hook.text)?hook:null;
    if($("son").checked)await makeSubs(id,hk);
    const wmOn=$("wmon").checked&&$("wmtext").value.trim();if(wmOn)await makeWM(id);
    const {W,H}=WH(),opts={mode,W,H,flip:$("flip").checked,bg:$("bgon").checked?+$("bgb").value:0,fx:$("fx").value,vol:+$("vol").value,
      crop:{on:$("cropon").checked,...CR},blur:{on:$("bon").checked,...B,s:+$("bs").value},sub:{on:$("son").checked,...SUB},wm:{on:!!wmOn,...WMB},
      color:{on:colOn(),b:+$("cb").value,c:+$("cc").value,s:+$("cs").value,w:+$("cw").value}};
    if(hk)opts.hook={text:hk.text,t:hk.t};
    const r=await post("/api/continue",{id,voice:$("voice").value,cbase:$("cbase").value,cid:$("cid").value,voices:{},pitch:$("pitch").value,rate:$("rate").value,text:$("tr").value,opts});
    const j=await r.json().catch(()=>({}));
    if(!r.ok){$("tx").style.display="block";show(j);$("steps2").innerHTML="";back();if(r.status==402){alert("Video ထုတ်ခွင့် မကျန်တော့ပါ – Package ဝယ်ပါ");OX.go("package")}}
    else{$("chk").innerHTML="";$("ck").disabled=true;$("go").disabled=true;showNJ();await OX.refresh();showQ();await poll(tk,id)}
  }catch(e){draw([{s:"err",n:"Network Error",m:e.message}]);back()}}
$("ct").onclick=()=>{if(!$("tr").value.trim()){alert("ဘာသာပြန်စာ ထည့်ပါ");return}proceed(JID,RUN,null)};

$("nj").onclick=()=>{
  RUN++;JID=null;SRCID=null;until=0;V.pause();V.removeAttribute("src");V.load();DUR=0;OUT="steps";
  $("vf").value="";$("url").value="";$("dp").style.display="none";$("tpw").style.display="none";
  ["vwc","tc","tx","oc","nj","njh"].forEach(k=>$(k).style.display="none");
  $("steps").innerHTML="";$("steps2").innerHTML="";$("tr").value="";$("tr").readOnly=false;$("chk").innerHTML="";$("src").value="";
  $("go").disabled=false;$("ct").disabled=false;$("ck").disabled=false;
  OX.refresh().then(showQ);window.scrollTo(0,0)};
applyUI();
}};

/* Account မှာ Gemini key ကွက် ထည့်ပေး */
(function(){const t=setInterval(()=>{
  if(!window.OX||!document.getElementById("pg-account")||!document.getElementById("out"))return;
  clearInterval(t);
  const c=document.createElement("div");c.className="card";
  c.innerHTML='<h2>✨ Google AI Studio (Gemini) API key</h2><small class="wn">ထည့်ထားရင် ဘာသာပြန်ကို Gemini က အလိုအလျောက် လုပ်ပေးမယ်၊ Hook လည်း ရေးပေးမယ်</small><input id="gkey" type="password" placeholder="AQ... key" style="margin-top:6px"><button id="gsave">Save</button><div id="gmsg" style="margin-top:6px"></div>';
  const o=document.getElementById("out");o.parentNode.insertBefore(c,o);
  document.getElementById("gsave").onclick=async()=>{
    const k=document.getElementById("gkey").value.trim(),m=document.getElementById("gmsg");
    if(!k){m.className="er";m.textContent="Key ထည့်ပါ";return}
    try{const r=await OX.post("/api/me/gem",{key:k});m.className=r.ok?"ok":"er";m.textContent=r.ok?"✅ Save ပြီးပါပြီ":"❌ မအောင်မြင်ပါ";if(r.ok){document.getElementById("gkey").value="";OX.refresh()}}
    catch(e){m.className="er";m.textContent="❌ Network Error"}};
  setInterval(()=>{const m=OX.me(),g=document.getElementById("gkey");if(m&&m.hasGem&&g&&!g.value)g.placeholder="✅ Save ထားပြီး (ပြောင်းချင်မှ ထည့်ပါ)"},2000);
},300)})();
})();
