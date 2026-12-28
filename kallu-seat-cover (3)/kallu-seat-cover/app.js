/* ===== YAHAN APNI DETAILS BHAREIN ===== */
const SHOP_NAME = 'KALLU SEAT COVER';
const PHONE     = '7522857470';   // 10 digit mobile number, jaise '9XXXXXXXXX'
const ADDRESS = 'Polytechnic Chauraha, near Indira Nagar Metro Station, Lucknow';
const SHEET_CSV = 'https://docs.google.com/spreadsheets/d/1wXeIGxpD6Z6Lz_A4_3Gi7oW-_edhyH6c6OUemZErmzs/gviz/tq?tqx=out:csv&headers=1';   // optional: published Google Sheet CSV link
let data = [
  ['Repairing','School bench / chair seat repair','Tooti ya dheeli seat ki marammat',''],
  ['Repairing','Auditorium / hall seat repair','Hall ki kursiyon ki seat aur back',''],
  ['Repairing','School bus seat repair','Fati seat, foam aur cover ka kaam',''],
  ['Seat Cover','Naya seat cover','Naap ke hisaab se silai aur fitting',''],
  ['Seat Cover','Foam badalna','Dabi hui foam ki jagah nayi foam',''],
  ['Seat Cover','Car seat cover','Car ki seat ke liye naap se cover',''],
  ['Seat Cover','Bike seat cover','Bike ki seat par naya cover',''],
  ['Interior','Roof (chhat) lining','Van ki chhat par naya kapda ya rexine',''],
  ['Interior','Floor mat','Bus ke floor par mat bichana',''],
  ['Side Pipe','Side window pipe fitting','Bus, Omni van, Eeco aur Magic van ke liye','']
];
const MATERIALS = [
  ['Rexine','per meter',''],
  ['Seat cover kapda','per meter',''],
  ['Foam','per seat',''],
  ['Side window pipe','per piece','']
];
const PHOTOS = {
  "Bus Seat": [
    "bus1.jpg",
    "bus2.jpg",
    "bus3.jpg",
    "bus4.jpg",
    "bus5.jpg",
    "bus6.jpg",
    "bus7.jpg"
  ],
  "Van Seat": [
    "van1.jpg",
    "van2.jpg",
    "van3.jpg",
    "van4.jpg",
    "van5.jpg",
    "van6.jpg",
    "van7.jpg",
    "van8.jpg"
  ],
  "Car Seat Cover": [
    "car1.jpg",
    "car2.jpg",
    "car3.jpg"
  ],
  "Bike Seat Cover": [
    "bike1.jpg",
    "bike2.jpg",
    "bike3.jpg"
  ],
  "Roof (Chhat) Work": [
    "roof1.jpg",
    "roof2.jpg"
  ],
  "Floor Mat": [
    "mat1.jpg",
    "mat2.jpg"
  ],
  "Seat Cover Kapda": [
    "kapda1.jpg"
  ]
};

const $ = id => document.getElementById(id);
const esc = s => String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const digits = PHONE.replace(/\D/g,'').slice(-10);
const waLink = text => 'https://wa.me/91'+digits+'?text='+encodeURIComponent(text);
function parseCSV(t){const rows=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];
 if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}
 else if(c=='"')q=true;else if(c==','){row.push(f);f=''}else if(c=='\n'||c=='\r'){if(c=='\r'&&t[i+1]=='\n')i++;row.push(f);rows.push(row);row=[];f=''}else f+=c}
 if(f||row.length){row.push(f);rows.push(row)}return rows}

let materials = MATERIALS;
const price = (p,name) => p ? '₹'+esc(p) : '<button type="button" data-ask="'+esc(name)+'">Rate poochhein</button>';
const row = (name,sub,p,i) => '<div class="card item rise" style="--d:'+Math.min(i,8)*.07+'s"><div><b>'+esc(name)+'</b><span>'+esc(sub)+'</span></div><div class="pr">'+price(p,name)+'</div></div>';

function render(){
  if($('list')){
    const q = $('q').value.trim().toLowerCase();
    const shown = data.filter(r => (r[0]+' '+r[1]+' '+r[2]).toLowerCase().includes(q));
    $('list').innerHTML = [...new Set(shown.map(r=>r[0]))].map(c =>
      '<h2>'+esc(c)+'</h2>' + shown.filter(r=>r[0]===c).map((r,i)=>row(r[1],r[2],r[3],i)).join('')).join('') || '<p>Kuch nahi mila. Humse seedha poochhein.</p>';
  }
  if($('rates')) $('rates').innerHTML = materials.map((m,i)=>row(m[0],m[1],m[2],i)).join('');
  if($('f3')) $('f3').innerHTML = data.map(r=>'<option>'+esc(r[1])+'</option>').join('') + '<option>Koi aur kaam</option>';
}
if($('q')) $('q').oninput = render;

if($('gal')) $('gal').innerHTML = Object.entries(PHOTOS).map(([title,files]) =>
  '<h2>'+title+'</h2><div class="gal">' + files.map((f,i) =>
    '<a class="rise" style="--d:'+(i%4)*.1+'s" href="'+f+'" target="_blank"><img src="'+f+'" alt="'+title+' ka kaam" loading="lazy"></a>').join('') + '</div>').join('');

document.querySelectorAll('[data-call]').forEach(a => a.href = 'tel:+91'+digits);
document.querySelectorAll('[data-wa]').forEach(a => a.href = waLink('Namaste, mujhe seat repairing ke baare me jaankari chahiye.'));
document.onclick = e => {
  const b = e.target.closest && e.target.closest('[data-ask]');
  if(!b) return;
  const name = b.dataset.ask;
  $('askT').textContent = name;
  $('askCall').href = 'tel:+91'+digits;
  $('askWa').href = waLink('Namaste, mujhe "'+name+'" ka rate jaanna hai.');
  $('ask').showModal();
};
$('askClose').onclick = () => $('ask').close();
if($('form')) $('form').onsubmit = e => {
  e.preventDefault();
  location.href = waLink('Enquiry\nSchool/College: '+$('f1').value+'\nArea: '+$('f2').value+'\nKaam: '+$('f3').value+'\nSeats: '+($('f4').value||'pata nahi'));
};
render();

if(SHEET_CSV) fetch(SHEET_CSV+(SHEET_CSV.includes('?')?'&':'?')+'t='+Date.now())
  .then(r=>{if(!r.ok) throw 0; return r.text()})
  .then(t=>{
    if((parseCSV(t)[0]||[])[0]?.trim().toLowerCase()!=='category') return;
    const rows = parseCSV(t).slice(1).map(r=>[0,1,2,3].map(i=>(r[i]||'').trim())).filter(r=>r[1]);
    const mats = rows.filter(r=>r[0].toLowerCase()==='material');
    const services = rows.filter(r=>r[0].toLowerCase()!=='material').map(r=>[r[0]||'Services',r[1],r[2],r[3]]);
    if(mats.length) materials = mats.map(r=>[r[1],r[2],r[3]]);
    if(services.length) data = services;
    render();
  }).catch(()=>{});
