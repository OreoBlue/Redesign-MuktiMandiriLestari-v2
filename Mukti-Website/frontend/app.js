import {archiveUI,groups} from './archive.js';
import {pages} from './pages.js';
import {sites,email,whatsapp,topics} from './knowledge.js';
const $=s=>document.querySelector(s);
let lang=localStorage.getItem('language')==='en'?'en':'id';
const t=(id,en)=>lang==='id'?id:en;
const img=(name,alt='')=>'<img loading="lazy" src="/assets/'+name+'.webp" alt="'+alt+'">';
const link=(url,label)=>'<a class="action" href="'+url+'">'+label+' ↗</a>';
const profile='/assets/company-profile-2023.pdf';
const partners=[
 ['itb','Institut Teknologi Bandung'],
 ['ui','Universitas Indonesia'],
 ['logo-unido','United Nations Industrial Development Organization'],
 ['logo-un-1','UN Environment'],
 ['logo-itu','International Telecommunication Union'],
 ['logo-prevent','PREVENT Waste Alliance'],
 ['logo-base','Basel Convention'],
 ['logo-iep','International Environmental Partnership'],
 ['logo-klh','Kementerian Lingkungan Hidup'],
 ['logo-komite','Komite Peduli Lingkungan Hidup Indonesia'],
 ['logo-agencyusa','United States Environmental Protection Agency'],
 ['us','United States Environmental Protection Agency'],
 ['protek','Environmental Protection Administration, Taiwan'],
 ['logo-iafis-1','ISAFIS'],
 ['99998-ifat22-logo-ifat-munich-rgb-max-1200x630-1','IFAT Munich'],
 ['logo-ewaste','E-Waste World Conference & Expo'],
 ['logo1400','ISO 14001'],
 ['logo4001','ISO 45001'],
 ['whatsapp-image-2025-06-16-at-10-44-17','AGS'],
 ['logo-muktifondation','Mukti Foundation']
];
function partnerSection(){
 const logos=partners.map(([file,name])=>'<li>'+img(file,name)+'</li>').join('');
 return '<section class="wrap"><h2 id="partners-title">'+t('Jejaring & mitra','Network & partners')+'</h2><ul class="logos" aria-labelledby="partners-title">'+logos+'</ul></section>';
}
const labels=()=>[t('Beranda','Home'),t('Tentang Kami','About Us'),t('Layanan & Produk','Services & Products'),t('Kontak','Contact')];
function locations(){return '<div class="sites">'+sites.map(([name,city,address,map])=>'<article><small>'+name+'</small><h3>'+city+'</h3><p>'+address+'</p>'+link(map,t('Buka peta','Open map'))+'</article>').join('')+'</div>'}
const certification='ISO 45001:2018 · ISO 14001:2015 · CIQS 2000:2018';
function home(){return '<section class="hero"><div><h1>Pioneering Responsible <em>E-Waste Recycling</em></h1><p>'+t('Pengelolaan limbah elektronik terintegrasi di Indonesia, dari pengumpulan dan pengangkutan hingga daur ulang dan pemulihan material.','Integrated e-waste management in Indonesia, from collection and transport to recycling and material recovery.')+'</p>'+link('#request',t('Minta penawaran','Request a quote'))+'</div></section><section class="wrap intro"><div><small>PT Mukti Mandiri Lestari</small><h2>'+t('Dari Cikarang untuk Indonesia','From Cikarang to Indonesia')+'</h2><p>'+t('Berdiri sebagai perseroan pada 21 Juni 2004, Mukti mengembangkan jaringan pengumpulan limbah elektronik dan memperluas operasinya ke Purwakarta pada 2021.','Incorporated on 21 June 2004, Mukti developed its e-waste collection network and expanded operations to Purwakarta in 2021.')+'</p>'+link('#profile',t('Perjalanan Mukti','Company history'))+'</div><aside><b>39</b><p>'+t('titik pengumpulan di Indonesia pada 2017','drop-off points across Indonesia in 2017')+'</p></aside></section><section class="wrap"><h2>'+labels()[2]+'</h2>'+archiveUI(lang).listings(groups.product)+link('#product',t('Lihat layanan dan material','Explore services and materials'))+'</section><section class="band wrap"><h2>'+t('Mengenal Mukti','Inside Mukti')+'</h2>'+link('https://youtu.be/mq-2XdfTEMg',t('Tonton video profil','Watch company film'))+' '+link(profile,t('Baca profil perusahaan · PDF','Read company profile · PDF'))+'<p>'+t('Sertifikasi dalam arsip perusahaan','Certifications listed in company records')+'<br>'+certification+'</p></section><section class="wrap"><h2>'+t('Kegiatan & CSR','Activities & CSR')+'</h2><div class="cards news"><article>'+img('csr1')+'<small>25.04.2019</small><h3>'+t('Penanaman pohon di Situ Ciganti','Tree planting at Situ Ciganti')+'</h3><p>'+t('Kegiatan konservasi bersama KPLHI, Peak Global, dan MML Group.','A conservation activity with KPLHI, Peak Global and MML Group.')+'</p></article><article>'+img('whatsapp-image-2023-04-03-at-13-34-06-e1680505784421-980x551')+'<small>05.04.2023</small><h3>'+t('Mukti bergabung dengan IBCSD','Mukti joins IBCSD')+'</h3><p>Indonesia Business Council for Sustainable Development.</p></article></div></section>'+partnerSection()+'<section class="wrap"><h2>'+t('Lokasi kami','Our locations')+'</h2>'+locations()+'</section>'}
function contact(){
 const fields = [
  ['name',t('Nama','Name'),100,'text','name',true],
  ['email',t('Email kontak','Contact email'),160,'email','email',true],
  ['company',t('Perusahaan (opsional)','Company (optional)'),120,'text','organization',false],
  ['material',t('Jenis material','Material type'),160,'text','off',true],
  ['quantity',t('Perkiraan jumlah & satuan','Estimated quantity & unit'),160,'text','off',true],
  ['pickup_location',t('Lokasi penjemputan','Pickup location'),160,'text','off',true]
 ];
 const inputs=fields.map(([name,label,max,type,autocomplete,required])=>
  '<label>'+label+'<input name="'+name+'" type="'+type+'" autocomplete="'+autocomplete+'" maxlength="'+max+'" '+(required?'required':'')+'></label>'
 ).join('');
 return '<section class="wrap"><h1>'+labels()[3]+'</h1>'+locations()+'<div class="contact"><section><h2>'+t('Hubungi tim Mukti','Reach the Mukti team')+'</h2>'+link(whatsapp,'WhatsApp +62 821 2347 0060')+'<br>'+link('mailto:'+email,email)+'<p>Instagram · '+link('https://www.instagram.com/muktimandirilestari/','@muktimandirilestari')+'<br>LinkedIn · Mukti Mandiri Lestari</p></section><form id="quote"><h2>'+t('Minta penawaran','Request a quote')+'</h2>'+inputs+'<label class="quote-consent"><input type="checkbox" name="consent" required><span>'+t('Saya setuju data ini disimpan untuk tindak lanjut permintaan penawaran oleh tim Mukti.','I agree that these details may be stored for Mukti to follow up on my quotation request.')+'</span></label><button type="submit">'+t('Kirim permintaan','Submit request')+'</button><div id="review" role="status" aria-live="polite"></div></form></div></section>';
}

