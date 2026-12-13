function renderSchedule(data, area, single=false){
 const info=data.Y5KZ61_orarend;area.replaceChildren();const title=document.createElement('h2');title.textContent='Y5KZ61 Órarend 2026';area.append(title);
 const lessons=single?info.ora.slice(0,1):info.ora;
 if(!lessons.length){const p=document.createElement('p');p.textContent='A saját órarend adatai még hiányoznak.';area.append(p);}
 for(const o of lessons){const box=document.createElement('section');for(const [label,value] of Object.entries({'Tárgy':o.targy,'Időpont':o.idopont.nap+' '+o.idopont.tol+'–'+o.idopont.ig,'Helyszín':o.helyszin,'Oktató':o.oktato,'Szak':o.szak,'Típus':o.tipus})){const p=document.createElement('p');p.textContent=label+': '+value;box.append(p);}area.append(box);}
 if(!single && info.cim){const p=document.createElement('p');p.textContent='Cím: '+info.cim.iranyitoszam+' '+info.cim.varos+', '+info.cim.utca;area.append(p);}
 if(!single && info.telefonszam){for(const phone of info.telefonszam){const p=document.createElement('p');p.textContent=phone.tipus+' (minta): '+phone.szam;area.append(p);}}
}
document.getElementById('load_data').addEventListener('click',()=>fetch('orarendY5KZ61.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(data=>renderSchedule(data,document.getElementById('area'))).catch(()=>document.getElementById('area').textContent='Hiba: indíts helyi webszervert.'));
