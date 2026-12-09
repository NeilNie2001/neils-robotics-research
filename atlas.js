'use strict';
const db=window.ATLAS_DATA;
const el=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const idsFor=m=>Object.keys(parts).filter(id=>model[m].family==='quad'||!id.startsWith('Q')).sort();
const model={
 g1:{name:'宇树 G1',maker:'UNITREE',family:'human',scope:'基础版拆机 · EDU 及演出配置另列',photo:'https://www.unitree.com/g1/'},
 x2:{name:'智元灵犀 X2',maker:'AGIBOT',family:'human',scope:'Ultra · 旗舰焕新版 · EDU',photo:'https://www.agibot.com.cn/products/X2'},
 s2:{name:'优必选 Walker S2',maker:'UBTECH',family:'human',scope:'工业版 · EDU 资料另列',photo:'https://www.ubtrobot.com/cn/humanoid/products/walker-s2'},
 go2:{name:'宇树 Go2',maker:'UNITREE',family:'quad',scope:'标准本体 · 拆机版本未明，EDU 单列',photo:'https://www.unitree.com/go2/'},
 x30:{name:'绝影 X30',maker:'DEEP ROBOTICS',family:'quad',scope:'云深处工业四足 · 本体与选配主机分列',photo:'https://www.deeprobotics.cn/products/detail/6.html'}
};
const parts={'01':'激光雷达','02':'相机','03':'计算模组','04':'计算接口','05':'计算热控','06':'存储模块','07':'运控计算模组','08':'运控接口','09':'惯性测量单元','10':'电池组件与 BMS','11':'电芯','12':'电源管理','13':'灵巧手','14':'减速器与轴承','15':'电机','16':'编码器','17':'驱动器','18':'机械结构','19':'本体散热','20':'线束与连接器',Q01:'足端结构',Q02:'足端力传感器'};
const descriptions={"01": "用激光测出障碍物的距离与轮廓，用于避障和建图。", "02": "广角相机采集画面，深度相机还能测出物体离机器有多远。", "03": "运行视觉、语音和应用软件。处理器、核心板与扩展算力要分别查。", "04": "把相机、网络和其他外设连到计算主机。", "05": "把处理器的热量导走，使它能持续工作。", "06": "断电后保存系统、地图、模型与日志。运行内存另在计算模组说明。", "07": "根据身体姿态和目标动作，算出每个关节下一步怎么动。", "08": "向关节下发命令，把位置、速度等反馈传回运控主机。", "09": "测身体转动和加速度，帮助机器人判断有无倾斜。", "10": "把电芯装成可用的电池包，由 BMS 监测电压、温度和充放电状态。", "11": "电芯是电池包内实际储存电能的单元。", "12": "把电池的电分配给不同设备，并转换成它们需要的电压。", "13": "安装在手腕末端，让机器人握住、移动和操作物体。", "14": "减速器让电机降速、放大扭矩。轴承托住转轴和负载。", "15": "把电能变成关节转动的动力。", "16": "测出转轴转到哪个角度，给控制器反馈。", "17": "按照控制器的指令调节电机电流，让关节按要求发力。", "18": "骨架、外壳和连杆承力，也决定各部件如何安装。", "19": "把机身与关节产生的热量排到环境中。", "20": "在机身与活动关节间传电、传信号，并连接外设。", "Q01": "落脚时与地面接触，支撑整机并影响抓地与缓冲。", "Q02": "获取脚与地面的接触力。独立传感器与根据关节反馈估算足力分别核对。"};
const groups=[
 ['感知系统','left',6,['01','02'],'sensor'],['计算平台','left',31,['03','04','05','06'],'compute'],['关节模组','left',68,['14','15','16','17'],'joint'],
 ['运动控制','right',10,['07','08','09'],'motion'],['能源系统','right',37,['10','11','12'],'power'],['末端','right',61,['13'],'hand'],['本体结构','right',78,['18','19','20'],'body']
];
let coordinates={
 g1:{sensor:[193,46],compute:[194,163],motion:[209,184],power:[229,174],hand:[251,308],joint:[236,425],body:[177,341]},
 x2:{sensor:[202,155],compute:[205,180],motion:[221,187],power:[226,170],hand:[308,346],joint:[247,429],body:[236,369]},s2:{sensor:[190,47],compute:[199,166],motion:[209,195],power:[235,175],hand:[108,350],joint:[159,443],body:[164,374]},
 go2:{sensor:[66,200],compute:[242,106],motion:[210,136],power:[268,133],joint:[241,300],body:[320,90],foot:[170,398]},
 x30:{sensor:[62,114],compute:[259,104],motion:[208,138],power:[275,145],joint:[230,271],body:[320,66],foot:[157,401]}
};