function bindQuote(context){
 const form=$('#quote');
 const review=$('#review');
 const button=form.querySelector('button[type="submit"]');
 const fields=form.querySelectorAll('input');
 let draftId=crypto.randomUUID();
 let completed=false;
 form.oninput=()=>{
  draftId=crypto.randomUUID();
  review.replaceChildren();
  completed=false;
  button.disabled=false;
 };
 form.onsubmit=async event=>{
  event.preventDefault();
  if(button.disabled || completed)return;
  const language=lang;
  const values=Object.fromEntries(new FormData(form));
  const request={...values,id:draftId,lang:language,consent:values.consent==='on',
   service:context && Object.hasOwn(pages,context)?context:''};
  const status=(id,en)=>language==='id'?id:en;
  button.disabled=true;
  fields.forEach(input=>input.disabled=true);
  review.textContent=status('Mengirim permintaan…','Submitting request…');
  try{
   const response=await fetch('/api/quotes',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify(request),signal:AbortSignal.timeout(12000)
   });
   const result=await response.json();
   if(!response.ok || !result.saved || result.id!==draftId){
    throw Error(response.status===429?'limit':'failed');
   }
   completed=true;
   const confirmation=document.createElement('p');
   confirmation.textContent=status('Permintaan tersimpan. Nomor referensi: ','Request saved. Reference: ')+result.id;
   const followup=document.createElement('a');
   followup.className='action';
   followup.href=whatsapp+'?text='+encodeURIComponent(status('Halo Mukti, saya ingin menindaklanjuti permintaan ','Hello Mukti, I would like to follow up on request ')+result.id);
   followup.textContent=status('Tindak lanjuti via WhatsApp ↗','Follow up via WhatsApp ↗');
   review.replaceChildren(confirmation,followup);
  }catch(error){
   review.textContent=error.message==='limit'
    ?status('Batas permintaan hari ini tercapai. Silakan hubungi tim Mukti.','Daily request limit reached. Please contact Mukti.')
    :status('Penyimpanan belum dapat dikonfirmasi. Coba kirim ulang.','Saving could not be confirmed. Please retry.');
  }finally{
   fields.forEach(input=>input.disabled=false);
   button.disabled=completed;
  }
 };
}
let sectionObserver;
function observeHomeSections(page){
 sectionObserver?.disconnect();
 if(page!=='home'||!window.IntersectionObserver||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 sectionObserver ??= new window.IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   entry.target.classList.add('section-enter');
   sectionObserver.unobserve(entry.target);
  }
 },{rootMargin:'0px 0px -48px'});
 document.querySelectorAll('#main > .wrap').forEach(section=>{
  if(section.getBoundingClientRect().top>=window.innerHeight)sectionObserver.observe(section);
 });
}
function render(){
 const [hash,context]=location.hash.slice(1).split('/');
 const ui=archiveUI(lang);
 const route=hash==='request'?'contact':hash==='services'?'product':hash;
 const page=route==='contact'||Object.hasOwn(pages,route)||Object.hasOwn(groups,route)?route:'home';
 document.documentElement.lang=lang;
 document.title=(pages[page]?.[lang]||ui.names[page]||labels()[3])+' | PT Mukti Mandiri Lestari';
 $('#nav').innerHTML=ui.navigation(page);
 $('#nav').querySelectorAll('details').forEach(el=>el.ontoggle=()=>{if(el.open)$('#nav').querySelectorAll('details').forEach(other=>{if(other!==el)other.open=false})});
 const current=[...$('#nav').querySelectorAll('a')].find(a=>a.hash==='#'+page);
 if(current)current.setAttribute('aria-current','page');
 $('#lang').textContent=lang==='id'?'EN':'ID';$('#lang').ariaLabel=t('Switch to English','Ganti ke Bahasa Indonesia');
 $('#main').innerHTML=page==='home'?home():page==='contact'?contact():pages[page]||groups[page]?ui.section(page):home();$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');
 $('#footer').innerHTML='<strong>PT Mukti Mandiri Lestari</strong><span>Integrated Waste Management Solutions</span>'+link('mailto:'+email,email)+' '+link('#contact',labels()[3]);
 const thumbs=[...document.querySelectorAll('[data-photo]')];
 function selectPhoto(button){$('#featured').src='/assets/'+button.dataset.photo+'.webp';$('#featured').alt=button.dataset.caption;$('#caption').textContent=button.dataset.caption;thumbs.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))}
 thumbs.forEach(b=>b.onclick=()=>selectPhoto(b));if(thumbs.length)selectPhoto(thumbs[0]);
 if(page==='contact')bindQuote(context);
 if(hash==='request')$('#quote').scrollIntoView();else window.scrollTo(0,0);
 observeHomeSections(page);
}
window.onhashchange=render;$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String($('#nav').classList.toggle('open')));
$('#lang').onclick=()=>{lang=lang==='id'?'en':'id';localStorage.setItem('language',lang);render();resetChat()};
function bubble(text,user=false){const p=document.createElement('p');p.textContent=text;p.className=user?'user':'bot';$('#log').append(p);$('#log').scrollTop=$('#log').scrollHeight;return p}
let history=[];
function resetChat(){history=[]; $('#log').replaceChildren();bubble(t('Halo, saya asisten Mukti. Ada yang ingin ditanyakan tentang layanan kami?','Hello, I’m the Mukti assistant. How can I help with our services?'));
 const notice=$('#chat-notice');notice.textContent=t('Chat untuk informasi umum. Hindari data pribadi atau rahasia. Pertanyaan dapat diproses oleh Google Gemini.','For general information. Avoid personal or confidential data. Questions may be processed by Google Gemini.');
 $('#prompts').replaceChildren();for(const label of [t('Material','Materials'),t('Penawaran','Quote'),t('Lokasi','Locations')]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>ask(label);$('#prompts').append(b)}
 $('#ask input').placeholder=t('Tulis pertanyaan…','Write a question…');$('#ask input').ariaLabel=$('#ask input').placeholder;$('#ask button').ariaLabel=t('Kirim','Send');}
