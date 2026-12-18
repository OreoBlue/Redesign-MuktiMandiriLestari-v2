import {pages} from './pages.js';
export const groups={company:['profile','director','vision','legality','about'],product:['transport','collection','facility','finish'],news:['ibcsd','expo19','expo20','pioneer','waste']};
export function archiveUI(lang){
 const t=(id,en)=>lang==='id'?id:en;
 const names={home:t('Beranda','Home'),company:t('Informasi Perusahaan','Company Information'),csr:pages.csr[lang],product:t('Produk & Layanan','Product & Service'),news:t('Berita & Acara','News & Event')};
 const anchor=(key,label)=>'<a href="#'+key+'">'+label+'</a>';
 const photo=(name,alt)=>'<img loading="lazy" src="/assets/'+name+'.webp" alt="'+alt+'">';
 function navigation(key){return Object.entries(names).map(([k,label])=>{
 if(k==='company'||k==='product')return '<details class="branch"><summary>'+label+'</summary><div>'+groups[k].map(r=>anchor(r,pages[r][lang])).join('')+'</div></details>';
 return anchor(k,label);
 }).join('')}
 function listings(keys){return '<div class="stories">'+keys.map(k=>'<a href="#'+k+'">'+(pages[k].image?photo(pages[k].image,''):'')+'<strong>'+pages[k][lang]+' →</strong></a>').join('')+'</div>'}
 function section(key){
 const p=pages[key], parent=Object.keys(groups).find(g=>groups[g].includes(key));
 if(!p)return '<section class="wrap"><h1>'+names[key]+'</h1>'+listings(groups[key])+'</section>';
 const pictures=({director:['president-message-scaled-1','direktur1'],csr:['csr1','umroh-scaled','csr3'],transport:['fleet0','fleet1','fleet2'],collection:['collect0','collect1','collect2']})[key];
 const titles=p.rows.map(([s])=>s.includes(' / ')?s.split(' / ')[lang==='id'?0:1]:s);
 const gallery=pictures?'<figure class="gallery"><img id="featured" src="/assets/'+pictures[0]+'.webp" alt="'+p[lang]+'"><figcaption id="caption"></figcaption><div>'+pictures.map((n,i)=>'<button data-photo="'+n+'" data-caption="'+(['director','csr'].includes(key)?titles[i]:p[lang]+' · '+(i+1))+'">'+photo(n,p[lang]+' '+(i+1))+'</button>').join('')+'</div></figure>':p.image?'<figure class="gallery">'+photo(p.image,p[lang])+'</figure>':'';
 return '<section class="wrap archive"><div class="crumb">'+anchor('home',names.home)+(parent?' / '+anchor(parent,names[parent]):'')+'</div><h1>'+p[lang]+'</h1><div class="editorial">'+gallery+'<div>'+p.rows.map((r,i)=>'<article><h2>'+titles[i]+'</h2><p>'+r[lang==='id'?1:2]+'</p></article>').join('')+'</div></div>'+
 (parent==='product'?anchor('request/'+key,t('Konsultasikan layanan ini','Enquire about this service')+' →'):'')+
 (key==='about'?anchor('contact',t('Alamat, peta & kontak','Addresses, maps & contact')+' →'):'')+
 (parent?'<div class="related">'+groups[parent].filter(k=>k!==key).map(k=>anchor(k,pages[k][lang])).join('')+'</div>':'')+'</section>';
 }
 return {navigation,section,listings,names};
}

