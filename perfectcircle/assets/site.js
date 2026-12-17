const selector=document.getElementById('language');
const query=new URLSearchParams(location.search).get('lang');
selector.value=Object.hasOwn(content,query)?query:'auto';
function render(){
 const candidate=selector.value==='auto'?(navigator.languages||[navigator.language]).find(x=>/^(ko|en|ja|zh)/i.test(x))||'en':selector.value;
 const lang=candidate.startsWith('zh')?'zh-Hans':candidate.slice(0,2);
 const c=content[lang]||content.en, privacy=document.body.dataset.page==='privacy';
 document.documentElement.lang=lang;
 document.title='PerfectCircle — '+c[privacy?1:0];
 const set=(id,value)=>document.getElementById(id).textContent=value;
 set('title',privacy?c[1]:c[2]);set('intro',privacy?c[8]:c[3]);set('contact-title',c[4]);set('contact-text',c[5]);set('support-link',c[0]);set('privacy-link',c[1]);
 for(const [id,path] of [['support-link','index.html'],['privacy-link','privacy.html']])document.getElementById(id).href=path+'?lang='+lang;
 const body=document.getElementById('body');body.replaceChildren();
 if(!privacy){const h=document.createElement('h2');h.textContent=c[6];body.append(h);}
 for(const [title,text] of c[privacy?9:7]){const article=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p');h.textContent=title;p.textContent=text;article.append(h,p);body.append(article);}
 if(privacy){const p=document.createElement('p');for(const [label,url] of [['Apple Privacy','https://www.apple.com/legal/privacy/'],['Game Center & Privacy','https://www.apple.com/legal/privacy/data/en/game-center/'],['GitHub Privacy','https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement']]){const a=document.createElement('a');a.href=url;a.textContent=label;p.append(a,document.createTextNode(' · '));}body.append(p);}
}
selector.addEventListener('change',render);render();