async function ask(message){if(!message.trim()||$('#ask button').disabled)return;$('#ask button').disabled=true;bubble(message,true);const p=bubble('…');
 try {
  let topic='unknown',source;
  try {
   const res=await fetch('/api/chat',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({message,lang,history}),
    signal:AbortSignal.timeout(13000)
   });
   if(!res.ok)throw Error('Chat request failed');
   const data=await res.json();
   if(!p.isConnected)return;
   p.textContent=data.reply;
   topic=data.topic;
   source=data.source;
   history=[...history,{role:'user',content:message},{role:'assistant',content:data.reply.slice(0,500)}].slice(-4);
   $('.chathead strong').textContent=data.mode==='ai'?'Mukti Care · Gemini':'Mukti Care · FAQ';
  } catch {
   if(!p.isConnected)return;
   p.textContent=topics.unknown[lang];
   $('.chathead strong').textContent='Mukti Care · FAQ';
  }
  const a=document.createElement('a');
  a.href=({material:'#services',location:'#contact',quote:'#request'})[topic]||whatsapp;
  a.textContent=({material:labels()[2],location:labels()[3],quote:t('Siapkan permintaan','Prepare request')})[topic]||'WhatsApp';
  if(source && Object.hasOwn(pages,source)){
   a.href='#'+source;
   a.textContent=pages[source][lang];
  }
  a.onclick=()=>{$('#chat').close();if(location.hash===a.hash && a.hash)render()};
  p.append(document.createElement('br'),a);
  $('#log').scrollTop=$('#log').scrollHeight;
 } finally {
  $('#ask button').disabled=false;
 }
}
$('#launcher').onclick=async()=>{$('#chat').showModal();try{const v=await (await fetch('/api/chat/status')).json();$('.chathead strong').textContent=v.mode==='Gemini'?'Mukti Care · '+t('Gemini siap','Gemini ready'):'Mukti Care · FAQ'}catch{$('.chathead strong').textContent='Mukti Care · FAQ'}};$('#close').onclick=()=>$('#chat').close();$('#ask').onsubmit=e=>{e.preventDefault();const el=$('#ask input');ask(el.value);el.value=''};render();resetChat();


document.addEventListener('click',e=>{if(!e.target.closest('#nav'))document.querySelectorAll('.branch[open]').forEach(x=>x.open=false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.branch[open]').forEach(x=>{x.open=false;x.querySelector('summary').focus()})});
