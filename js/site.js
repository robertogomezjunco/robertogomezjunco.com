
{
document.querySelectorAll("[data-since]").forEach(e=>{e.firstChild.nodeValue=String(new Date().getFullYear()-+e.dataset.since);});
const books=[["El ilustre pigmeo", "ilustre-pigmeo", "https://a.co/d/0eRhJHYO", 2017], ["Los crimencitos impunes", "crimencitos-impunes", "https://a.co/d/05WBd53q", 2018], ["Méjico Esdrúxulo", "mejico-esdrujulo", "https://a.co/d/0hFHKCZM", 2019], ["Miradas postreras", "miradas-postreras", "https://a.co/d/069FaRdS", 2022], ["Yo Conmigo", "yo-conmigo", "https://a.co/d/08xFR4fQ", 2023], ["Andanadas pictóricas (pinceladas de Vinicio de Martín)", "andanadas-pictoricas", "https://a.co/d/02cJSK2c", 2024], ["La estrepitosa defenestración de lo impoluto", "estrepitosa-defenestracion", "https://a.co/d/0e2nL3ru", 2026]];
document.getElementById("books").innerHTML=books.map(b=>`<a class="book" href="${b[2]}"><img src="img/libros/${b[1]}.webp" alt="Portada de ${b[0]}" width="480" height="720" loading="lazy"><b>${b[0]}</b><span>${b[3]} · Ver en Amazon</span></a>`).join("");
const plat=[["x","X","@rgomezjunco",1100,"1.1 M","https://x.com/rgomezjunco"],["facebook","Facebook","rgomezjunco",779,"779 K","https://www.facebook.com/rgomezjunco"],["youtube","YouTube","@rgomezjunco",247,"247 K","https://www.youtube.com/@rgomezjunco"],["tiktok","TikTok","@robertogomezjunco",195,"195 K","https://www.tiktok.com/@robertogomezjunco"],["instagram","Instagram","@robertogomezjunco",159,"159 K","https://www.instagram.com/robertogomezjunco"],["threads","Threads","@robertogomezjunco",59.2,"59.2 K","https://www.threads.net/@robertogomezjunco"],["spotify","Spotify","Podcast Diálogos sin Balón",0,"Escuchar","https://open.spotify.com/show/6sBVJliM6WbaRogFRi3ZrN"]];
const mx=1100;
document.getElementById("plat").innerHTML=plat.map(p=>`<a class="prow" href="${p[5]}"><div class="pname"><svg class="ico" aria-hidden="true"><use href="#i-${p[0]}"/></svg><span>${p[1]}<small>${p[2]}</small></span></div><div class="ptrack${p[3]?"":" none"}">${p[3]?`<div style="width:${(p[3]/mx*100).toFixed(1)}%"></div>`:""}</div><div class="pval${p[3]?"":" t"}">${p[4]}</div></a>`).join("");
const v=[["Facebook",6.1,"6.1 M"],["YouTube",1.9,"1.9 M"],["TikTok",0.98,"977 K"],["Instagram",0.59,"590 K"]];
document.getElementById("views").innerHTML=v.map(d=>`<div class="vrow"><span>${d[0]}</span><div class="ptrack"><div style="width:${(d[1]/6.1*100).toFixed(1)}%"></div></div><b>${d[2]}</b></div>`).join("");
const tr=document.getElementById("carTrack"),dots=[...document.querySelectorAll("#carDots i")];
const go=d=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);const n=(i+d+dots.length)%dots.length;tr.scrollTo({left:n*tr.clientWidth,behavior:"smooth"});};
document.getElementById("carPrev").addEventListener("click",()=>go(-1));document.getElementById("carNext").addEventListener("click",()=>go(1));
tr.addEventListener("scroll",()=>{const i=Math.round(tr.scrollLeft/tr.clientWidth);dots.forEach((d,k)=>d.classList.toggle("on",k===i));},{passive:true});