function setDivisionConfig(value){
 const [path,query]=location.hash.split('?');
 const params=new URLSearchParams(query);
 if(value)params.set('config',value);else params.delete('config');
 const rest=params.toString();
 history.replaceState(history.state,'',(path||'#/'+current.m+'/'+current.p)+(rest?'?'+rest:''));
 EvidenceReading.syncAddress();
}
let current={m:'g1',p:'01',entry:null},lastTrigger=null;
function safeUrl(url){try{const u=new URL(url);return /^https?:$/.test(u.protocol)?u.href:''}catch{return ''}}
function partName(m,p){return p==='13'&&model[m].family==='quad'?'手（标准机不适用）':parts[p]}
function setZoom(expanded){
 el('board-frame').classList.toggle('enlarged',expanded);
 const button=document.querySelector('[data-act="zoom"]');
 button.setAttribute('aria-pressed',String(expanded));
 button.textContent=expanded?'收起大图':'放大图上编号';
}
// A page anchor is a separate destination. Sources at the same anchor can support different claims.
function sourceGroups(ids){
  const byUrl=new Map();
  for(const key of new Set(ids||[])){
    const source=db.sources[key];
    if(!source || !safeUrl(source.url))continue;
    if(!byUrl.has(source.url))byUrl.set(source.url,[]);
    byUrl.get(source.url).push(source);
  }
  return [...byUrl.values()];
}
function sourceAnchor(url,text,hint=''){
  return '<a href="'+esc(safeUrl(url))+'" target="_blank" rel="noopener noreferrer"'+
    (hint?' title="'+esc(hint)+'"':'')+'>'+esc(text)+'</a>';
}
function supplementaryLinks(group){
  const links=new Map();
  for(const source of group){
    for(const page of [source.relatedPage,{url:source.alternate,label:'备用出处'}]){
      if(!page || !safeUrl(page.url) || page.url===group[0].url)continue;
      if(!links.has(page.url))links.set(page.url,new Set());
      links.get(page.url).add(page.label);
    }
  }
  return [...links].map(([url,labels])=>' '+sourceAnchor(url,[...labels].join(' · '))).join('');
}
function sourceLinks(ids){
  return sourceGroups(ids).map(group=>{
    const first=group[0];
    const locators=[...new Set(group.map(s=>s.locator || s.title))];
    const hint=[first.publisher,...locators].filter(Boolean).join(' · ');
    const uses=locators.length>1?' <span class="proof">'+locators.map(esc).join(' · ')+'</span>':'';
    return sourceAnchor(first.url,first.title,hint)+uses+supplementaryLinks(group);
  }).join('');
}
function sourceArticle(group){
  const first=group[0];
  const notes=group.map(s=>[s.title!==first.title?s.title:'',s.publisher,s.date||'未注明发布日期',s.locator].filter(Boolean).join(' · '));
  return '<article data-source-document><span class="scope">'+esc(first.type||'公开资料')+'</span> '+
    sourceAnchor(first.url,first.title)+supplementaryLinks(group)+
    [...new Set(notes)].map(text=>'<p class="proof">'+esc(text)+'</p>').join('')+'</article>';
}

