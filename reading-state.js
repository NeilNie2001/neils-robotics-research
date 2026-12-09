/* Reading state belongs to one browser-history entry, including its open evidence rows. */
const EvidenceReading = (() => {
  let view = '', lastId = '', focusKind = '', scrollTimer;
  const rows = () => [...document.querySelectorAll('#detail details[data-evidence]')];
  const identity = () => current.m + '/' + (el('detail').dataset.object || 'overview');
  const capabilityToggles = () => [...document.querySelectorAll('details[data-cap-open]')];
  function save(){
    if(!view || view !== identity() || location.hash !== renderedHash) return;
    const open = rows().filter(row => row.open).map(row => row.dataset.evidence);
    const specifications = capabilityToggles().filter(row=>row.open).map(row=>row.dataset.capOpen);
    if(!specifications.length && !open.length && !lastId && !history.state?.reading) return;
    const reading = {view, open, specifications, focus:lastId, kind:focusKind, y:scrollY, x:scrollX};
    history.replaceState({...history.state, reading}, '');
  }
  let renderedHash = '';
  function restore(){
    clearTimeout(scrollTimer);
    view = identity();
    renderedHash = location.hash;
    lastId = ''; focusKind = '';
    const state = history.state?.reading;
    if(state?.view !== view) return;
    for(const section of capabilityToggles()) section.open=(state.specifications||[]).includes(section.dataset.capOpen);
    const items = rows();
    for(const row of items) row.open = state.open.includes(row.dataset.evidence);
    const row = items.find(r => r.dataset.evidence === state.focus);
    if(row){
      lastId = state.focus;
      focusKind = state.kind;
      const target = row.querySelector(row.open && focusKind === 'copy' ? '[data-copy-evidence]' : 'summary');
      target?.focus({preventScroll:true});
    }
    if(items.length || state.specifications?.length) scrollTo({left:state.x,top:state.y,behavior:'instant'});
  }
  document.addEventListener('focusin', e => {
    const row = e.target.closest('#detail [data-evidence]');
    if(row){
      lastId = row.dataset.evidence;
      focusKind = e.target.hasAttribute('data-copy-evidence') ? 'copy' : 'summary';
      save();
    }
  });
  document.addEventListener('toggle', e => {if(e.target.matches?.('#detail [data-evidence], details[data-cap-open]'))save()}, true);
  document.addEventListener('click',save,true);
  window.addEventListener('pagehide',save);
  window.addEventListener('scroll',()=>{clearTimeout(scrollTimer);scrollTimer=setTimeout(save,160)},{passive:true});
  function shareValue(evidenceHash){
    const url=new URL(location.href);
    if(evidenceHash)url.hash=evidenceHash;
    url.searchParams.set('lang',document.documentElement.lang==='en'?'en':'zh');
    const [path,query]=url.hash.split('?');
    const params=new URLSearchParams(query);
    const map=el('bom-tools').querySelector('[data-map-mode][aria-pressed="true"]');
    if(current.m==='g1' && map)params.set('map',map.dataset.mapMode);
    url.hash=hashFor(path,params);
    return url.protocol==='file:' ? url.search+url.hash : url.href;
  }
  function refreshShare(){
    const input=el('dialog-body').querySelector('input[data-share-hash]');
    if(input)input.value=shareValue(input.dataset.shareHash);
  }
  async function share(button){
    const evidenceHash=button?.dataset.copyEvidence || '';
    const local=location.protocol==='file:';
    const value=shareValue(evidenceHash);
    const title=button?'本条证据链接':'当前视图链接';
    if(!local && navigator.clipboard){
      try{
        await navigator.clipboard.writeText(value);
        (button?.parentElement.querySelector('[role=status]')||el('feedback')).textContent=button?'证据链接已复制':'链接已复制';return;
      }catch{}
    }
    const hint=local?'复制以下内容，接在同版本 HTML 文件名之后打开。':'复制下方链接';
    modal(title,'<p>'+esc(hint)+'</p><input data-share-hash="'+esc(evidenceHash)+'" readonly style="width:100%" aria-label="'+esc(title)+'" value="'+esc(value)+'">');
    const input=el('dialog-body').querySelector('input');input.focus();input.select();
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('[data-copy-evidence]');
    if(button)share(button);
  });
  function syncAddress(){if(view===identity())renderedHash=location.hash}
  return {restore,syncAddress,share,refreshShare};
})();
