/* CNY per base robot. The joint breakdown replaces the two assembly rows. */
const G1Cost = (() => {
  Object.assign(window.ATLAS_EN,{'G1 成本热力图':'G1 cost heatmap','G1 整机图默认显示基础版成本，可随时切换到部件定位。编号按已识别金额占 41,574 元的比例分档，灰色表示未单独估价。点编号查看成本和依据。':'The G1 drawing opens in base-model cost mode. Switch to Part locations at any time. Colors represent each identified share of CNY 41,574. Grey means no separate estimate. Select a number for cost and sources.'});
  window.ATLAS_DATA.sources.G1_LAUNCH={"title": "发布时售价", "url": "https://www.unitree.com/operate/g1/", "publisher": "宇树科技", "locator": "G1"};
  window.ATLAS_DATA.sources.G1_PROSPECTUS_213={"title": "宇树招股书 · 第 213 页", "url": "https://static.cninfo.com.cn/finalpage/2026-08-14/1225472621.PDF#page=213", "publisher": "宇树科技", "locator": "PDF p. 213"};
  const report='https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf';
  const ref = (page,label,en) => '<a target="_blank" rel="noopener noreferrer" href="'+report+'#page='+page+'">'+t(label,en)+'</a>';
  function t(zh,en){window.ATLAS_EN[zh]=en;return esc(zh)}
  const money = n=>n.toLocaleString('en-US');
  const joints=[
    ['14','行星减速器','Planetary gearing',300,400],
    ['15','电机','Motor',200,300],['16','编码器','Encoder',200,300],
    ['R1','关节结构与辅材','Joint structure and consumables',150,200],
    ['17','驱动板','Drive board',150,300]
  ];
  const items=[
    ['10','电池包','Battery pack',2000],
    ['12','配电单元','Power distribution unit',500],['12','直流变换','DC/DC conversion',480],['12','其余电源控制','Other power control',200],
    ['20','电容缓冲','Capacitor buffer',30],['20','XT30 线束','XT30 harness',90],['20','线束端子','Harness terminals',150],
    ['02','D435i','D435i',1869],['01','MID-360','MID-360',3840],
    ['03','主处理器','Main processor',380],['03','8 GB 运行内存','8 GB working memory',75],['06','64 GB 闪存','64 GB flash',60],
    ['R2','主控板其他','Other mainboard items',900],['18','整机结构件','Body structures',2000],['18','外壳','Outer shell',500],['R3','整机其余','Other robot hardware',1000]
  ];
  const small=14, large=9;
  const lines=[...items,...joints.map(([p,z,e,a,b])=>[p,z,e,a*small+b*large])];
  const amount=p=>lines.filter(row=>row[0]===p).reduce((s,row)=>s+row[3],0);
  const total=lines.reduce((s,row)=>s+row[3],0);
  const residual=amount('R1')+amount('R2')+amount('R3');
  const share=n=>(100*n/total).toFixed(2)+'%';
  const levels=['#8BB59E','#B3C18B','#DFC18B','#DA9571','#BD6151'];
  const color=p=>amount(p)?levels[[1,3,8,15].filter(limit=>100*amount(p)/total>=limit).length]:'#D4D6D2';
  const scope={'03':['已识别两项','Two priced items'],'10':['整包','Whole pack'],'14':['仅减速器','Gearing only'],'17':['驱动板','Drive board'],'18':['整机表两项','Two body items']};
  function basis(p){return scope[p]?t(...scope[p]):''}
  function status(p){return p==='11'?t('随 10 整包','Included in pack 10'):p==='13'?t('基础版未配主动手','Active hand not fitted'):t('未单列','Not separately costed')}
  const rowCopy=[
    ['基础版样机使用 MID-360，估价覆盖整颗雷达；发射、接收与惯性器件未拆价。','The estimate covers the whole MID-360 on the base sample. Transmitter, receiver and IMU costs are not separately available.'],
    ['整颗 D435i 深度相机计价，包含内部深度模组、处理器与镜头。','The whole D435i is priced, including the depth module, processor and optics.'],
    ['主处理器 380 元，8 GB 内存合计 75 元。整张主板估算 1,415 元，另有 60 元归 06、900 元未拆。','Processor CNY 380 and 8 GB RAM CNY 75. The CNY 1,415 board also includes CNY 60 in item 06 and CNY 900 unallocated.'],
    ['接口板与贴片费用未单列。主控板其他 900 元的具体归属待核。','The interface board and assembly have no separate estimate. The CNY 900 mainboard remainder is unallocated.'],
    ['拆机见主控散热件，风扇、散热片与均热件未分别定价。','Mainboard cooling is visible in the teardown. Fan and heat-spreader prices are not itemized.'],
    ['基础版 64 GB 持久存储计在本项。8 GB 工作内存计入 03。','The 64 GB flash is assigned here. Working memory belongs to item 03.'],
    ['运控计算硬件未单独定价。主处理器已计入 03。','Motion-control computing has no separate estimate. The main processor is counted in 03.'],
    ['关节通信板和收发芯片的独立成本待核。','The costs of the joint communication board and transceiver are unresolved.'],
    ['本体 IMU 未单列；雷达和相机内置 IMU 随各自模组计价。','The body IMU is unpriced. Sensor-internal IMUs are included with their respective modules.'],
    ['中邮按整包估算。电芯、管理板与包壳均未拆价。','The estimate covers the pack. Cells, BMS and enclosure are not separately priced.'],
    ['电芯已计入 10 号的 2,000 元。13 串描述电气连接，单颗采购价待核。','Cells are included in item 10 at CNY 2,000. Thirteen in series describes the electrical layout. Individual cell prices are unknown.'],
    ['配电单元 500 元，直流变换 480 元，其余电源控制 200 元。','Power distribution CNY 500, DC/DC conversion CNY 480 and other power control CNY 200.'],
    ['基础版配固定手指。Dex3-1、因时与强脑主动手是 EDU 选件。','The base sample has fixed fingers. Dex3-1, Inspire and BrainCo active hands are EDU options.'],
    ['金额覆盖 23 套关节中的行星减速器。轴承未单独估价。','This covers planetary gearing in 23 joints. Bearings have no separate estimate.'],
    ['小关节电机 200 元/套，大关节电机 300 元/套，分别计 14 与 9 套。','Motor allowance is CNY 200 per small joint and 300 per large joint, across 14 and 9 assemblies.'],
    ['小关节编码部分 200 元/套，大关节 300 元/套。双编码器按一套关节计。','Encoder allowance is CNY 200 per small joint and 300 per large joint. A dual-encoder assembly is counted once.'],
    ['小关节驱动板 150 元/套，大关节 300 元/套。控制和功率芯片未拆价。','Drive boards are CNY 150 per small joint and 300 per large joint. Control and power ICs are not itemized.'],
    ['整机结构件 2,000 元、外壳 500 元。关节内部的结构与辅材另列 3,900 元。','Body structures are CNY 2,000 and the outer shell CNY 500. Joint structures and consumables remain separate at CNY 3,900.'],
    ['可识别本体散热件；风扇、均热件的独立成本待核。','Body cooling components are documented. Fans and heat spreaders have no separate estimate.'],
    ['电容缓冲 30 元、XT30 线束 90 元、端子 150 元，均为单机分项。','Capacitor buffer CNY 30, XT30 harness CNY 90 and terminals CNY 150, each per robot.']
  ];
  function note(z,e){return '<p>'+t(z,e)+'</p>'}
  function detailList(rows){return '<dl class="bom-breakdown">'+rows.map(([z,e,v])=>'<div><dt>'+t(z,e)+'</dt><dd>'+money(v)+'</dd></div>').join('')+'</dl>'}
  function fold(key,z,e,body){return '<details class="bom-fold" data-cap-open="bom-'+key+'"><summary>'+t(z,e)+'</summary>'+body+'</details>'}
  function costSource(p){return (['14','15','16','17'].includes(p)?ref(11,'中邮图表 4 · 关节','China Post · joint breakdown')+' · ':'')+ref(12,'中邮图表 6 · 整机 BOM','China Post · robot BOM')}
  function jointTable(){return '<table class="bom-joints"><thead><tr><th>'+t('关节构成','Joint components')+'</th><th>'+t('小 · 元/套','Small · CNY/unit')+'</th><th>'+t('大 · 元/套','Large · CNY/unit')+'</th><th>'+t('全机 · 元','Robot · CNY')+'</th></tr></thead><tbody>'+joints.map(([id,z,e,a,b])=>'<tr><th>'+t(z,e)+'</th><td>'+a+'</td><td>'+b+'</td><td>'+money(amount(id))+'</td></tr>').join('')+'</tbody></table>'+note('14 套小关节 × 1,000 元，加 9 套大关节 × 1,500 元，合计 27,500 元。','14 small joints at CNY 1,000 and 9 large joints at CNY 1,500 total CNY 27,500.')+ref(11,'查看图表 4','Open Fig. 4')}
  function inline(p){const v=amount(p);return v?'¥'+money(v)+' · '+share(v)+(scope[p]?' · '+basis(p):''):status(p)}
  function table(){return '<table class="bom-table"><thead><tr><th>'+t('编号／部件','No. / component')+'</th><th>'+t('元/台','CNY/robot')+'</th><th>'+t('占比','Share')+'</th></tr></thead><tbody>'+idsFor('g1').map(p=>'<tr><th><a data-bom-part="'+p+'" href="#/g1/'+p+'"><b>'+p+'</b> '+esc(parts[p])+'</a></th><td>'+(amount(p)?money(amount(p))+(scope[p]?'<small>'+basis(p)+'</small>':''):status(p))+'</td><td>'+(amount(p)?share(amount(p)):'—')+'</td></tr>').join('')+'</tbody></table>'+detailList([['关节结构与辅材','Joint structure and consumables',amount('R1')],['主控板其他','Other mainboard items',amount('R2')],['整机其余','Other robot hardware',amount('R3')]])+note('按编号归类 35,774 元＋未细分 5,800 元＝41,574 元，差额 0 元。','Allocated CNY 35,774 + unallocated CNY 5,800 = CNY 41,574. Difference: zero.')+costSource('14')}
  const official='<a href="https://www.unitree.com/cn/g1/" target="_blank" rel="noopener noreferrer">'+ 'Unitree G1 ↗</a>';
  function lead(title,description,metrics,byline){
    const values=metrics.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value)+'</dd></div>').join('');
    return '<div class="bom-lead"><h2>'+esc(title)+'</h2><p>'+esc(description)+'</p><dl class="bom-key">'+values+'</dl><p class="bom-by">'+esc(byline)+'</p></div>';
  }
  function overview(){
    const metrics=[
    ['中国大陆官网起售价','China list price from','¥85,000'],['单台硬件 BOM 估算','Estimated hardware BOM','¥'+money(total)],['基础版毛利率估算','Estimated base-model gross margin','40.7%']
    ].map(([z,e,v])=>[t(z,e),v]);
    return '<div class="bom-overview">'+lead(t('宇树 G1 基础版','Unitree G1 base model'),t('小型人形机器人。双腿、双臂和腰部共有 23 个自由度，基础版样机配固定手指。','A compact humanoid with 23 degrees of freedom across the legs, arms and waist. The base sample has fixed fingers.'),metrics,t('售价核对 2026-12-08 · 成本与毛利估算：中邮证券，2026-03-30','Price checked 8 Dec 2026 · Cost and margin estimates: China Post Securities, 30 Mar 2026'))+
    note('高 1.32 m · 含电池约 35 kg · 23 个自由度','Height 1.32 m · about 35 kg with battery · 23 DoF')+
    note('单臂最大负载约 2 kg · 膝部峰值扭矩 90 N·m · 标称续航约 2 小时','Max arm load about 2 kg · peak knee torque 90 N·m · rated runtime about 2 h')+
    fold('ability','能力与工况','Capabilities and conditions',note('每条腿 6 轴、每臂 5 轴、腰部 1 轴。负载随手臂姿态变化，中邮列续航约 1–2 小时，取决于动作和负载。','Six axes per leg, five per arm and one at the waist. Arm load varies with posture. The report gives about 1–2 hours depending on movement and load.')+official)+
    fold('finance','售价和毛利怎么算','Pricing and estimated margin',note('中国大陆官网为 8.5 万元起；2024 年发布价为 9.9 万元起。中邮第 9 页配置表列 9.9 万元，第 13 页测算采用含税售价 8.5 万元。','The mainland list price starts at CNY 85,000. The 2024 launch price was CNY 99,000. The report lists 99,000 on p. 9 and assumes 85,000 including tax on p. 13.')+note('按中邮假设，售价不含税约 75,200 元。硬件 41,574 元加加工费 3,000 元，营业成本约 44,574 元。1 − 44,574 ÷ 75,200 ≈ 40.7%。加工费只用于毛利测算。','Estimated net sales price is CNY 75,200. Hardware of 41,574 plus assumed processing of 3,000 gives COGS of 44,574. Gross margin ≈ 1 − 44,574 / 75,200 = 40.7%. Processing is outside the hardware BOM.')+note('图表 7 列营业成本约 4.46 万元，同页正文写 3.73 万元。这里采用能与硬件、加工费及毛利率核对的表格值。宇树披露的 2025 年人形机器人业务毛利率为 63.18%，覆盖多款产品。','Fig. 7 gives COGS of about CNY 44,600; the accompanying text gives 37,300. The table reconciles with hardware, processing and margin. Unitree reported 63.18% for its entire humanoid business in FY2025.')+official+' · '+sourceLinks(['G1_LAUNCH'])+' · '+ref(13,'中邮图表 7','China Post Fig. 7')+' · '+sourceLinks(['G1_PROSPECTUS_213']))+
    fold('edu','查看 G1 EDU 差异','Compare G1 EDU configurations',note('EDU 按配置提供 23–43 个自由度，可选扩展算力、腕部和主动手。中邮列套餐售价 16.9万–30.9 万元。','Depending on configuration, EDU has 23–43 DoF with optional computing, wrists and active hands. The report lists packages at CNY 169,000–309,000.')+note('中邮估算 EDU 标准版、进阶版、旗舰 C 的硬件分别为 5.16 万、5.86 万、8.70 万元。逐档增加约 1.00 万、0.70 万、2.84 万元，差额对应整套升级。','Estimated EDU hardware: Standard CNY 51,600, Advanced 58,600 and Flagship C 87,000. Successive increments of about 10,000, 7,000 and 28,400 refer to whole package upgrades.')+ref(9,'配置表','Configuration table')+' · '+ref(13,'分版本测算','Estimates by edition')+' · <a href="#/g1/13">13 '+esc(parts['13'])+'</a>')+
    '<h3>'+t('这台 G1 的硬件成本','Hardware cost of this G1')+'</h3>'+note('23 套关节约 27,500 元，占硬件成本 66.15%。其中减速器约 7,800 元，电机和编码器各约 5,500 元。','The 23 joint assemblies total about CNY 27,500 (66.15%). Gearing accounts for 7,800; motors and encoders each account for 5,500.')+note('20 个编号中已归入 35,774 元（86.05%），其余 5,800 元保留在三笔未拆项。','CNY 35,774 (86.05%) is allocated across the 20 categories. Three unallocated items account for the remaining 5,800.')+
    fold('ledger','展开 20 项单机成本','View all 20 component costs',table())+fold('joints','关节成本按规格拆分','Joint costs by size',jointTable())+
    '<div class="actionbar"><a href="#/g1/13?node=accessories">附件与配置</a><button data-act="division">查看自研与外购分工</button><button data-act="sources">资料索引</button></div></div>'}


  const exceptions={
    mid360:['整颗雷达约 3,840 元，占整机硬件 9.24%，已计入 01。','Whole lidar: about CNY 3,840, or 9.24% of hardware, counted in 01.'],
    'mid-imu':['惯性芯片随 MID-360 计价。整颗雷达约 3,840 元，芯片单价未拆。','The IMU is included with the CNY 3,840 MID-360. The chip is not separately costed.'],
    'mid-emitter':['905 nm 是发射波长。报告未给发射器单价。','905 nm is the emission wavelength. The emitter has no separate estimate.'],
    'c01-dn2dro':['演出机配置，JT128 的成本待核。','Performance configuration. The JT128 cost is unverified.'],
    d435i:['整颗相机约 1,869 元，占整机硬件 4.50%，已计入 02。','Whole camera: about CNY 1,869, or 4.50% of hardware, counted in 02.'],
    'c03-rxo8sg':['主处理器约 380 元/台，计入 03。中邮成本表简写 3588，拆解正文列 RK3588S。','Main processor: about CNY 380 per robot, in 03. The cost table says 3588; the teardown text specifies RK3588S.'],
    'c03-wpaju':['两颗各 4 GB，合计约 75 元/台。原表未单列单颗采购价。','Two 4 GB packages cost about CNY 75 combined per robot. Individual purchase prices were not itemized.'],
    'c03-1ilo9l1':['64 GB 闪存约 60 元，已归 06。','The 64 GB flash is about CNY 60, counted in 06.'],
    'c06-eemcqp':['整颗 64 GB 闪存约 60 元，内部 NAND 未拆价。','The 64 GB flash package is about CNY 60. Internal NAND is not separately priced.'],
    'c14-wawk3l':['小关节行星减速器约 300 元/套，大关节对应约 400 元/套。','About CNY 300 for the small-joint gearing; the large-joint equivalent is about CNY 400.'],
    'c14-ak3klw':['中邮未对轴承单独估价。14 号金额只覆盖行星减速器。','The bearing has no separate estimate. Item 14 prices only planetary gearing.'],
    'c17-15hmyob':['这类小关节驱动板约 150 元/套，大关节板约 300 元/套。','This small-joint drive board is about CNY 150 per assembly; a large-joint board about CNY 300.'],
    sensor:['已定价的相机与雷达共 5,709 元，音频未单列。','Camera and lidar total CNY 5,709. Audio is not itemized.'],
    compute:['主板 1,415 元，含处理器 380、内存 75、闪存 60、其余 900 元。','The CNY 1,415 mainboard comprises processor 380, RAM 75, flash 60 and other items 900.'],
    power:['电池包及电源管理共 3,180 元，电芯随包。','Pack and power management total CNY 3,180, including the cells.'],
    joint:['基础版全机 23 套关节合计约 27,500 元；小关节约 1,000 元/套，大关节约 1,500 元/套。','All 23 joint assemblies in one base robot total about CNY 27,500. Small joints are 1,000 each and large joints 1,500 each.'],
    motion:['运控系统成本未单列。','Motion-control hardware is not separately costed.'],
    body:['已识别的整机结构和外壳合计 2,500 元，线束系统 270 元。','Identified body structures and shell total CNY 2,500; the harness system is CNY 270.'],
    hand:rowCopy[12],audio:['音频交互器件未单列成本。','Audio devices have no individual cost estimate.']
  };
  const baseNodes={'c10-129g9kk':'10','c12-3tkq8l':'12','c15-db85oz':'15','c16-zrvavb':'16','c18-w5gcma':'18','c20-1xkx1ws':'20'};
  const eduNodes=new Set(['dex3','revo2','c13-1y3x0nj','finger-drive','finger-link','tactile','c03-1kfstux']);
  const rowItems={mid360: 'MID-360',d435i:'D435i','c03-rxo8sg':'主处理器','c03-wpaju':'8 GB 运行内存','c06-eemcqp':'64 GB 闪存','c10-129g9kk':'电池包'};
  function rowPrice(m,n,cfg){
    if(m!=='g1'||!rowItems[n.id]||cfg&&cfg!=='G1 基础版')return '';
    const value=items.find(row=>row[1]===rowItems[n.id])[3];
    return '<small class="bom-row-price">'+t('基础版估算 · 每台 ¥'+money(value),'Base estimate · CNY '+money(value)+' per robot')+'</small>';
  }
  function part(m,n,cfg){
    if(m!=='g1'||!n||n.display==='procurement'||n.display==='evidence')return '';
    const p=n.p, numbered=n.id==='p'+p;
    const other=cfg&&!['G1 基础版','基础版'].includes(cfg);
    const edu=eduNodes.has(n.id)||/EDU/i.test(cfg||'');
    const excluded=edu||other;
    let copy;
    if(excluded)copy=edu?['EDU 套餐另行估算，基础版 BOM 不含这些升级。','EDU package costs are assessed separately; base-model costs exclude these upgrades.']:['该配置未核到单独成本表。','No separate cost table has been verified for this configuration.'];
    else if(numbered)copy=rowCopy[Number(p)-1];
    else if(exceptions[n.id])copy=exceptions[n.id];
    else if(baseNodes[n.id])copy=rowCopy[Number(baseNodes[n.id])-1];
    else if(['d4','d430','rgb','imu'].includes(n.id))copy=['随 D435i 整颗相机计价，内部件没有单独估价。','Included with the D435i camera; no separate component cost is available.'];
    else if(['monitor','c10-84hfeo'].includes(n.id))copy=rowCopy[9];
    else copy=['中邮未单列此项的独立成本。','China Post did not separately estimate this item.'];
    const pBreak=numbered&&!excluded?lines.filter(x=>x[0]===p).map(([,z,e,v])=>[z,e,v]):[];
    const sum=numbered&&!excluded?'<strong>'+inline(p)+'</strong>':'';
    return '<section class="bom-part" data-bom="'+esc(n.id)+'"><small>'+t(excluded||n.id==='c01-dn2dro'?'配置成本':'基础版单台成本估算',excluded||n.id==='c01-dn2dro'?'Configuration cost':'Estimated cost per base robot')+'</small>'+sum+note(...copy)+
      fold('source','看成本依据','Cost evidence',(pBreak.length?detailList(pBreak):'')+(n.id==='joint'?jointTable():'')+(edu?ref(13,'EDU 套餐测算','EDU package estimates'):costSource(p)))+'</section>';
  }
  const legendRows=[['低于 1%','Below 1%'],['1–<3%','1–<3%'],['3–<8%','3–<8%'],['8–<15%','8–<15%'],['≥15%','≥15%']];
  function legend(){return '<div class="bom-legend">'+legendRows.map(([z,e],i)=>'<span><i style="background:'+levels[i]+'"></i>'+t(z,e)+'</span>').join('')+'<span><i class="unpriced"></i>'+t('未拆','Unpriced')+'</span><span><i class="bundled"></i>'+t('随包','Bundled')+'</span><span><i class="absent"></i>'+t('未配','Not fitted')+'</span></div><small>'+t('编号按单项成本占比分档。机身颜色标出功能区域：砖红标关节，浅沙色标肢段。14–17 号关节部件合占 '+share(['14','15','16','17'].reduce((sum,p)=>sum+amount(p),0))+'，全身合计一次。','Number colors show individual cost shares. Brick red marks joints and sand marks limb shells. Items 14–17 across all joints account for '+share(['14','15','16','17'].reduce((sum,p)=>sum+amount(p),0))+', counted once.')+' '+t('已归类 86.05%。','86.05% allocated.')+'</small>'}
  // The base illustration owns the closed shells and their gradients. Its plain
  // and optical views share the same geometry as the cost view.
  const regions={'01':'head','02':'head','03':'compute','06':'compute','10':'power','12':'power',
    '14':'joints','15':'joints','16':'joints','17':'joints','18':'shell'};
  function drawHeat(){
    const board=el('board'),robot=board.querySelector('.robot'),compact=el('compact');
    robot.classList.add('bom-overlay');
    robot.dataset.artBase=robot.getAttribute('src').split('#')[0];
    robot.setAttribute('src',robot.dataset.artBase+'#heat');
    for(const control of [...board.querySelectorAll('.group-row[data-part]'),...compact.querySelectorAll('[data-part]')]){
      const p=control.dataset.part,n=amount(p),label=control.querySelector('.num')||control;
      label.classList.add('bom-chip');label.style.setProperty('--bom-color',color(p));
      if(p==='13')label.classList.add('absent');if(p==='11')label.classList.add('bundled');
      if(scope[p]&&['03','14','17','18'].includes(p))label.classList.add('partial');
      const z=p+' '+parts[p]+' · '+(n?'¥'+money(n)+' · '+share(n)+(scope[p]?' · '+scope[p][0]:''):p==='11'?'随 10 整包':p==='13'?'主动手未配':'未单列');
      const e=p+' '+(window.ATLAS_EN[parts[p]]||p)+' · '+(n?'CNY '+money(n)+' · '+share(n)+(scope[p]?' · '+scope[p][1]:''):p==='11'?'Included in pack 10':p==='13'?'Active hand not fitted':'Not itemized');
      t(z,e);control.title=z;control.setAttribute('aria-label',z);
    }
  }
  // A fresh atlas opens in cost mode. The reader's choice follows the global drawing.
  let heatEnabled=true;
  function mapAddress(heat){
    const [path,query]=location.hash.split('?');
    const params=new URLSearchParams(query);
    params.set('map',heat?'heat':'location');
    return hashFor(path,params);
  }
  function toolsForMap(){
    const choices=[[true,'成本热力图','Cost map'],[false,'部件定位','Part locations']];
    return '<div class="bom-switch"><strong>'+t('G1 基础版 · 单台硬件成本占比','G1 base model · hardware cost share')+'</strong><div>'+choices.map(([heat,z,e])=>
      '<a class="bom-choice" data-map-mode="'+(heat?'heat':'location')+'" aria-pressed="'+(heatEnabled===heat)+'" href="'+esc(mapAddress(heat))+'">'+t(z,e)+'</a>').join('')+'</div></div>';
  }
  function paintMap(){
    const hasGlobalDrawing=current.m==='g1'&&!el('board').hidden;
    el('bom-tools').innerHTML=hasGlobalDrawing?toolsForMap():'';
    el('bom-legend').innerHTML=hasGlobalDrawing&&heatEnabled?legend():'';
    if(hasGlobalDrawing&&heatEnabled)drawHeat();
  }
  document.addEventListener('click',event=>{
    const choice=event.target.closest('[data-map-mode]');
    if(!choice||event.defaultPrevented||event.button!==0||event.ctrlKey||event.shiftKey||event.altKey||event.metaKey)return;
    event.preventDefault();
    heatEnabled=choice.dataset.mapMode==='heat';
    history.replaceState(history.state,'',mapAddress(heatEnabled));
    renderedRoute=location.hash;
    EvidenceReading.syncAddress();
    const compactOpen=el('compact').querySelector('details')?.open;
    draw();
    if(compactOpen===false)el('compact').querySelector('details').open=false;
    paintMap();
    el('bom-tools').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  });
  const narrow=matchMedia('(max-width:780px)');
  function placeLead(){
    const overview=document.querySelector('.bom-overview'), box=el('bom-mobile-intro');
    if(!overview){box.replaceChildren();return}
    const lead=overview.querySelector('.bom-lead')||box.firstElementChild;
    if(!lead)return;
    if(narrow.matches)box.replaceChildren(lead);else if(lead.parentNode!==overview)overview.prepend(lead);
  }
  narrow.addEventListener('change',placeLead);
  function highlight(e){
    const btn=e.target.closest?.('[data-part],[data-bom-part]');
    const p=btn?.dataset.part||btn?.dataset.bomPart;
    const overlay=document.querySelector('.bom-overlay');
    if(!overlay)return;
    const view=regions[p]?'heat-'+regions[p]:'heat';
    if(overlay.dataset.heatView===view)return;
    overlay.dataset.heatView=view;
    overlay.setAttribute('src',overlay.dataset.artBase+'#'+view);
  }
  document.addEventListener('pointerover',highlight);
  document.addEventListener('focusin',highlight);
  document.addEventListener('focusout',e=>highlight({target:e.relatedTarget||document.body}));
  function mount(){
    el('bom-mobile-intro').replaceChildren();
    placeLead();
    const isOverview=current.m==='g1'&&current.directory;
    document.body.classList.toggle('g1-cost-overview',isOverview);
    if(current.m==='g1'){
      const requested=new URLSearchParams(location.hash.split('?')[1]).get('map');
      if(requested==='location'||requested==='heat')heatEnabled=requested==='heat';
    }
    paintMap();
    if(isOverview){
      el('variant').textContent='基础版 · 23 个自由度';
      window.ATLAS_EN['基础版 · 23 个自由度']='Base model · 23 DoF';
    }
  }
  document.addEventListener('click',e=>{
    if(!current.directory||current.m!=='g1')return;
    const ctl=e.target.closest('[data-bom-part],#board [data-part],#compact [data-part]');
    if(!ctl)return;
    const target=ctl.hasAttribute('data-bom-part')?'[data-bom-part="'+ctl.dataset.bomPart+'"]':(ctl.closest('#compact')?'#compact ':'#board .group-row')+'[data-part="'+ctl.dataset.part+'"]';
    history.replaceState({...history.state,bomReturn:{target,y:scrollY}},'');
  },true);
  function restoreFocus(){
    if(current.directory&&current.m==='g1'&&history.state?.bomReturn){
      const {target,y}=history.state.bomReturn;
      const ctrl=document.querySelector(target);
      if(ctrl?.getClientRects().length){ctrl.focus({preventScroll:true});scrollTo(0,y)}
    }else if(!current.directory&&document.activeElement===document.body&&matchMedia('(max-width:780px)').matches){
      // A click from the overview ledger lands on the detail heading.
      if(pendingLedger){const h=el('detail').querySelector('h2');if(h){h.tabIndex=-1;h.focus();h.scrollIntoView({block:'start'})}}
    }
    pendingLedger=false;
  }
  let pendingLedger=false;
  document.addEventListener('click',e=>{if(e.target.closest('[data-bom-part]'))pendingLedger=true},true);
  return {lead,fold,overview,part,rowPrice,mount,restoreFocus,amount,total,residual,table};
})();