let renderedRoute;
function hashFor(path, params) {
 const query=params.toString();
 return path+(query?'?'+query:'');
}
function route(){
 if(!location.hash)history.replaceState(history.state,'','#/g1/overview');
 const url=location.hash.slice(1);
 const split=url.indexOf('?');
 const path=split<0?url:url.slice(0,split);
 const params=new URLSearchParams(split<0?'':url.slice(split+1));
 const pieces=path.replace(/^[/]|[/]$/g,'').split('/');
 const requestedModel=pieces[0], requestedPart=pieces[1];
 const modelOK=Object.hasOwn(model,requestedModel);
 const m=modelOK?requestedModel:'g1';
 const partOK=modelOK && pieces.length===2 && idsFor(m).includes(requestedPart);
 const directoryOK=modelOK && pieces.length===2 && requestedPart==='overview';
 const legacyDirectory=partOK && requestedPart==='01' && params.get('unmatched')==='1' && !params.has('node');
 const directory=!partOK || legacyDirectory;
 let p=directory?'01':requestedPart;
 let notice='',changed=legacyDirectory;
 if(!partOK && !directoryOK){
   notice=modelOK?'该机型没有这个编号，已打开可用目录。':'机型链接已更新，已打开宇树 G1 目录。';
   changed=true;
 }
 function discard(key,msg){
   if(!params.has(key))return;
   params.delete(key);changed=true;
   if(!notice)notice=msg;
 }
 const nodes=DepthAtlas.tree(m);
 const legacyEntry=params.get('entry');
 const legacyItem=db.records[m][p].items.find((item,i)=>item.redirect && (params.has('node')?
   DepthAtlas.cardId(m,p,item.name)===params.get('node'):legacyEntry===String(i)));
 if(!directory && legacyItem){
   p=legacyItem.redirect.part;params.set('node',legacyItem.redirect.node);params.delete('entry');changed=true;
 }
 const moved=nodes.get(params.get('node'))||(!params.has('node')&&/^\d+$/.test(legacyEntry||'')&&
   [...nodes.values()].find(n=>n.recordPart===p && n.entry===Number(legacyEntry)));
 if(!directory && moved?.recordPart===p && moved.p!==p){
   p=moved.p;
   params.set('node',moved.id);
   params.delete('entry');
   changed=true;
 }
 const node=nodes.get(params.get('node'));
 if(directory){
   for(const key of ['entry','node','viewcfg','origin','trigger','entryIndex','focusEntry','via','match'])
     discard(key,'已打开整机目录，请重新选择部件。');
 }else if(params.has('node') && node?.p!==p){
   discard('node','此局部链接已更新，已返回部件详情。');
 }
 const idx=params.get('entry'),items=db.records[m][p].items;
 const validEntry=idx!==null && /^\d+$/.test(idx) && Number(idx)<items.length;
 if(!validEntry)discard('entry','这张供应商卡已更新，当前部件的资料列在下方。');
 const cfg=params.get('viewcfg');
 if(params.has('viewcfg')){
   const folder=params.has('node') && !node?.parent;
   const candidates=folder?Object.values(db.records[m]):[db.records[m][p]];
   const hand=m==='g1'&&node&&({dex3:'G1 EDU（Dex3-1）','c13-1y3x0nj':'G1 EDU（因时手）',revo2:'G1 EDU（强脑 Revo 2）'})[node.id];
   if(!cfg || (hand&&hand!==cfg) || !candidates.some(row=>row.variants?.some(v=>v.label===cfg)))
     discard('viewcfg','当前部位没有这项配置，已显示全部证据。');
 }
 const division=params.get('config');
 if(params.has('config') && division!==standard[m] && !Object.values(db.records[m]).some(row=>row.variants?.some(v=>v.label===division)))
   discard('config','这个配置尚缺对应记录，已显示本机部件。');
 if(changed || (split>=0 && !params.size))history.replaceState(history.state,'',hashFor('#/'+m+'/'+(directory?'overview':p),params));
 const leavingPhoto=ReportGallery.closeForNavigation();
 renderedRoute=location.hash;
 if(current.m!==m)setZoom(false);
 current={m,p,directory,entry:validEntry?Number(idx):null};
 el('notice').hidden=true;el('notice').textContent='';
 if(el('dlg').open)el('dlg').close();
 render();DepthAtlas.paint();G1Cost.mount();EvidenceReading.restore();G1Cost.restoreFocus();
 if(m==='g1'&&p==='18'&&params.get('motion')==='1'&&!params.has('node')&&!history.state?.reading){
   const specs=el('detail').querySelector('[data-cap-open="specs"]');
   if(specs){specs.open=true;const first=specs.querySelector('.g1-spec-group');if(first){first.open=true;first.querySelector('summary').focus();}}
 }
 if(leavingPhoto){
   const heading=el('detail').querySelector('h2')||el('modelname');
   heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});
 }
 if(notice){el('notice').hidden=false;el('notice').textContent=notice}
 if(params.has('config'))modal(model[m].name+' · 自研与外购',divisionView(m,division===standard[m]?'':division));
}
function restoreControlFocus(hash,selector){
 window.addEventListener('hashchange',()=>{
   if(location.hash===hash)document.querySelector(selector)?.focus({preventScroll:true});
 },{once:true});
}
function sameRobotParams(m, query=new URLSearchParams()){
 const cfg=new URLSearchParams(location.hash.split('?')[1]).get('viewcfg');
 if(m===current.m && cfg)query.set('viewcfg',cfg);
 return query;
}
function go(m,p,preserveEdition=false){if(!model[m])return; if(!idsFor(m).includes(p))p='01'; const hash=hashFor('/'+m+'/'+p,preserveEdition?sameRobotParams(m):new URLSearchParams());
 if(location.hash.slice(1)!==hash){location.hash=hash}else{route()}}
