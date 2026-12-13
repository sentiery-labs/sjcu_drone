import {readFileSync, writeFileSync} from 'node:fs';
for(const path of ['index.html','simulator/index.html']){
 const file=new URL(path,import.meta.url);
 const html=readFileSync(file,'utf8');
 const nav=html.match(/<nav class="nav"[^>]*>.*?<\/nav>/s)?.[0];
 if(!nav)throw Error('Check navigation in '+path);
 if(nav.includes('href="https://sj-arc.org/"'))continue;
 const template=nav.match(/<a .*?<\/a>/s)?.[0];
 if(!template || !template.includes('도구'))throw Error('Check tool link in '+path);
 const club=template.replace(/href="[^"]+"/,'href="https://sj-arc.org/"').replace(/>도구( 모음)?</,'>SJ-ARC ↗<');
 writeFileSync(file,html.replace(nav,()=>nav.replace(template,()=>template+club)));
}
