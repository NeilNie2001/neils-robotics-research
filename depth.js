/* Linked research views. Canonical part numbers and supplier-card links stay independent. */
const DepthAtlas = (() => {
  const trees = new Map();
  let previous = null;
  const frame = () => document.getElementById('board-frame');
  const host = () => document.getElementById('depth-view');
  const enabled = m => Object.hasOwn(model,m);
  const aliases = new Map([
    ['x2|RGBD 深度相机 · Gemini 335','gemini335'], ['x2|相机内的深度计算芯片 · MX6800','mx6800'],
    ['g1|MID-360 · 基础版样机','mid360'], ['go2|L2 · 机头激光雷达','l2'], ['g1|Dex3-1 三指手','dex3'], ['g1|D435i 深度相机','d435i'], ['g1|相机内的视觉芯片 D4','d4'],
    ['go2|4G 通信模组 EC20CEFILG-MINIPCIE-C','ec20'],
    ['go2|Wi-Fi／蓝牙模组 BL-M8552BU1','wifi'],
    ['go2|基带 MDM9607／收发器 WTR2965','baseband'],
    ['go2|射频前端 VC7643-16、VC7916-62','rf'],
    ['go2|通信模组内存 NM1181KSLAXAJ-3B','ram']
  ]);
  function cardId(m,p,title) {
    if (aliases.has(m+'|'+title)) return aliases.get(m+'|'+title);
    let hash=2166136261;
    for(const c of title) hash=Math.imul(hash^c.codePointAt(0),16777619);
    return 'c'+p+'-'+(hash>>>0).toString(36);
  }
  function tree(m) {
    if(trees.has(m))return trees.get(m);
    const nodes=new Map();
    const add=n=>{if(nodes.has(n.id))throw Error('Duplicate component '+n.id);nodes.set(n.id,n);};
    const gs=groups.map(g=>({title:g[0],ids:g[3],key:g[4]}));
    if(model[m].family==='quad')gs.push({title:'足端',ids:['Q01','Q02'],key:'foot'});
    for(const g of gs){
      add({id:g.key,title:m==='g1'&&g.key==='joint'?'膝与小腿关节':g.title,p:g.ids[0],system:g.key});
      for(const p of g.ids){
        const r=db.records[m][p],id='p'+p;
        add({id,parent:g.key,title:partName(m,p),p,system:g.key,detail:r.summary,refs:r.refs});
        r.items.forEach((item,entry)=>{
          const repeated = r.items.some(other=>other!==item&&other.name===item.name);
          const title = repeated ? item.name+' · '+item.company : item.name;
          const key=cardId(m,p,title);
          const parent=key==='mx6800'?'gemini335':key==='d4'?'d435i':['baseband','rf','ram'].includes(key)?'ec20':id;
          add({id:key,entry,parent,p,system:g.key,title,detail:item.detail,company:item.company,ticker:item.ticker,scope:item.scope,refs:item.refs});
        });
      }
    }
    for(const n of depthAdditions.filter(x=>x.model===m)){
      const parent=nodes.get(n.parent);
      add({...n,p:parent.p,system:parent.system,refs:n.refs.length?n.refs:db.records[m][parent.p].refs,scope:n.scope||(n.parent==='d435i'?'型号资料':n.id==='charger'&&m==='go2'?'配置与工序':'原厂配置')});
    }
    const unitree=m==='g1'||m==='go2';
    if(unitree)PartLayout.arrange(m,nodes);
    // These records document a function, maintenance requirement or an API reading.
    // They do not identify a physical component to illustrate.
    const functionalRecords=new Set(['机载数据记录 · 开发配置','当前位置回读','电池维护规格 · EDU','电芯状态监测 · 开发接口']);
    for(const n of nodes.values()){
      if(functionalRecords.has(n.title))n.display='evidence';
      else if(/公司采购|公司级|研报线索|合作框架|公司合作|公司披露工序/.test(n.scope||''))n.display='procurement';
      else if(/口径差异|资料缺口|尚待确认|待核|不适用|其他机型/.test(n.scope||''))n.display='evidence';
    }
    trees.set(m,nodes);return nodes;
  }
  const href=(m,p,id)=>'#/'+m+'/'+p+(id?'?node='+encodeURIComponent(id):'');
  function anchor(m,n,label,cls='',context=''){
    const address=context?href(m,n.p)+'?'+context+'&node='+encodeURIComponent(n.id):href(m,n.p,n.id);
    return '<a class="'+cls+'" href="'+address+'">'+esc(label||n.title)+'</a>';
  }
  function groupLink(m,key,title){
    if(!enabled(m))return esc(title);
    const n=tree(m).get(key||'hand');
    const unitree=m==='g1'||m==='go2';
    const hint=unitree?PartLayout.hint(m,key):'';
    const label=unitree&&key==='sensor'?(m==='g1'?'感知与交互':'机头感知'):title;
    const inGroup=!current.directory&&key!=='accessories'&&tree(m).get('p'+current.p)?.parent===n.id;
    const context=inGroup&&n.p!==current.p?'origin='+current.p+'&trigger=system':'';
    return anchor(m,n,label+' ›','depth-group',context)+(hint?'<small class="group-hint">'+esc(hint)+'</small>':'');
  }
  function crop(m,system){
    const isHuman=m==='g1';
    const [w,h]=isHuman?[400,620]:[520,430];
    const [cx,cy]=(window.ART_POS?.[m]?.[system]||coordinates[m][system]||[w/2,h/2]);
    const size=system==='sensor'&&isHuman?125:system==='joint'?200:220;
    const x=Math.max(0,Math.min(w-size,cx-size/2)), y=Math.max(0,Math.min(h-size*.72,cy-size*.36));
    const src=window.ATLAS_ART?.[m]||'assets/'+m+'.svg';
    return '<svg role="img" aria-label="位置示意" viewBox="'+[x,y,size,size*.72].join(' ')+'"><image href="'+src+'" width="'+w+'" height="'+h+'"/></svg>';
  }
  // Original functional drawings; symbols represent roles rather than inferred PCB coordinates.
  function drawing(kind) {
    const line='fill="none" stroke="#345c60" stroke-width="3"';
    let body='';
    if(kind==='camera'){
      body='<rect x="38" y="52" width="284" height="75" rx="33" fill="#cbd8d7" stroke="#345c60" stroke-width="3"/><rect x="48" y="60" width="264" height="57" rx="25" fill="#284348"/>';
      for(const [x,r] of [[76,14],[123,9],[218,12],[284,14]])body+='<circle cx="'+x+'" cy="88" r="'+r+'" fill="#0e2429" stroke="#86aaa9" stroke-width="3"/><circle cx="'+(x-3)+'" cy="84" r="3" fill="#b9ddda"/>';
      body+='<path d="M79 135v10h203v-10" '+line+'/>';
    }else if(kind==='radio'){
      body='<rect x="66" y="25" width="230" height="132" rx="7" fill="#47776d" stroke="#375a51" stroke-width="3"/><rect x="85" y="42" width="125" height="88" rx="5" fill="#d5ded9" stroke="#75928c"/><path d="M93 113h110M93 119h72" stroke="#a3b5b0"/><g fill="#233c3c"><rect x="228" y="53" width="42" height="36" rx="3"/><rect x="229" y="104" width="24" height="17"/></g>';
      for(let i=0;i<24;i++)body+='<rect x="'+(92+i*7)+'" y="149" width="4" height="13" fill="#ceac62"/>';
    }else{
      body='<g transform="translate(180 92)"><circle r="74" fill="#cad6d4" stroke="#345c60" stroke-width="4"/><circle r="60" fill="#eef2ee" stroke="#65817c" stroke-dasharray="4 3" stroke-width="8"/>';
      for(const [x,y] of [[0,-36],[32,18],[-32,18]])body+='<g transform="translate('+x+' '+y+')"><circle r="18" fill="#91aba4" stroke="#375953" stroke-width="4" stroke-dasharray="4 2"/><circle r="5" fill="#eef2ee"/></g>';
      body+='<circle r="16" fill="#557a77" stroke="#375953" stroke-width="4" stroke-dasharray="3 2"/><circle r="6" fill="#eee"/></g>';
    }
    return '<svg viewBox="0 0 360 180" role="img" aria-label="结构示意">'+body+'</svg>';
  }
  function figure(m,n){
    if(n.display||['audio','accessories','following'].includes(n.id))return '';
    if(m==='go2'&&['hand','p13'].includes(n.id))return '';
    if(!n.parent)return '<figure class="depth-figure">'+crop(m,n.system)+'<figcaption>位置示意</figcaption></figure>';
    if(n.id==='d435i'||n.id==='c02-heolb5'){
      const cc='https://creativecommons.org/licenses/by/4.0/';
      const article='https://doi.org/10.3389/fbioe.2024.1401686';
      return '<figure class="depth-figure" data-object="'+esc(n.id)+'"><img class="depth-photo" src="'+(window.ATLAS_CAMERA_PHOTO||'assets/d435i-reference.webp')+'" alt="D435i 同型号实物照片"><figcaption>同型号实物 · 外部实验平台。 <a href="'+article+'" target="_blank" rel="noopener noreferrer">© Orban et al., 2024 · Fig. 13B</a> · <a href="'+cc+'" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · 局部裁切</figcaption></figure>';
    }
    return PartFigures.render(n,drawing);
  }
  function pathFor(nodes,n){
    const path=[];while(n){path.unshift(n);n=nodes.get(n.parent)}return path;
  }
  function selectedNode(m,p){
    const params=new URLSearchParams(location.hash.split('?')[1]);
    const nodes=tree(m);
    const node=nodes.get(params.get('node'));
    if(node?.p===p)return node;
    if(current.entry!==null){
      const card=[...nodes.values()].find(x=>x.p===p&&x.entry===current.entry);
      if(card)return card;
    }
    return current.directory?null:nodes.get('p'+p);
  }

  function mapLocation(m,n){
    const path=pathFor(tree(m),n);
    const via=n?.id===PartLayout.d1&&new URLSearchParams(location.hash.split('?')[1]).get('via')==='p13';
    return {part:via?'13':path.find(x=>x.id==='p'+x.p)?.p, system:via?'hand':path[0]?.id};
  }
  function paint(){
    const {m,p}=current, nodes=tree(m), n=selectedNode(m,p);
    const params=new URLSearchParams(location.hash.split('?')[1]);
    const detail=el('detail'), board=el('board');
    const numbered=n?.id==='p'+p;
    const system=n&&!n.parent;
    const folder=system||['audio','following'].includes(n?.id);
    const procurement=n?.display==='procurement';
    const hasFigure=n&&!folder&&!numbered&&!procurement&&!n.display;
    // Inline specifications and company evidence belong to their parent context.
    host().innerHTML=hasFigure?figure(m,n):'';
    const showFigure=!!host().querySelector('figure');
    host().hidden=!showFigure;
    board.hidden=showFigure;
    el('compact').hidden=showFigure;
    el('coverage').parentElement.hidden=showFigure;
    frame().classList.toggle('drilled',showFigure);
    if(showFigure)setZoom(false);
    const all=[...nodes.values()];
    const children=x=>all.filter(child=>child.parent===x.id);
    const accessories=nodes.get('accessories');
    const origin=params.get('origin');
    const originPart=idsFor(m).includes(origin)?origin:null;
    const supports=(x,cfg)=>!x.parent||db.records[m][x.p]?.variants?.some(v=>v.label===cfg);
    const cfg=params.get('viewcfg');
    function localLink(x){
      const q=new URLSearchParams({node:x.id});
      if(cfg&&supports(x,cfg))q.set('viewcfg',cfg);
      if(originPart){
        q.set('origin',originPart);
        for(const key of ['trigger','entryIndex'])if(params.has(key))q.set(key,params.get(key));
      }
      if(n?.id==='p13'&&x.id===PartLayout.d1)q.set('via','p13');
      return href(m,x.p)+'?'+q;
    }
    function link(x,shortcut=false){
      const isNumber=x.id==='p'+x.p;
      return '<a class="research-link'+(shortcut?' shortcut':'')+'" data-object-link="'+esc(x.id)+'" href="'+localLink(x)+'">'+
        '<span class="item-top">'+(isNumber?'<b class="num">'+x.p+'</b>':'')+'<strong>'+esc(x.title)+'</strong>'+
        (x.scope?'<small class="scope">'+esc(x.scope)+'</small>':'')+'</span>'+
        (x.company?'<span class="firm">'+esc(x.company)+' <b class="ticker">'+esc(x.ticker)+'</b></span>':'')+CapabilityAtlas.short(m,x,cfg)+'</a>';
    }
    function options(x){
      const kids=children(x);
      if(m==='go2'&&x.id==='p13')kids.push(nodes.get(PartLayout.d1));
      const objects=kids.filter(k=>k.display!=='procurement'&&!k.display?.startsWith('evidence'));
      const evidenceBlock=(kind,title)=>{
        const entries=kids.filter(k=>k.display===kind);
        if(!entries.length)return '';
        return '<section class="research-evidence"><h3>'+title+'</h3>'+entries.map(k=>
          '<details class="sup" data-entry="'+k.entry+'" data-evidence="'+esc(k.id)+'"><summary><strong>'+esc(k.title)+'</strong> <small class="scope">'+esc(k.scope)+'</small><span class="firm">'+esc(k.company)+' '+esc(k.ticker)+'</span></summary><p>'+esc(k.detail)+'</p><div class="refs">'+sourceLinks(k.refs)+'</div><button type="button" class="copy-evidence" data-copy-evidence="'+esc(localLink(k))+'">复制本条证据链接</button> <small role="status"></small></details>'
        ).join('')+'</section>';
      };
      const preview={d435i:'d4',gemini335:'mx6800',ec20:'baseband',mid360:'mid-imu'};
      return (objects.length?'<div class="research-list">'+objects.map(k=>{
        const child=numbered&&nodes.get(preview[k.id]);
        return link(k)+(child?.parent===k.id?link(child,true):'');
      }).join('')+'</div>':'')+evidenceBlock('procurement','公司采购线索')+evidenceBlock('evidence','证据到哪一步');
    }
    const notice=el('notice');
    if(params.has('unmatched')||params.get('match')==='function'||(params.has('node')&&nodes.get(params.get('node'))?.p!==p)){
      notice.hidden=false;
      notice.textContent=params.has('unmatched')?'已返回所选机型的整机目录，该深层部件尚无已核的同类对照。':params.has('match')?'同功能部件，具体型号与配置见本机资料。':'此局部链接已更新，已返回部件详情。';
    }
    delete detail.dataset.object;
    const peerbox=document.querySelector('.peerbox');
    peerbox.hidden=!n||folder;
    if(!n){
      detail.insertAdjacentHTML('beforeend','<div class="research-list">'+all.filter(x=>!x.parent).map(x=>link(x)).join('')+'</div>');
      previous=null;return;
    }
    const row=db.records[m][p], path=pathFor(nodes,n);
    const via=n.id===PartLayout.d1&&params.get('via')==='p13';
    const parent=via?nodes.get('p13'):nodes.get(n.parent);
    const position=mapLocation(m,n), homePart=position.part, systemHome=nodes.get(position.system);
    const homeNode=homePart?nodes.get('p'+homePart):systemHome&&systemHome!==n?systemHome:null;
    const homeParams=new URLSearchParams();
    if(homeNode){
      if(!homePart)homeParams.set('node',homeNode.id);
      if(cfg&&supports(homeNode,cfg))homeParams.set('viewcfg',cfg);
      if(homePart&&homePart===originPart&&params.get('trigger')==='entry'&&params.has('entryIndex'))
        homeParams.set('focusEntry',params.get('entryIndex'));
    }
    const home=hashFor(href(m,homeNode?.p||'overview'),homeParams);
    const crumbTitle=x=>x.id==='p'+x.p?x.p+' '+x.title:x.title;
    const crumbs='<nav class="depth-crumb"><a href="'+href(m,'overview')+'">'+esc(model[m].name)+'</a>'+path.filter(x=>x.parent||folder).map(x=>' › '+(x===n?'<strong>'+esc(crumbTitle(x))+'</strong>':'<a href="'+localLink(x)+'">'+esc(crumbTitle(x))+'</a>')).join('')+'</nav>';
    const back='<a class="depth-back" href="'+(parent?localLink(parent):href(m,'overview'))+'">'+(via?'返回 13 号':parent?'回到上一级':'返回整机图')+'</a>';
    let version='';
    if(numbered&&row.variants?.length){
      const v=row.variants.find(x=>x.label===cfg);
      version='<label class="depth-config">核对配置 <select id="depth-config"><option value="">全部证据</option>'+row.variants.map(o=>'<option value="'+esc(o.label)+'" '+(o===v?'selected':'')+'>'+esc(o.label)+'</option>').join('')+'</select></label>'+
        (v?'<p class="depth-filter-note">'+esc(v.boundary)+'</p><div class="refs">'+sourceLinks(v.refs)+'</div>':'');
    }else if(cfg)version='<p class="depth-filter-note">'+esc(cfg)+' · 跨版本资料，适用性见各项证据。</p>';
    const aux=accessories&&n!==accessories?'<a class="action" href="'+localLink(accessories)+'">附件与配置</a>':'';
    if(numbered){
      detail.querySelector('.summary').insertAdjacentHTML('afterend',CapabilityAtlas.overview(m,p,cfg)+options(n)+CapabilityAtlas.part(m,p,cfg)+version);
      detail.insertAdjacentHTML('afterbegin',crumbs);
      el('peers').innerHTML=CapabilityAtlas.comparison(m,p,cfg);
      detail.querySelector('.actionbar').insertAdjacentHTML('beforeend',aux);
    }else{
      detail.innerHTML=crumbs+'<div class="depth-top"><h2 tabindex="-1">'+esc(n.title)+'</h2>'+back+'</div>'+
        (n.scope?'<small class="scope">'+esc(n.scope)+'</small>':'')+
        (n.company?'<p class="firm">'+esc(n.company)+' <b class="ticker">'+esc(n.ticker)+'</b></p>':'')+
        (n.detail?'<p>'+esc(n.detail)+'</p>':'')+options(n)+CapabilityAtlas.detail(m,n,cfg)+version+PartLayout.comparison(m,n)+
        (!folder&&path.some(x=>x.id==='p'+p)?'<div class="work"><b>配置与工序</b><p>'+esc(row.boundary)+'</p></div>':'')+
        '<div class="refs">'+sourceLinks(n.refs||[])+'</div><div class="actionbar"><a class="action" href="'+home+'">返回整机图</a>'+aux+'</div>';
    }
    document.title=model[m].name+' · '+n.title+' | Neil的机器人研究仓库';
    detail.dataset.object=n.id;
    if(!numbered&&!folder){
      const targets=Object.keys(model).filter(k=>k!==m&&model[k].family===model[m].family);
      const comparable=targets.map(k=>{
        const url=compare(m,n.id,k);
        const [path,query]=url.slice(2).split('?');
        const [,num]=path.split('/');
        const equivalent=tree(k).get(new URLSearchParams(query).get('node'));
        const label=equivalent?.title||(num==='overview'?'同类硬件待核':partName(k,num));
        return '<a class="peer" href="'+esc(url)+'"><strong>'+esc(model[k].name)+'</strong><span>'+esc(label)+'</span>'+CapabilityAtlas.peerHint(k,equivalent)+'</a>';
      });
      const hasScopedMetrics = capabilityParts[n.p]?.models[m]?.some(row => row.node === n.id);
      if (hasScopedMetrics && !n.display) {
        el('peers').innerHTML='<p class="cap-gap">同位置对照，配置见各行。</p>'+CapabilityAtlas.comparison(m,p,cfg,n.id);
      } else {
        el('peers').innerHTML=comparable.join('');
        if (!n.display && !targets.some(k=>tree(k).has(n.id)) && path.some(x=>x.id==='p'+p)) {
          el('peers').insertAdjacentHTML('beforeend','<a class="action" href="'+href(m,p)+'">同位置的部件能力</a>');
        }
      }
      el('peerpart').textContent=n.title;
    }
    if(folder){
      setZoom(false);
      board.querySelectorAll('.group-row.hit,.pin-active').forEach(btn=>{btn.classList.remove('hit','pin-active');btn.setAttribute('aria-pressed','false')});
    }
    if(previous?.m===m&&previous.id!==n.id&&!el('dlg').open){
      const target=detail.querySelector('[data-object-link="'+previous.id+'"]')||detail.querySelector('h2');
      target.tabIndex=target.matches('a')?0:-1;target.focus({preventScroll:true});
      if(showFigure&&matchMedia('(max-width:780px)').matches)host().scrollIntoView({block:'start'});
      else if(matchMedia('(max-width:780px)').matches){
        if(target.matches('a'))target.scrollIntoView({block:'nearest'});
        else detail.scrollIntoView({block:'start'});
      }
      // Photo entry motion is handled by CSS and respects reduced motion.
    }
    if(numbered&&params.has('focusEntry')){
      const i=params.get('focusEntry');
      const target=all.find(x=>x.p===p&&String(x.entry)===i);
      if(target){
        const item=detail.querySelector('[data-object-link="'+target.id+'"]')||detail.querySelector('[data-entry="'+target.entry+'"] summary');
        item?.focus({preventScroll:true});
      }
    }
    previous={m,id:n.id};
  }
  document.addEventListener('error',event=>{
    const photo=event.target;
    if(!photo.matches?.('.depth-photo'))return;
    const fig=photo.closest('figure'),n=tree(current.m).get(fig.dataset.object);
    if(n)fig.outerHTML=PartFigures.render(n,drawing);
  },true);
  document.addEventListener('change',event=>{
    if(event.target.id!=='depth-config')return;
    const value=event.target.value;
    const [path,qs]=location.hash.split('?');const params=new URLSearchParams(qs);
    if(value)params.set('viewcfg',value);else params.delete('viewcfg');
    const targetHash=hashFor(path,params);
    if(targetHash===location.hash)return;
    const wasFocused=document.activeElement===event.target;
    location.hash=targetHash;
    if(wasFocused)restoreControlFocus(targetHash,'#depth-config');
  });
  function selectionTitle(m,p){
    const id=new URLSearchParams(location.hash.split('?')[1]).get('node');
    const node=enabled(m)&&tree(m).get(id);
    if(node&&node.p===p)return node.title;
    if(current.directory)return '整机目录';
    return db.records[m][p].items[current.entry??-1]?.name||partName(m,p);
  }
  function compare(from,id,to){
    const nodes=tree(from), part=nodes.get(id);
    if(enabled(to)){
      const pairs=[{g1:'d435i',go2:'c02-heolb5'},{g1:'mid360',go2:'c01-1dsof9w'}];
      const match=pairs.find(pair=>pair[from]===id);
      if(match&&match[to]){const other=tree(to).get(match[to]);return href(to,other.p,other.id);}
      if(['go2','g1'].includes(to)&&from!==to&&['speaker','camera-audio','audio','voice'].includes(id)){
        const other=tree(to).get(to==='g1'?'audio':'voice');
        return href(to,other.p,other.id)+'&match=function';
      }
    }
    const category=pathFor(nodes,part).find(x=>x.id==='p'+x.p);
    if(category&&idsFor(to).includes(category.p))return href(to,category.p)+'?match=function';
    return href(to,'overview')+'?unmatched=1';
  }
  return {enabled,tree,mapLocation,groupLink,paint,selectedNode,selectionTitle,compare};
})();
