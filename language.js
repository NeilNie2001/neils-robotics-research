/* Translate in place so switching language keeps the reading position and open dialogs. */
'use strict';
{
  const choices=document.querySelectorAll('.language-controls');
  document.querySelector('.author-version small').textContent='v'+document.querySelector('meta[name=version]').content;
  const preference='robot-atlas-language';
  const get=(kind)=>{try{return window[kind].getItem(preference)}catch{return null}};
  const set=(kind,value)=>{try{window[kind].setItem(preference,value)}catch{}};
  const initial=new URL(location.href).searchParams.get('lang');
  const nav=performance.getEntriesByType('navigation')[0]?.type;
  let language=(nav==='back_forward'&&get('sessionStorage'))||(nav==='reload'&&history.state?.atlasLanguage)||
    (['zh','en'].includes(initial)&&initial)||get('localStorage')||'zh';
    const dictionary = window.ATLAS_EN;
    const start = new Map();
    for (const key of Object.keys(dictionary).sort((a,b) => b.length-a.length)) {
      if (!start.has(key[0])) start.set(key[0], []);
      start.get(key[0]).push(key);
    }
    // A DOM text node sometimes combines a translated research entry with a UI label or part number.
    function translate(value) {
      if (!/[\u3400-\u9fff]/.test(value)) return value;
      if (Object.hasOwn(dictionary, value)) return dictionary[value];
      let result = '';
      for (let i=0; i<value.length;) {
        const key = start.get(value[i])?.find(k => value.startsWith(k,i));
        if (key) { result += dictionary[key]; i += key.length; }
        else { result += value[i]; i++; }
      }
      return result;
    }

  const attributes=['title','aria-label','alt'];
  const originals=new WeakMap();
  function localize(node,key,value,write){
    const saved=originals.get(node);
    const pair=saved?.get(key);
    const original=pair&&value===pair.en?pair.zh:value;
    if(language!=='en'&&!pair)return;
    const en=pair&&pair.zh===original?pair.en:translate(original);
    if(en!==original){
      const map=saved||new Map();
      map.set(key,{zh:original,en});originals.set(node,map);
    }else if(pair){saved.delete(key)}
    const next=language==='en'?en:original;
    if(next!==value)write(next);
  }
  function update(node){
    if(node.nodeType===Node.TEXT_NODE){
      if(!node.parentElement?.closest('script,style,noscript,[data-no-l10n]'))
        localize(node,'text',node.data,v=>node.data=v);
      return;
    }
    if(node.nodeType!==Node.ELEMENT_NODE||node.closest('script,style,noscript,[data-no-l10n]'))return;
    for(const key of attributes)if(node.hasAttribute(key))
      localize(node,key,node.getAttribute(key),v=>node.setAttribute(key,v));
    for(const child of node.childNodes)update(child);
  }
  function mark(){
    document.documentElement.lang=language==='en'?'en':'zh-CN';
    for(const b of document.querySelectorAll('.language-controls button'))b.setAttribute('aria-pressed',String(b.dataset.lang===language));
  }
  function alignAddress(){
    const u=new URL(location.href);u.searchParams.set('lang',language);
    const state={...history.state,atlasLanguage:language};
    // Some browsers restrict changing query parameters for a local file.
    try{history.replaceState(state,'',u.href)}catch{history.replaceState(state,'')}
  }
  function display(next){
    language=next;mark();update(document.documentElement);EvidenceReading.refreshShare();
  }
  for(const choice of choices)choice.addEventListener('click',e=>{
    const next=e.target.closest('[data-lang]')?.dataset.lang;
    if(!next||next===language)return;
    set('localStorage',next);set('sessionStorage',next);
    display(next);alignAddress();
  });
  function resume(){
    const chosen=get('sessionStorage')||language;
    if(language!==chosen)display(chosen);
    if(history.state?.atlasLanguage!==chosen||new URL(location.href).searchParams.get('lang')!==chosen)alignAddress();
  }
  window.addEventListener('popstate',resume);
  window.addEventListener('pageshow',e=>{if(e.persisted)resume()});
  set('sessionStorage',language);
  mark();update(document.documentElement);
  if(nav==='back_forward')alignAddress();
  const observer=new MutationObserver(changes=>{
    for(const change of changes){
      if(change.type==='childList')change.addedNodes.forEach(update);
      else update(change.target);
    }
  });
  observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
}