function button(text,attrs,sel){return '<button '+attrs+' aria-pressed="'+!!sel+'" class="'+(sel?'on':'')+'">'+esc(text)+'</button>'}
function draw(){
 const {m,p}=current,z=model[m],human=z.family==='human';
 const rect=human?[208,12,346,536]:[181,103,401,332],view=human?[400,620]:[520,430];
 const position=DepthAtlas.mapLocation(m,DepthAtlas.selectedNode(m,p));
 const active=position.part;
 const loc=Object.assign({},coordinates[m],window.ART_POS?.[m]||{});
 const pos=(point)=>[rect[0]+point[0]/view[0]*rect[2],rect[1]+point[1]/view[1]*rect[3]];
 let gs=groups.map(g=>[...g]);
 if(!human){gs=gs.map(g=>g[4]==='hand'?[g[0],g[1],g[2],g[3],null]:g);gs[2][2]=57;gs.push(['足端','left',82,['Q01','Q02'],'foot'])}
 let wires='',labels='',pins='';
 for(const [title,side,top,ids,key] of gs){const selected=ids.includes(active);
 const open=selected?active:(m==='s2'&&key==='sensor'?'02':ids[0]);
 let point=loc[key]; const known=key==='sensor';
 if(open==='02')point=({g1:[187,54],x2:[204,36],s2:[190,47],go2:[55,128],x30:[89,117]})[m];
 if((m==='s2'&&open==='01')||(m==='x30'&&open==='Q02')||(!human&&open==='13'))point=null;
 if(point){const [x,y]=pos(point),left=side==='left',sx=left?176:586,sy=top*5.65+9,bend=left?207:555;const shade=selected?'var(--blue)':'var(--wire)';

 wires+='<g class="'+(open?'wire-live':'wire-spare')+'">';
 if(open){pins+='<button class="map-pin '+(selected?'pin-active':'')+'" style="left:'+x/7.6+'%;top:'+y/5.65+'%" data-part="'+open+'" aria-label="图上位置：'+parts[open]+'" title="'+parts[open]+'"></button>'}
 if(m==='s2'&&open==='02'&&selected){const [cx,cy]=pos([201,269]);wires+='<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="white" stroke="'+shade+'" stroke-width="2"><title>腰前 RGB-D，体后相机位于背面</title></circle>'}
 if(m==='x30'&&open==='01'){const [lx,ly]=pos([79,161]);wires+='<circle cx="'+lx+'" cy="'+ly+'" r="3" stroke="'+shade+'" fill="white"/>'}

 wires+='<path d="M'+sx+' '+sy+' H'+bend+' L'+x+' '+y+'" fill="none" stroke="'+shade+'" stroke-width="'+(selected?1.9:1.2)+'" '+(!known?'stroke-dasharray="4 3"':'')+'/>';
 if(selected)wires+='<circle cx="'+x+'" cy="'+y+'" r="9" fill="none" stroke="'+shade+'" opacity=".6"/>';
 wires+='<circle cx="'+x+'" cy="'+y+'" r="'+(selected?4.5:3)+'" fill="'+shade+'"/></g>'}
 labels+='<div class="cluster '+side+(selected?' selected':!active&&key===position.system?' system-current':'')+'" style="top:'+top+'%"><h3>'+DepthAtlas.groupLink(m,key,title)+'</h3>'+ids.map(id=>'<button data-part="'+id+'" aria-label="'+id+' '+partName(m,id)+'" aria-pressed="'+(active===id)+'" class="group-row live '+(active===id?'hit':'')+'"><b class="num">'+id+'</b>'+(id==='13'&&!human?'手（标准机不适用）':parts[id])+'</button>').join('')+'</div>';
 }
 el('board').innerHTML='<img class="robot" alt="'+esc(z.name)+'原创整机线稿" src="'+((window.ATLAS_ART?.[m]||'assets/'+m+'.svg')+(active==='02'?'#optics':''))+'" style="left:'+rect[0]/7.6+'%;top:'+rect[1]/5.65+'%;width:'+rect[2]/7.6+'%;height:'+rect[3]/5.65+'%"><svg class="wires" viewBox="0 0 760 565" preserveAspectRatio="none" aria-hidden="true">'+wires+'</svg>'+pins+labels;
 el('compact').innerHTML='<details open class="mobile-index"><summary>按系统选部件</summary>'+gs.map(g=>'<section class="'+(!active&&g[4]===position.system?'system-current':'')+'"><h3>'+DepthAtlas.groupLink(m,g[4],g[0])+'</h3><div class="quick-parts">'+g[3].map(id=>button(id+' '+partName(m,id),'data-part="'+id+'"',active===id)).join('')+'</div></section>').join('')+'</details>';
 el('coverage').textContent=idsFor(m).length+' 项均可查看';

}
function refButton(){return '<button class="action" data-act="proof">查看本机四问与依据</button>'}
function render(){
 const {m,p,entry}=current,z=model[m],r=db.records[m][p],family=z.family;
 el('families').innerHTML=['human','quad'].map(f=>button(f==='human'?'人形机器人':'四足机器人','data-family="'+f+'"',f===family)).join('');
 el('models').innerHTML=Object.entries(model).filter(([k,v])=>v.family===family).map(([k,v])=>button(v.name,'data-model="'+k+'"',k===m)).join('');
 el('make').textContent=z.maker;el('modelname').textContent=z.name;el('variant').textContent=z.scope;el('g1-motion').hidden=m!=='g1'||new URLSearchParams(location.hash.split('?')[1]).has('node');el('photo').href=window.ART_URL?.[m]||z.photo;draw();
 if(current.directory){
   el('detail').innerHTML='<h2>整机目录</h2><p>在整机图或目录中选择一个部件。</p>';
   el('peers').replaceChildren();document.title=z.name+' · 整机目录 | Neil的机器人研究仓库';return;
 }
 el('detail').innerHTML='<div class="part-title"><span class="seq">'+p+'</span><div><small>'+(groups.find(g=>g[3].includes(p))?.[0]||'足端')+'</small><h2>'+partName(m,p)+'</h2></div></div><p class="use">'+(family==='quad'&&p==='13'?'四足标准本体没有腕部灵巧手；外接末端设备按机型和配置单列。':descriptions[p])+'</p><p class="summary">'+esc(r.summary)+'</p><div class="work"><b>整机厂做哪一步</b><p>'+esc(r.four[2])+'</p><b>证据到哪一步</b><p>'+esc(r.four[3])+'</p></div><div class="actionbar">'+refButton()+'<button class="action" data-act="division">分工摘要</button><button class="action back-map" data-act="map">返回部件图 ↑</button></div>';
 el('peerpart').textContent=p+' / '+partName(m,p);el('peers').innerHTML=Object.entries(model).filter(([k,v])=>k!==m&&v.family===family).map(([k,v])=>'<button class="peer" data-model="'+k+'"><strong>'+esc(v.name)+'</strong><span>'+esc(db.records[k][p].summary)+'</span></button>').join('');
 const related=({'03':['04','06','07'],'06':['03'],'07':['03','08','09'],'10':['11','12'],'14':['15','16','17'],'05':['19'],Q02:['09','16','Q01']})[p]||[];
 if(related.length)el('detail').insertAdjacentHTML('beforeend','<div class="crossrefs"><small>相关部件</small> '+related.map(id=>'<button class="action" data-part="'+id+'">'+id+' '+parts[id]+'</button>').join('')+'</div>');
 document.title=z.name+' · '+partName(m,p)+' | Neil的机器人研究仓库';
}
function proof(r,m,cfg){
 const variant=cfg && variantFor(r,cfg);
 const summary=editionSummary(variant);
 const currentScope=summary?'<section><h3>当前配置 · '+esc(cfg)+'</h3><p>'+esc(summary)+'</p>'+
   (variant.work && variant.work!==summary?'<p>'+esc(variant.work)+'</p>':'')+
   '<div class="refs">'+sourceLinks([...new Set([...variant.refs,...(variant.workRefs||[])])])+'</div></section>':'';
 const all=['总成谁做','关键子件谁供','整机厂做哪一步','证据到哪一层'].map((q,i)=>
   '<h3>'+q+'</h3><p>'+esc(r.four[i])+'</p>').join('');
 return currentScope+'<section><h3>机型综合资料 · 分项适用范围见原文</h3><p>'+esc(model[m].scope)+'</p>'+all+
   '<h3>可核对的出处</h3><div class="refs">'+sourceLinks(r.refs)+'</div></section>';
}
const standard={g1:'G1 基础版',x2:'旗舰焕新版',s2:'工业版',go2:'Go2 AIR',x30:'标准本体'};
function editionSummary(variant){return variant?.summary || variant?.boundary || ''}
function variantFor(row,label){return (row.variants||[]).find(v=>v.label===label)}
function editionGap(m,p,edition){
 if(m==='g1' && p==='09' && edition===standard.g1)return 'G1 接口可读取本体惯性信息。基础版 IMU 的具体芯片和该模组的制造分工仍待核。';
 return '尚无可用于此配置的分工依据。其他配置的资料可在机型页查看。';
}
function divisionSources(v,classification,m,p,edition){
 if(!v && m==='g1' && p==='09' && edition===standard.g1)return '<div class="refs"><strong>整机接口资料</strong> '+sourceLinks(['UT_GSDK'])+'</div>';
 if(!v)return '';
 if(classification!=='此配置未核实')return '<div class="refs">'+sourceLinks(v.workRefs?.length?v.workRefs:v.refs)+'</div>';
 if(!v.refs?.length)return '';
 return '<div class="refs"><strong>核查范围</strong> '+sourceLinks(v.refs)+'</div><small>上述资料用于核对机型或样机范围，本项的具体装机与分工仍待核。</small>';
}
function divisionView(m,label){
 const ids=idsFor(m),rows=db.records[m];
 const options=[...new Set(ids.flatMap(id=>(rows[id].variants||[]).map(v=>v.label)))].filter(x=>x!==standard[m]);
 const entries=ids.map(id=>{const r=rows[id],v=variantFor(r,label||standard[m]);
 const classification=v?.division||'此配置未核实';
 const reason=(v&&ModelProfiles.has(m)?v.work||v.summary:v?.boundary)||editionGap(m,id,label||standard[m]);
 return {id,classification,reason,r,v};});
 const count=k=>entries.filter(o=>o.classification===k).length;
 return '<label>配置 <select id="division-config"><option value="">'+standard[m]+'</option>'+options.map(o=>'<option '+(label===o?'selected ':'')+'value="'+esc(o)+'">'+esc(o)+'</option>').join('')+'</select></label><p class="tagline">已核适用 '+(ids.length-count('不适用')-count('此配置未核实'))+' 项 · '+['自研主导','外购成品','混合分工','待核','此配置未核实','不适用'].map(k=>k+' '+count(k)).join('　')+'</p><p class="proof">每个编号计一次，按总成分工归类。“待核”表示部件适用、分工仍待核；“此配置未核实”单列，不计入已核适用。公司通用工序说明谁做哪一步，具体品牌、板号和供货批次另查。</p>'+entries.map(({id,classification,reason,r,v})=>'<article><b>'+id+'　'+partName(m,id)+'</b>　<span class="scope">'+esc(classification)+'</span><p>'+esc(reason)+'</p>'+divisionSources(v,classification,m,id,label||standard[m])+'</article>').join('');
}
document.addEventListener('change',e=>{if(e.target.id==='division-config'){const v=e.target.value;setDivisionConfig(v||standard[current.m]);el('dialog-body').innerHTML=divisionView(current.m,v);el('division-config').focus()}});
function modal(title,body){lastTrigger=document.activeElement;el('dialog-title').textContent=title;el('dialog-body').innerHTML=body;el('dlg').showModal();el('dlg').scrollTop=0}
function act(k){
 const {m,p}=current,z=model[m],r=db.records[m][p];
 if(k==='close'){el('dlg').close();return}
 if(k==='zoom'){setZoom(!el('board-frame').classList.contains('enlarged'));return}
 if(k==='map'){el('modelname').scrollIntoView({block:'start'});return}
 if(k==='browse'){document.querySelector('.models').scrollIntoView({block:'start'});return}
 if(k==='share'){EvidenceReading.share();return}
 if(k==='proof'){modal(z.name+' · '+partName(m,p)+' · 本机综合四问（跨配置）',proof(r,m,new URLSearchParams(location.hash.split('?')[1]).get('viewcfg')));return}
 if(k==='division'){
   const edition=new URLSearchParams(location.hash.split('?')[1]).get('viewcfg')||standard[m];
   setDivisionConfig(edition);modal(z.name+' · 自研与外购',divisionView(m,edition===standard[m]?'':edition));return
 }
 if(k==='sources'){
 const groups=sourceGroups(Object.keys(db.sources));
 const entries=groups.flat();
 const documents=new Set(entries.map(s=>s.url.split('#')[0]));
 const locations=new Set(entries.flatMap(s=>[s.url,s.relatedPage?.url]).filter(u=>u&&u.includes('#')));
 const alternatives=new Set(entries.flatMap(s=>[s.alternate,s.relatedPage?.url]).filter(u=>u&&!u.includes('#')));
 const counts='<p><span>文献（按主地址归集）</span> '+documents.size+' · <span>页码或章节入口</span> '+locations.size+' · <span>备用地址</span> '+alternatives.size+'</p>';
 modal('公开资料索引',counts+ComponentMedia.indexHtml()+groups.map(sourceArticle).join(''));return}
 if(k==='gaps'){modal(z.name+' · 证据边界',idsFor(m).map(id=>'<article><button class="action" data-jump="'+id+'">'+id+' '+partName(m,id)+' ↗</button><p>'+esc(db.records[m][id].four[3])+'</p></article>').join(''));return}
 modal('怎样阅读这张图','<h3>'+esc('G1 成本热力图')+'</h3><p>'+esc('G1 整机图默认显示基础版成本，可随时切换到部件定位。编号按已识别金额占 41,574 元的比例分档，灰色表示未单独估价。点编号查看成本和依据。')+'</p><h3>从相机查到芯片</h3><p>点整机编号，在右栏选型号，再点内部件。缩进行可直接查芯片，证据标签说明对应机型或资料范围。</p><h3>点图上编号，查这个部件</h3><p>每台人形有 20 个编号，每台四足有 22 个。四足的 13 号说明标准机有无灵巧手。虚线指向功能区域，未知硬件位置只列编号。</p><h3>看同一部件的同行方案</h3><p>点同行机型可保留当前编号。右栏列出公司身份、配置和依据。单台拆机、选装、公司采购和具体机型分别标注。</p><h3>看整机厂的工序</h3><p>打开自研与外购分工，可按配置查看总成与子件。待核说明缺少哪一步证据。</p>');
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target===el('dlg'))el('dlg').close();return}
 if(b.dataset.lang||b.hasAttribute('data-copy-evidence'))return;
 if(b.matches('[data-enlarge-product],[data-index-plate],[data-plate],[data-step],[data-enlarge],[data-native-size]')||b.closest('#report-loupe'))return;
 if(b.dataset.jump){el('dlg').close();go(current.m,b.dataset.jump);return}
 if(b.dataset.act){act(b.dataset.act);return}
 const selected=DepthAtlas.selectedNode(current.m,current.p);
 if(b.dataset.model===current.m||b.dataset.family===model[current.m].family)return;
 let m=b.dataset.model||current.m,p=b.dataset.part||current.p;
 if(b.dataset.family)m=b.dataset.family==='quad'?(model[current.m].family==='quad'?current.m:'go2'):(model[current.m].family==='human'?current.m:'g1');
 const activeGroup=document.activeElement===b && b.closest('#models,#families');
 const priorHash=location.hash;
 const deepId=selected?.id;
 if(m!==current.m&&deepId&&DepthAtlas.enabled(current.m)&&DepthAtlas.tree(current.m).has(deepId)&&!/^p(?:[0-9]+|Q[0-9]+)$/.test(deepId)){
   location.hash=DepthAtlas.compare(current.m,deepId,m);
 }else if(current.directory&&!b.dataset.part){location.hash='/'+m+'/overview'}
 else if(m!==current.m&&!idsFor(m).includes(p)){location.hash='/'+m+'/overview?unmatched=1'}
 else go(m,p,Boolean(b.dataset.part));
 if(activeGroup && priorHash!==location.hash)restoreControlFocus(location.hash,'#'+activeGroup.id+' [aria-pressed="true"]');
 if(b.dataset.part&&matchMedia('(max-width:780px)').matches)requestAnimationFrame(()=>el('detail').scrollIntoView({block:'start'}));
 if(b.classList.contains('peer'))requestAnimationFrame(()=>el('modelname').scrollIntoView({block:'center'}));
});
el('dlg').addEventListener('close',()=>{if(!el('dlg').open){if(new URLSearchParams(location.hash.split('?')[1]).has('config'))setDivisionConfig(null);lastTrigger?.focus({preventScroll:true})}});new ResizeObserver(()=>{if(el('board-frame').classList.contains('enlarged')&&!document.querySelector('[data-act=zoom]').offsetWidth)setZoom(false)}).observe(document.querySelector('.plate'));// A history entry whose language query changed may emit only popstate.
function syncRoute(){if(renderedRoute!==location.hash)route()}
window.addEventListener('popstate',syncRoute);
window.addEventListener('hashchange',syncRoute);
route();
