/* Linked research views. Canonical part numbers and supplier-card links stay independent. */
const DepthAtlas = (() => {
  const trees = new Map();
  let previous = null;
  const frame = () => document.getElementById('board-frame');
  const host = () => document.getElementById('depth-view');
  const enabled = m => Object.hasOwn(model,m);
  const aliases = new Map([
    ["go2|电机后轴磁环与位置反馈", "c16-7gti77"],
    ["x2|胸胯 IMU · 六针对接连接器", "c20-foewva"],
    ["x2|外设接口组 · 三个 USB-C、两个 RJ45", "c04-1nvy1mg"],
    ['g1|小腿小关节电机驱动板','c17-15hmyob'],
    ['g1|RK3588S · 主处理器','c03-rxo8sg'],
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
      add({id:g.key,title:g.title,p:g.ids[0],system:g.key});
      for(const p of g.ids){
        const r=db.records[m][p],id='p'+p;
        add({id,parent:g.key,title:partName(m,p),p,system:g.key,detail:r.summary,refs:r.refs});
        r.items.forEach((item,entry)=>{
          if(item.redirect)return;
          const repeated = r.items.some(other=>other!==item&&other.name===item.name);
          const title = repeated ? item.name+' · '+item.company : item.name;
          const key=cardId(m,p,title);
          const parent=m==='s2'&&key==='c02-sq68s1'?'c02-12o8agw':key==='mx6800'?'gemini335':key==='d4'?'d435i':['baseband','rf','ram'].includes(key)?'ec20':id;
          add({id:key,entry,parent,p,system:g.key,title,detail:item.detail,editionEvidence:item.editionEvidence,contextRefs:item.contextRefs,company:item.company,ticker:item.ticker,scope:item.scope,refs:item.refs});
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
    if(m==='x2'){
      const touch=nodes.get('c02-1sim8nm');
      Object.assign(touch,{parent:'sensor',noPeers:true,
        work:'智元列明机头触摸控制器的型号，艾为手册说明其功能。该机的模组装配方与直接供货渠道待核。'});
      const motor=nodes.get('c14-o6do5');
      Object.assign(motor,{recordPart:motor.p,p:'15',parent:'c15-ntgnb8',
        title:'PowerFlow · 膝关节输出与编码反馈',display:'evidence',openEvidence:true,
        work:'智元披露自研 PowerFlow 电机。120 N·m 对应焕新版膝关节输出峰值，裸电机的额定扭矩及指定轴位的代工厂待核。'});
    }
    if(m==='s2')nodes.get('c15-1pq5m6q').work='步科披露的是电机在优必选人形机器人产品线的应用。S2 的轴位、减速器供方及减速器性能须分别核实。';
    if(m==='g1'){
      for(const id of ['finger-drive','finger-link']){
        Object.assign(nodes.get(id),{openEvidence:true,noPeers:true,work:'采购披露覆盖宇树公司层面。将电机或传动件落实到某款手，需要对应的料号或订单。'});
      }
    }
    if(m==='x30'){
      for(const node of nodes.values()){
        if(db.records[m][node.p]?.items[node.entry]?.recordType==='supplierEvidence'){
          Object.assign(node,{display:'evidence-scope',noPeers:true,openEvidence:true});
        }
      }
    }
    trees.set(m,nodes);return nodes;
  }
  const href=(m,p,id)=>'#/'+m+'/'+p+(id?'?node='+encodeURIComponent(id):'');
  function anchor(m,n,label,cls='',context=''){
    const query=sameRobotParams(m,new URLSearchParams(context));
    query.set('node',n.id);
    const address=hashFor(href(m,n.p),query);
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
  // Each link here is an explicit, scoped visual reference, not a supplier relationship.
  const visualReferences = {
  "g1": {
    "mid-emitter": {
      "owner": "mid360",
      "caption": "图为 MID-360 雷达外观。905 nm 是该型号的发射波长，内部发射器在图中不可见。"
    },
    "finger-drive": {
      "owner": "dex3",
      "caption": "图为 Dex3-1 手部外观，供定位。采购披露到公司层面，样机内部件及供方待核。"
    },
    "finger-link": {
      "owner": "dex3",
      "caption": "图为 Dex3-1 手部外观，供定位。采购披露到公司层面，样机内部件及供方待核。"
    },
    "control-ic": {
      "owner": "c17-15hmyob",
      "caption": "图为拆解样机的小关节驱动板。照片仅定位板件，板上控制和功率器件的料号待核。"
    },
    "gate": {
      "owner": "c17-15hmyob",
      "caption": "图为拆解样机的小关节驱动板。照片仅定位板件，板上控制和功率器件的料号待核。"
    },
    "angle": {
      "owner": "c16-zrvavb",
      "caption": "图为 G1 小关节拆解中的编码器磁环。读角芯片的具体型号待核。"
    },
    "monitor": {
      "owner": "c10-129g9kk",
      "caption": "图为 G1 拆解样机的快拆电池包，内部监控芯片在图中不可辨。"
    }
  },
  "go2": {
    "l2-scan": {
      "owner": "l2",
      "caption": "图为 L2 雷达外观。扫描机构位于内部；接口协议见右侧资料。"
    },
    "control-ic": {
      "owner": "c17-51i44c",
      "caption": "图为 Go2 样机关节板两面。照片显示板件，控制、功率和测角芯片的具体料号待核。"
    },
    "gate": {
      "owner": "c17-51i44c",
      "caption": "图为 Go2 样机关节板两面。照片显示板件，控制、功率和测角芯片的具体料号待核。"
    },
    "angle": {
      "owner": "c17-51i44c",
      "caption": "图为 Go2 样机关节板两面。照片显示板件，控制、功率和测角芯片的具体料号待核。"
    },
    "monitor": {
      "owner": "c10-4qssgs",
      "caption": "图为 Go2 拆解样机的标准电池包。其他容量另核，包内监控芯片在图中不可辨。"
    }
  }
};
  function photo(m,n,owner,caption,failed){
    if(!owner || failed.has(owner.id))return '';
    const product=ComponentMedia.figure(m,n,owner,caption);
    if(product)return product;
    if(owner.id==='d435i'||owner.id==='c02-heolb5'){
      const cc='https://creativecommons.org/licenses/by/4.0/';
      const article=ComponentMedia.d435iArticle;
      return '<figure class="depth-figure" data-image-owner="'+esc(owner.id)+'" data-asset="d435i-reference" data-object="'+esc(n.id)+'"><button type="button" class="product-zoom" data-enlarge-product aria-label="放大图片"><img class="depth-photo" src="'+(window.ATLAS_CAMERA_PHOTO||'assets/d435i-reference.webp')+'" alt="D435i 同型号实物照片"></button><figcaption>'+(caption?'<span class="image-context">'+esc(caption)+'</span>':'')+'同型号实物 · 外部实验平台。 <a href="'+article+'" target="_blank" rel="noopener noreferrer">© Orban et al., 2024 · Fig. 13B</a> · <a href="'+cc+'" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · 局部裁切</figcaption></figure>';
    }
    return '';
  }
  function figure(m,n,failed=new Set()){
    const nodes=tree(m);
    const own=photo(m,n,n,null,failed);
    if(own)return own;
    const reference=visualReferences[m]?.[n.id];
    if(reference){
      const owner=nodes.get(reference.owner);
      // Related sample boards and packs are illustrative only in the unfiltered view.
      const filtered=new URLSearchParams(location.hash.split('?')[1]).has('viewcfg');
      if(owner && (owner.id===n.parent || n.openEvidence || !filtered)){
        const related=photo(m,n,owner,reference.caption,failed);
        if(related)return related;
      }
    }
    if(n.display && n.display!=='row' && !reference)return '';
    if(m==='go2' && n.id==='p13')return '';
    if(failed.has(n.id)){
      const parent=nodes.get(n.parent);
      if(parent && parent.parent && parent.id!=='p'+parent.p){
        const caption='图为所属组件外观。当前子件的照片暂不可用。';
        const inherited=photo(m,n,parent,caption,failed);
        if(inherited)return inherited;
      }
    }
    return PartFigures.render(n,drawing,m);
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
      const card=[...nodes.values()].find(x=>(x.recordPart||x.p)===p&&x.entry===current.entry);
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
    const requestedCfg=params.get('viewcfg');
    const titleFor=x=>ModelProfiles.title(m,x,requestedCfg);
    const scope=PartLayout.evidenceScope(m,n,nodes);
    const outside=x=>{
      const evidence=PartLayout.evidenceScope(m,x,nodes);
      return !!(requestedCfg && evidence && !evidence.editions.includes(requestedCfg));
    };
    const cfg=outside(n)?'':requestedCfg;
    const plates=ReportGallery.platesFor(m,n,cfg);
    const numbered=n?.id==='p'+p;
    const system=n&&!n.parent;
    const folder=system||['audio','following'].includes(n?.id);
    const hasFigure=n&&!folder&&!numbered;
    const studyFigures=hasFigure?plates.map(plate=>ReportGallery.studyFigure(plate,n)).join(''):'';
    const primary=hasFigure && (!studyFigures || ReportGallery.keepsPhoto(n.id))?figure(m,n):'';
    host().innerHTML=primary+studyFigures;
    host().classList.toggle('study-grid',!!studyFigures);
    ReportGallery.mountContext(hasFigure?[]:plates,n);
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
    function localLink(x){
      const q=new URLSearchParams({node:x.id});
      sameRobotParams(m,q);
      if(originPart){
        q.set('origin',originPart);
        for(const key of ['trigger','entryIndex'])if(params.has(key))q.set(key,params.get(key));
      }
      if(n&&PartLayout.related(m,n.id).includes(x.id))q.set('via',n.id);
      if(n?.id==='p13'&&x.id===PartLayout.d1)q.set('via','p13');
      return href(m,x.p)+'?'+q;
    }
    function link(x,shortcut=false){
      const isNumber=x.id==='p'+x.p;
      return '<a class="research-link'+(shortcut?' shortcut':'')+'" data-object-link="'+esc(x.id)+'" href="'+localLink(x)+'">'+
        '<span class="item-top">'+(isNumber?'<b class="num">'+x.p+'</b>':'')+'<strong>'+esc(titleFor(x))+'</strong>'+
        (n?.id==='p13' && m==='go2' && x.id===PartLayout.d1?'<small class="scope">选配附件</small>':'')+
        (x.scope?'<small class="scope">'+esc(EditionResearch.scopeLabel(m,x.id)||x.scope)+'</small>':'')+'</span>'+
        (x.company?'<span class="firm">'+esc(x.company)+' <b class="ticker">'+esc(x.ticker)+'</b></span>':'')+CapabilityAtlas.short(m,x,outside(x)?'':cfg)+(outside(x)?'':G1Cost.rowPrice(m,x,cfg))+'</a>';
    }
    function editionEvidence(x){
      const rows=x.editionEvidence.filter(row=>!requestedCfg || row.edition===requestedCfg);
      if(!rows.length)return '<p>当前配置缺少可对应的容量资料。</p>';
      return rows.map(row=>'<section class="edition-evidence"><strong>'+esc(row.edition)+'</strong>'+row.claims.map(([text,ref])=>
        '<p>'+esc(text)+'</p><div class="refs">'+sourceLinks([ref])+'</div>').join('')+'</section>').join('')+
        '<p>电池包号、制造方与交付批次仍待铭牌或订单确认。</p>';
    }
    function options(x){
      const handConfig={dex3:'G1 EDU（Dex3-1）','c13-1y3x0nj':'G1 EDU（因时手）',revo2:'G1 EDU（强脑 Revo 2）'};
      const kids=children(x).filter(k=>m!=='g1'||x.id!=='p13'||!cfg||!handConfig[k.id]||handConfig[k.id]===cfg);
      if(m==='go2'&&x.id==='p13')kids.push(nodes.get(PartLayout.d1));
      const objects=kids.filter(k=>k.display!=='procurement'&&!k.display?.startsWith('evidence'));
      const evidenceBlock=(kind,title)=>{
        const entries=kids.filter(k=>k.display===kind);
        if(!entries.length)return '';
        return '<section class="research-evidence"><h3>'+title+'</h3>'+entries.map(k=>
          '<details class="sup" data-entry="'+(k.entry??'')+'" data-evidence="'+esc(k.id)+'"><summary><strong>'+esc(k.title)+'</strong> <small class="scope">'+esc(EditionResearch.scopeLabel(m,k.id)||((outside(k)||k.editionEvidence)?PartLayout.evidenceScope(m,k,nodes).label:k.scope))+'</small><span class="firm">'+esc(k.company)+' '+esc(k.ticker)+'</span></summary>'+(k.editionEvidence?editionEvidence(k):ModelProfiles.evidenceText(m,k,requestedCfg,k.refs))+(m==='g1'&&k.id==='c13-yeot61'&&(!cfg||cfg===handConfig.revo2)?'<a class="action" href="'+localLink(nodes.get('revo2'))+'">强脑 Revo 2 五指手</a>':'')+((k.openEvidence||ModelProfiles.has(m))?'<a class="action" data-object-link="'+esc(k.id)+'" href="'+localLink(k)+'">查看本条资料</a> ':'')+'<button type="button" class="copy-evidence" data-copy-evidence="'+esc(localLink(k))+'">复制本条证据链接</button> <small role="status"></small></details>'+(ReportGallery.platesFor(m,k,cfg).length?'<a class="evidence-photo-link" data-object-link="'+esc(k.id)+'" href="'+localLink(k)+'">'+esc(k.title)+' · 查看组件照片</a>':'')
        ).join('')+'</section>';
      };
      const previews={s2:{'c02-12o8agw':'c02-sq68s1'},g1:{mid360:'mid-imu',d435i:'d4'},go2:{ec20:'baseband'},x2:{gemini335:'mx6800'}};
      const renderRows=list=>list.map(k=>{
        const child=numbered && nodes.get(previews[m]?.[k.id]);
        if(!child || child.parent!==k.id)return link(k);
        return '<div class="research-family" role="group" aria-label="'+esc(k.title)+'" data-parent="'+esc(k.id)+'">'+link(k)+
          '<div class="child-branch">'+link(child,true)+'</div></div>';
      }).join('');
      const rows=renderRows(objects.filter(k=>!cfg||!outside(k)));
      const other=cfg?renderRows(objects.filter(outside)):'';
      const cross=other?'<section class="research-cross"><h3>其他配置与样机资料</h3><div class="research-list">'+other+'</div></section>':'';
      const refs=PartLayout.related(m,x.id).map(id=>nodes.get(id));
      let heading='组件内部待核项';
      if(m==='x2'&&x.id==='p02')heading='同在机头的触摸器件';
      if(m==='x2'&&x.id==='p14')heading='同一关节总成的电机资料';
      if(m==='g1'&&x.id==='dex3')heading='公司采购与工序：具体手型待核';
      const motorReference=m==='s2'&&x.id==='p14'?'<section class="component-evidence"><h3>同一关节总成的电机资料</h3>'+link(nodes.get('c15-1pq5m6q'))+'</section>':'';
      const related=refs.length?'<section class="component-evidence"><h3>'+heading+'</h3>'+refs.map(k=>(outside(k)?'<small class="scope">'+esc(PartLayout.evidenceScope(m,k,nodes).label)+'</small>':'')+link(k)).join('')+'</section>':'';
      return (rows?'<div class="research-list">'+rows+'</div>':'')+cross+related+motorReference+evidenceBlock('procurement','公司采购线索')+evidenceBlock('evidence','证据到哪一步')+evidenceBlock('evidence-scope','供应商和证据范围');
    }
    const notice=el('notice');
    if(params.has('unmatched')||params.get('match')==='function'||(params.has('node')&&nodes.get(params.get('node'))?.p!==p)){
      notice.hidden=false;
      notice.textContent=params.has('unmatched')?'已返回所选机型的整机目录，该深层部件尚无已核的同类对照。':params.has('match')?'同功能部件，具体型号与配置见本机资料。':'此局部链接已更新，已返回部件详情。';
    }
    delete detail.dataset.object;
    const peerbox=document.querySelector('.peerbox');
    peerbox.hidden=!n||folder||!!n.noPeers;
    if(!n){
      if(m==='g1'||ModelProfiles.has(m)){detail.innerHTML=m==='g1'?G1Cost.overview():ModelProfiles.overview(m);document.title=(m==='g1'?'宇树 G1 基础版':model[m].name)+' | Neil的机器人研究仓库';previous=null;return;}
      detail.insertAdjacentHTML('beforeend','<div class="research-list">'+all.filter(x=>!x.parent).map(x=>link(x)).join('')+'</div>');
      previous=null;return;
    }
    const row=db.records[m][p], path=pathFor(nodes,n);
    const via=n.id===PartLayout.d1&&params.get('via')==='p13';
    const from=nodes.get(params.get('via'));
    const relatedFrom=from&&PartLayout.related(m,from.id).includes(n.id)?from:null;
    const parent=via?nodes.get('p13'):relatedFrom||nodes.get(n.parent);
    const position=mapLocation(m,n), homePart=position.part, systemHome=nodes.get(position.system);
    const homeNode=homePart?nodes.get('p'+homePart):systemHome&&systemHome!==n?systemHome:null;
    const homeParams=new URLSearchParams();
    if(homeNode){
      if(!homePart)homeParams.set('node',homeNode.id);
      if(requestedCfg&&supports(homeNode,requestedCfg))homeParams.set('viewcfg',requestedCfg);
      if(homePart&&homePart===originPart&&params.get('trigger')==='entry'&&params.has('entryIndex'))
        homeParams.set('focusEntry',params.get('entryIndex'));
    }
    const home=hashFor(href(m,homeNode?.p||'overview'),homeParams);
    const crumbTitle=x=>x.id==='p'+x.p?x.p+' '+titleFor(x):titleFor(x);
    const crumbs='<nav class="depth-crumb"><a href="'+href(m,'overview')+'">'+esc(model[m].name)+'</a>'+path.map(x=>' › '+(x===n?'<strong>'+esc(crumbTitle(x))+'</strong>':'<a href="'+localLink(x)+'">'+esc(crumbTitle(x))+'</a>')).join('')+'</nav>';
    const back='<a class="depth-back" href="'+(parent?localLink(parent):href(m,'overview'))+'">'+(via?'返回 13 号':relatedFrom?'返回组件资料':parent?'回到上一级':'返回整机图')+'</a>';
    const evidenceItem = db.records[m][n.recordPart||p].items[n.entry];
    const workByEdition = evidenceItem?.workByEdition;
    const claimRefs = refs => refs?.length ? '<div class="refs">'+sourceLinks(refs)+'</div>' : '';
    const editionWork = workByEdition?.filter(item => !cfg || item.edition === cfg) || [];
    let version='';
    if(numbered&&row.variants?.length){
      const v=row.variants.find(x=>x.label===cfg);
      version='<label class="depth-config">核对配置 <select id="depth-config"><option value="">全部证据</option>'+row.variants.map(o=>'<option value="'+esc(o.label)+'" '+(o===v?'selected':'')+'>'+esc(o.label)+'</option>').join('')+'</select></label>'+
        (v ? (v.gap?'<p class="depth-filter-note">'+esc(v.gap)+'</p>':'')+claimRefs(v.refs):'');
    }else if(cfg && !scope && !editionWork.length){
      version='<p class="depth-filter-note"><span>所选整机配置</span> · '+esc(cfg)+'</p>';
    }
    if(numbered && m==='g1' && p==='09' && !cfg)version+='<p class="depth-filter-note">'+esc(editionGap(m,p,standard.g1))+'</p><div class="refs"><strong>整机接口资料</strong> '+sourceLinks(['UT_GSDK'])+'</div>';
    const aux=accessories&&n!==accessories?'<a class="action" href="'+localLink(accessories)+'">附件与配置</a>':'';
    if(numbered){
      const variant = row.variants?.find(v => v.label === cfg);
      if(variant){
        const work=detail.querySelector('.work');
        const workText=variant.work || (!ModelProfiles.has(m) && variant.boundary!==editionSummary(variant) ? variant.boundary : '');
        if(work && workText)work.innerHTML='<b>配置与工序</b><p>'+esc(workText)+'</p>'+claimRefs(variant.workRefs||variant.refs);
        else work?.remove();
      }
      if (variant) detail.querySelector('.summary').textContent = editionSummary(variant);
      detail.querySelector('.summary').insertAdjacentHTML('afterend',ModelProfiles.research(m,n,cfg)+G1Cost.part(m,n,cfg)+CapabilityAtlas.overview(m,p,cfg)+options(n)+CapabilityAtlas.part(m,p,cfg)+version);
      detail.insertAdjacentHTML('afterbegin',crumbs);
      el('peers').innerHTML=CapabilityAtlas.comparison(m,p,cfg);
      detail.querySelector('.actionbar').insertAdjacentHTML('beforeend',aux);
    }else{
      let work='';
      let tailRefs=n.editionEvidence || (cfg && editionWork.length)?[]:n.refs||[];
      function workSources(ids){
        const common=ids.filter(id=>tailRefs.includes(id));
        if(!common.length)return claimRefs(ids);
        const workOnly=ids.filter(id=>!common.includes(id));
        tailRefs=tailRefs.filter(id=>!common.includes(id));
        return claimRefs(workOnly)+'<div class="refs shared-refs"><strong>工序与本条资料共用出处</strong> '+sourceLinks(common)+'</div>';
      }
      if(n.work){
        work='<div class="work"><b>配置与工序</b><p>'+esc(n.work)+'</p>'+workSources(n.refs||[])+'</div>';
      }else if(!n.editionEvidence && !folder && n.display!=='evidence-scope' && path.some(x=>x.id==='p'+p)){
        if(editionWork.length){
          work='<div class="work"><b>配置与工序</b>'+editionWork.map((item,i)=>
            '<p><strong>'+esc(item.edition)+'</strong> · '+esc(item.text)+'</p>'+(i===editionWork.length-1?workSources(item.refs):claimRefs(item.refs))
          ).join('')+'</div>';
        }else{
          const variant=cfg&&ModelProfiles.has(m)&&row.variants?.find(v=>v.label===cfg);
          const label=cfg?'所属编号的通用说明':'配置与工序';
          if(!variant||variant.work)work='<div class="work"><b>'+label+'</b><p>'+esc(variant?variant.work:row.boundary)+'</p>'+workSources(variant?.refs||row.refs)+'</div>';
        }
      }
      detail.innerHTML=crumbs+'<div class="depth-top"><h2 tabindex="-1">'+esc(titleFor(n))+'</h2>'+back+'</div>'+
        (n.scope?'<small class="scope">'+esc(EditionResearch.scopeLabel(m,n.id)||n.scope)+'</small>':'')+
        (scope && (requestedCfg||n.editionEvidence||scope.label===PartLayout.collectionScope)?'<p class="depth-filter-note evidence-scope"><span>此条证据适用范围</span> · <strong>'+esc(scope.label)+'</strong></p>':'')+
        (n.company?'<p class="firm">'+esc(n.company)+' <b class="ticker">'+esc(n.ticker)+'</b></p>':'')+
        claimRefs(evidenceItem?.companyRefs)+
        (n.editionEvidence?editionEvidence(n):ModelProfiles.evidenceText(m,n,requestedCfg,evidenceItem?.summaryRefs))+ModelProfiles.research(m,n,cfg)+G1Cost.part(m,n,cfg)+options(n)+CapabilityAtlas.detail(m,n,cfg)+version+PartLayout.comparison(m,n)+
        work+(n.contextRefs?'<details class="cap-more"><summary>机型与电源接口背景资料</summary><p>以下来源说明整机及电源接口。容量依据见上方各版本的规格资料。</p>'+claimRefs(n.contextRefs)+'</details>':'')+(m==='x2'&&n.id==='c02-1sim8nm'?'<p class="cap-gap">同行机型的机头触摸器件尚待核实。</p>':'')+
        (tailRefs.length?'<div class="refs"><strong>本条资料出处</strong> '+sourceLinks(tailRefs)+'</div>':'')+
        '<div class="actionbar"><a class="action" href="'+home+'">返回整机图</a>'+aux+'</div>';
    }
    if(ModelProfiles.has(m)&&!numbered&&!folder&&!showFigure){
      const label='左图标出相关部位。此条资料尚无能确认具体器件的实物图。';
      window.ATLAS_EN[label]='The drawing locates the relevant area. No photograph identifies the specific item in this record.';
      detail.querySelector('.depth-top').insertAdjacentHTML('afterend','<p class="cap-gap">'+esc(label)+'</p>');
    }
    document.title=model[m].name+' · '+titleFor(n)+' | Neil的机器人研究仓库';
    detail.dataset.object=n.id;
    if(!numbered&&!folder&&!n.noPeers){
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
      el('peerpart').textContent=titleFor(n);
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
      const target=all.find(x=>(x.recordPart||x.p)===p&&String(x.entry)===i);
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
    const fig=photo.closest('figure');
    if(!fig || !host().contains(fig) || fig.dataset.object!==el('detail').dataset.object)return;
    const n=tree(current.m).get(fig.dataset.object);
    const failed=new Set((fig.dataset.failedOwners||'').split(' ').filter(Boolean));
    failed.add(fig.dataset.imageOwner || n.id);
    const template=document.createElement('template');
    template.innerHTML=figure(current.m,n,failed);
    const replacement=template.content.firstElementChild;
    if(replacement){
      replacement.dataset.failedOwners=[...failed].join(' ');
      fig.replaceWith(replacement);
    }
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
    if(current.directory)return ModelProfiles.has(m)?model[m].name:m==='g1'?'宇树 G1 基础版':'整机目录';
    return db.records[m][p].items[current.entry??-1]?.name||partName(m,p);
  }
  function compare(from,id,to){
    const nodes=tree(from), part=nodes.get(id);
    if(enabled(to)){
      if(part && !part.parent){
        // System keys are shared by the atlas. Match only another system root.
        const equivalent=tree(to).get(part.id);
        if(equivalent && !equivalent.parent)return href(to,equivalent.p,equivalent.id);
      }
      if(part?.noPeers)return href(to,'overview')+'?unmatched=1';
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
  return {cardId,enabled,tree,mapLocation,groupLink,paint,selectedNode,selectionTitle,compare};
})();