const PT=document.getElementById("pitch"),TIP=document.getElementById("tip");
const X1=y=>3+(y-1974)/(1988.6-1974)*37,X2=y=>60+(y-1989)/(2026.9-1989)*37;
const pct=v=>v.toFixed(2)+"%";
const clubs=[[1975.2,1977.5,"repeating-linear-gradient(90deg,#f4f4f4 0 7px,#1b1b1b 7px 10px)","Atl. Español","d76",1],[1977.5,1980.5,"#f2a900","Tigres","t77"],[1980.5,1982.6,"#2350a8","Monterrey","m80",1],[1982.6,1984.5,"repeating-linear-gradient(90deg,#d0102e 0 7px,#f4f4f4 7px 11px)","Chivas","ch83"],[1984.5,1986.1,"#c8202f","Toluca","to85",1],[1986.1,1988.4,"#f2a900","Tigres","to85"]];
const media=[[19,1989,2026.6,"#efe6cf","Columna en Grupo Reforma","c89"],[29,1991,1994.3,"#9fb0c8","Radio","r91",1],[29,1994.3,2004,"#dbe3ee","TV Azteca","tv94"],[29,2005.5,2007,"#9fb0c8","W","tl07",1],[29,2007,2012.85,"#dbe3ee","Televisa","tl07"],[29,2012.85,2026.6,"#c9a24a","ESPN","e12"],[39,2019,2026.6,"#ffffff","YouTube y redes","yt19"]];
const marks=[[X1,1974.35,44,"1974","La apuesta","a74"],[X1,1980.2,44,"1980","Selección","s80"],[X1,1984.5,44,"1984","Final","f84"],[X1,1976.4,54,"1976","Debut","d76"],[X1,1981.2,54,"1981","Liguilla","m80"],[X1,1985.6,54,"1985","Toluca","to85"],[X1,1977.6,64,"1977","Tigres","t77"],[X1,1983.4,64,"1983","Semifinal","ch83"],[X1,1978.6,74,"1978","Campeón","c78"],
 [X2,1989.2,51,"1989","Columna","c89"],[X2,2007.2,51,"2007","Televisa","tl07"],[X2,1991.5,61,"1991","Radio y TV","r91"],[X2,2012.9,61,"2012","ESPN","e12"],[X2,1994.3,71,"1994","DeporTV","tv94"],[X2,2019.3,71,"2019","YouTube","yt19"],[X2,2026.5,51,"","Hoy","hoy","lft"]];
const wcs=[[1994,"Estados Unidos","Dallas"],[1998,"Francia","París"],[2002,"Corea y Japón","Seúl"],[2006,"Alemania","Múnich"],[2010,"Sudáfrica","Johannesburgo"],[2014,"Brasil","Río de Janeiro"],[2018,"Rusia","Moscú"],[2022,"Catar","Doha"]];
let h="";
clubs.forEach(c=>h+=`<button type="button" class="bar${c[5]?" lo":""}" data-ref="${c[4]}" aria-label="${c[3]}" style="left:${pct(X1(c[0]))};width:${pct(X1(c[1])-X1(c[0]))};top:28%;background:${c[2]}"><em>${c[3]}</em></button>`);
media.forEach(m=>h+=`<button type="button" class="bar${m[6]?" lo":""}" data-ref="${m[5]}" aria-label="${m[4]}" style="left:${pct(X2(m[1]))};width:${pct(X2(m[2])-X2(m[1]))};top:${m[0]}%;background:${m[3]}"><em>${m[4]}</em></button>`);
marks.forEach(m=>h+=`<button type="button" class="mk${m[6]?" "+m[6]:""}" data-ref="${m[5]}" style="left:${pct(m[0](m[1]))};top:${m[2]}%"><i></i><span>${m[3]?`<b>${m[3]}</b>`:""}${m[4]}</span></button>`);
h+=`<button type="button" class="mk ctr" data-ref="ht88" style="left:50%;top:50%"><i></i><span><b>1988</b>Medio tiempo</span></button>`;
h+=`<span class="lnl" style="left:60%;top:76.5%">Mundiales</span>`;
wcs.forEach(w=>h+=`<button type="button" class="ball" data-ref="wc" data-head="Mundial de ${w[1]} ${w[0]} · ${w[2]}" aria-label="Mundial ${w[0]}" style="left:${pct(X2(w[0]+.5))};top:81%"></button>`);
h+=`<span class="lnl" style="left:60%;top:89.5%">Libros</span>`;
books.forEach((b,i)=>h+=`<button type="button" class="bk" data-book="${i}" aria-label="${b[0]}, ${b[3]}" style="left:${pct(X2(b[3]+.5))};top:89.5%;background-image:url(img/libros/${b[1]}.webp)"></button>`);
[[X1,1975],[X1,1980],[X1,1985],[X2,1990],[X2,2000],[X2,2010],[X2,2020]].forEach(t=>h+=`<span class="tick" style="left:${pct(t[0](t[1]))}">${t[1]}</span>`);
h+=`<span class="tick" style="left:${pct(X2(2026.5))}">Hoy</span>`;
document.getElementById("pdata").innerHTML=h;
let cur=null,pin=false;
const sheet=()=>matchMedia("(hover:none),(max-width:760px)").matches;
const fill=b=>{let img="",cls="",body="";TIP.dataset.pos="";
 if(b.dataset.book!==undefined){const k=books[+b.dataset.book];img=`img/libros/${k[1]}.webp`;cls="cover";body=`<span class="y">${k[3]}</span><b>${k[0]}</b><a class="amz" href="${k[2]}">Ver en Amazon</a>`;}
 else{const li=document.getElementById(b.dataset.ref);img=li.dataset.img||"";cls=(li.dataset.tall?"tall":"");TIP.dataset.pos=li.dataset.pos||"";body=`<span class="y">${b.dataset.head||li.querySelector(".y").textContent}</span>`+[...li.children].filter(c=>!c.classList.contains("y")).map(c=>c.outerHTML).join("");}
 TIP.innerHTML=`<button type="button" class="x" aria-label="Cerrar">×</button>${img?`<img class="${cls}" src="${img}" alt=""${TIP.dataset.pos?` style="object-position:${TIP.dataset.pos}"`:""}>`:""}<div class="tb">${body}</div>`;};
const hide=()=>{TIP.hidden=true;if(cur)cur.classList.remove("on");cur=null;pin=false;};
const show=(b,p)=>{if(cur)cur.classList.remove("on");cur=b;pin=!!p;b.classList.add("on");fill(b);TIP.hidden=false;
 if(sheet()){TIP.className="tip sheet";TIP.style.left=TIP.style.top="";return;}
 TIP.className="tip";const pr=PT.getBoundingClientRect(),br=b.getBoundingClientRect();
 const cx=br.left+Math.min(br.width,18)/2-pr.left+(br.width>18?Math.min(br.width/2,140)-9:0),cy=br.top+br.height/2-pr.top,tw=TIP.offsetWidth,th=TIP.offsetHeight;
 let x=cx<pr.width*.55?cx+26:cx-26-tw;x=Math.max(8,Math.min(pr.width-tw-8,x));
 const y=Math.max(8,Math.min(pr.height-th-8,cy-60));TIP.style.left=x+"px";TIP.style.top=y+"px";};
const tgt=e=>e.target.closest&&e.target.closest("#pdata [data-ref],#pdata [data-book]");
PT.addEventListener("mouseover",e=>{const b=tgt(e);if(b&&!pin&&!sheet()&&b!==cur)show(b);});
PT.addEventListener("mouseleave",()=>{if(!pin&&!sheet())hide();});
PT.addEventListener("click",e=>{if(e.target.closest(".x")){hide();return;}const b=tgt(e);if(b){if(cur===b&&pin)hide();else show(b,true);}});
PT.addEventListener("focusin",e=>{const b=tgt(e);if(b&&!sheet())show(b);});
document.addEventListener("click",e=>{if(cur&&!PT.contains(e.target)&&!TIP.contains(e.target))hide();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&cur){const b=cur;hide();b.focus();}});
const car=document.querySelector(".car");let pause=false,seen=false;
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
["mouseenter","focusin","touchstart"].forEach(ev=>car.addEventListener(ev,()=>pause=true,{passive:true}));
["mouseleave","focusout"].forEach(ev=>car.addEventListener(ev,()=>pause=false));
new IntersectionObserver(es=>{seen=es[0].isIntersecting;}).observe(car);
if(!rm)setInterval(()=>{if(!pause&&seen&&!document.hidden)go(1);},5000);
const pl=document.getElementById("player");
pl.addEventListener("click",e=>{if(!/(^|\.)robertogomezjunco\.com$/.test(location.hostname))return;e.preventDefault();pl.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/3rpzIMKzwww?autoplay=1&rel=0" title="¿Qué es el futbol?" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';});
}
