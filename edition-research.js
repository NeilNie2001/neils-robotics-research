/* Configuration-specific statements. Keep component specifications, factory options and samples distinct. */
const EditionResearch = (() => {
  const records = window.ATLAS_DATA.records;
  const ultra = 'Ultra 旗舰版', refreshed = '旗舰焕新版', edu = 'EDU', industrial = '工业版';
  const flagships = [ultra, refreshed], x2All = [...flagships, edu];
  const goAll = ['Go2 AIR','Go2 PRO','Go2 X','Go2 EDU'];
  const lab = '宾大 X30 Pro 样机', controller = '选装智能控制器';
  function t(zh,en) { window.ATLAS_EN[zh]=en; return zh; }
  function original(m,p,label) {return capabilityParts[p].models[m].find(row=>row.config===label);}
  function summary(m,p,eds,text,refs) {
    for (const v of records[m][p].variants) if(eds.includes(v.label)) {
      v.summary=text; v.refs=[...new Set([...refs,...v.refs])];
    }
  }
  function add(m,p,eds,config,values,note,sources,node) {
    const row={editions:eds,config,values,notes:[note],sources};
    if(node)row.node=node;
    capabilityParts[p].models[m].push(row);
  }
  function detail(m,p,i,text,refs,replace=false) {
    const item=records[m][p].items[i];
    if(replace)item.detail=text;
    else {
      const previous=item.detail;
      item.detail=t(previous+' '+text,(window.ATLAS_EN[previous]||'')+' '+window.ATLAS_EN[text]);
    }
    item.refs=[...new Set([...refs,...item.refs])];
  }
  for(const [p,part] of [['01',t('胸前激光雷达','Chest lidar')],['02',t('前向 RGB-D 模组','Front RGB-D module')]]){
    const absence=t(part+'原厂未配，后装件以交付清单为准。',window.ATLAS_EN[part]+' is absent from the factory EDU configuration. Check delivery records for retrofits.');
    add('x2',p,[edu],t('EDU · 原厂配置','EDU · factory equipment'),[t('原配未装','Not fitted as standard'),t('不适用（原配）','Not applicable to factory equipment')],absence,['XS','XT']);
  }
  add('x2','07',[edu],t('EDU · 运控主机','EDU · motion computer'),['RK3588 · PC1',t('无内置 PC2、PC3','No onboard PC2 or PC3')],t('EDU 标配一套 PC1，开发计算需外接。','EDU ships with PC1 only. Development computing requires an external system.'),['XC','XT']);
  original('x2','05',refreshed).config=t('开发诊断资料 · 风扇状态','Developer diagnostics · fan status');
  const imu=original('x2','09','胸、胯各一只');
  delete imu.editions;
  imu.config=t('X2 手册 · 胸、胯独立 IMU','X2 manual · independent chest and hip IMUs');
  const imuNote=t('X2 手册列胸、胯各一只 FSS-IMU16460-DM，最高可配置至 1 kHz。SDK 的两路状态话题均为 500 Hz；各销售配置的实装料号与数量待核。','The X2 manual lists one FSS-IMU16460-DM at the chest and one at the hip, configurable up to 1 kHz. Both SDK state topics run at 500 Hz. Installed models and quantities remain unverified by sales edition.');
  imu.notes.unshift(imuNote);
  summary('x2','09',x2All,t('独立惯导见 X2 手册，当前配置的装机型号、数量及供应关系待核。','Independent IMUs are documented for the X2. The model, quantity and supplier for this edition remain unverified.'),['XS','R106']);
  for(const v of records.x2['09'].variants) {v.division='此配置未核实';v.work='';v.gap='';v.boundary=v.summary;v.workRefs=[];}
  detail('x2','09',0,imuNote,['XS','R106']);
  const power=t('外设插座额定输出为 12 V/3 A 和 48 V/5 A，内部功率器件与线束供方待核。','External sockets are rated at 12 V/3 A and 48 V/5 A. Internal power components and harness suppliers remain unverified.');
  for(const p of ['12','20'])summary('x2',p,x2All,power,['X2_EXT']);
  const environment=t('整机工作环境为 −10 至 40 ℃。具体风道和风扇实装待核；大腿风扇故障属于诊断字段。','The robot is rated for −10 to 40 °C. Its ducting and installed fans remain unverified by edition. Thigh fan faults are diagnostic fields.');
  summary('x2','19',x2All,environment,['XT','X2_DIAG']);
  // The edition row describes ambient temperature; the diagnostic node stays manual-level.
  const heat=original('x2','19',refreshed);
  for(const e of x2All)editionCapabilityViews.x2['19'][refreshed][e].node=null;
  heat.config=t('X2 诊断及系列环境规格','X2 diagnostics and series environmental rating');
  editionCapabilityViews.x2['19'][heat.config]=editionCapabilityViews.x2['19'][refreshed];
  const hand=original('x2','13','OmniHand 灵动款 / 触觉款 · 型号规格');
  const optional=t('两款旗舰支持选配 OmniHand 灵动款／灵动触觉款 2025。每手 10 主动、16 总自由度；混合力控下五指稳定抓握 2 kg，按交付手型核对。','Both flagships support the optional OmniHand 2025 dexterous or tactile hand. Each has 10 active and 16 total degrees of freedom; stable five-finger grasp is 2 kg under hybrid force control. Verify the delivered hand.');
  add('x2','13',flagships,t('双旗舰 · 选配 OmniHand 2025 时','Both flagships · when fitted with OmniHand 2025'),hand.values,optional,['X2_END','X2_HANDSPEC','HANDPDF'],hand.node);
  summary('x2','13',flagships,optional,['X2_END','X2_HANDSPEC']);
  summary('x2','13',[edu],t('EDU 未开放 AimDK §5.1.8 所述末端接口。第三方改装须单独核实。','EDU does not support the end-effector interface in AimDK §5.1.8. Third-party modifications require separate evidence.'),['X2_END']);
  const eduEnd=records.x2['13'].variants.find(v=>v.label===edu);
  add('x2','13',[edu],t('EDU · 末端控制接口','EDU · end-effector interface'),
    [t('手册所述接口未开放','Documented interface unavailable'),t('第三方改装与负载待核','Third-party retrofits and payloads unverified')],
    eduEnd.summary,['X2_END']);
  const torque=t('系列参数表列关节峰值扭矩 120 N·m，未指定轴位。','The series table lists 120 N·m peak joint torque without naming the axis.');
  add('x2','15',[ultra,edu],t('Ultra／EDU · 系列参数','Ultra / EDU · series rating'),[t('轴位未列','Axis unspecified'),t('未披露','Undisclosed'),'120 N·m'],torque,['XT']);
  summary('x2','15',[ultra,edu],torque,['XT']);
  const reach=t('单臂展 558 mm 不含末端。单臂特定姿态最大 3 kg，全空间 ≤1 kg，均不含末端。','Single-arm reach is 558 mm without tooling. Payload is up to 3 kg in a specified pose and ≤1 kg throughout the workspace, excluding tooling.');
  for(const [e,weight,axes] of [[ultra,'39 kg',30],[edu,t('约 33 kg（AimDK）／35 kg（后续产品册）','About 33 kg (AimDK) / 35 kg (later brochure)'),29]]) {
    const label=t(e+' · 机身与负载',(e===edu?'EDU':'Ultra')+' · body and payload');
    add('x2','18',[e],label,[weight,t(axes+' 主动自由度 · 臂展 558 mm',axes+' active DoF · arm reach 558 mm'),t('特定姿态 3 kg；全空间 ≤1 kg','3 kg in specified pose; ≤1 kg throughout workspace')],reach,e===edu?['XT','X2_BROCHURE']:['XT']);
  }
  const camera=t('原厂图标出头部双目 RGB 与鱼眼、前腰和背部各一处 RGB-D。工业批次的相机料号和测距工况待核。','The industrial diagram labels head stereo RGB and fisheye cameras, with one RGB-D unit at the front waist and one at the rear. Camera models and ranging conditions remain unverified for industrial batches.');
  const cameras=original('s2','02',industrial);
  cameras.values[0]=t('头部双目与鱼眼；前腰、背部 RGB-D','Head stereo and fisheye; front-waist and rear RGB-D');
  cameras.notes.unshift(camera); summary('s2','02',[industrial],camera,['S2_MAP','SI']);
  const sockets=t('原厂工业部位图标出背部千兆网口、USB 3.0 和快充口。多口并发吞吐、内部线规及供应商待核。','The industrial diagram labels rear Gigabit Ethernet, USB 3.0 and fast charging. Concurrent throughput, internal wire gauge and suppliers remain unverified.');
  const port=original('s2','04','背部接口');
  port.sources=[...new Set(['S2_MAP',...port.sources])];
  Object.assign(editionCapabilityViews.s2['04']['背部接口'][industrial],{values:[t('千兆网口 · USB 3.0','Gigabit Ethernet · USB 3.0'),t('并发吞吐待测','Concurrent throughput unmeasured')],notes:[sockets],sources:['S2_MAP']});
  const harness=original('s2','20','机身背部');
  harness.values[0]=t('背部千兆网口、USB 3.0、快充口','Rear Gigabit Ethernet, USB 3.0 and fast charging');harness.notes.unshift(sockets);
  for(const p of ['04','20'])summary('s2',p,[industrial],sockets,['S2_MAP']);
  add('s2','04',[edu],t('EDU · 开发电脑连接','EDU · development computer connection'),[t('以太网 · PC1 与 PC2','Ethernet · PC1 and PC2'),t('逐口制式待核','Individual port specifications unverified')],t('开发指南 §4.3 说明以太网连接方式。工业机的 USB 规格不作为 EDU 接口证据。','The development guide §4.3 documents Ethernet connectivity. The industrial USB specification does not establish the EDU specification.'),['S2_PC']);
  const maint=t('V1.0 产品手册要求检查风扇及通风孔。各版实装风道、风扇型号和温升阈值待核。','The V1.0 product manual calls for fan and vent checks. Installed ducting, fan models and thermal thresholds remain unverified by edition.');
  for(const p of ['05','19']) {summary('s2',p,[industrial,edu],maint,['S2_MAN']);detail('s2',p,0,maint,['S2_MAN']);original('s2',p,'维护手册').config=t('产品手册 · 风扇与通风孔检查','Product manual · fan and vent checks');}
  const log=t('EDU 探索者的视觉计算板可运行官方采集流程，要求 walker-s2-0001-1-1002-DAC-v0.6.15 或以上数采版本。持久介质的容量、型号与供方待核。','The EDU Explorer vision board supports the documented collection workflow with walker-s2-0001-1-1002-DAC-v0.6.15 or a later data-collection build. Storage capacity, model and supplier remain unverified.');
  const logrow=original('s2','06','开发配置');logrow.config=t('EDU 探索者 · 指定数采版本','EDU Explorer · specified collection build');logrow.values[1]=t('vision 板 · DAC-v0.6.15 或以上数采版','Vision board · DAC-v0.6.15 or later collection build');logrow.notes=[log];logrow.node='c06-1m8uzsg';
  summary('s2','06',[edu],log,['S2_LOG']); detail('s2','06',0,log,['S2_LOG']);
  add('s2','07',[edu],t('EDU · 开发软件环境','EDU · development software'),['Ubuntu + ROSA 2.0',t('软件框架；处理器型号待核','Software framework; processor model unverified')],t('EDU 产品页和开发 SDK 描述 ROSA 2.0。技能复用的公司披露单列。','The EDU hardware page and SDK document ROSA 2.0. Corporate skill-reuse disclosures are listed separately.'),['SE','S2_ROSA'],'c07-h122i');
  const dims=original('s2','18','V1.0 手册');
  const dimsVals=[t('70 kg · 臂展 177 cm（均不含灵巧手）','70 kg · arm span 177 cm (both excluding hands)'),t('单腿 6、腰 2、单臂 7、头 2 自由度','DoF: 6 per leg, 2 waist, 7 per arm, 2 head'),dims.values[2]];
  dims.values=dimsVals;dims.sources=[...new Set(['SE',...dims.sources])];editionCapabilityViews.s2['18'][dims.config][edu].values=dimsVals;
  const encoder=t('拆解团队依据磁体测试判断该样机采用绝对式磁编码。读角芯片已移除，感应技术、料号、分辨率和误差待核。','The teardown team inferred absolute magnetic encoding from a magnet test on this unit. The readout chip had been removed; sensing technology, part number, resolution and error remain unverified.');
  const enc=original('go2','16','拆机样本');enc.values[0]=t('绝对式磁编码（拆解者判断）','Absolute magnetic encoding (teardown inference)');enc.notes.unshift(encoder);
  const wire=t('宇树配置表在 AIR、PRO、X、EDU 四列均列出膝关节内走线。线材型号、持续载流及弯折寿命待核。','Unitree lists internal knee wiring for AIR, PRO, X and EDU. Cable part number, continuous current and flex life remain unverified.');
  add('go2','20',goAll,t('四版 · 原厂膝部走线','All four editions · factory knee wiring'),[t('膝关节内走线','Internal knee wiring'),t('弯折寿命待测','Flex life unmeasured')],wire,['GO']);
  summary('go2','20',goAll,wire,['GO']);
  const hip=original('go2','20','膝部样机');hip.config=t('单台拆机 · 髋部及腿内线缆','Teardown unit · hip and leg wiring');
  const hipNote=t('Simplexity 拆解中，髋部柔性线路用弹簧钢支撑并在导向槽中活动。另一拆解可见接头打胶和线束胶带固定。连接器原厂、系列及耐久待核。','In the Simplexity teardown, spring steel supports the flexible hip cable in a guide. A separate teardown shows glued connections and taped harnesses. Connector maker, series and durability remain unverified.');
  hip.notes.unshift(hipNote); detail('go2','20',0,hipNote,['GOJ','GOT'],true);
  const pins=t('选装控制器的 LAN1、LAN3、LAN4 配 12 V，LAN5、LAN6 配 24 V，另有独立 24 V 电源口。600 W 是对外总上限；逐线载流待核。','On the optional controller LAN1, LAN3 and LAN4 carry 12 V; LAN5 and LAN6 carry 24 V. A separate 24 V supply is provided. 600 W is the aggregate external limit; individual wire ratings are unverified.');
  add('x30','20',[controller],controller,[t('12 V／24 V 供电网口与独立 24 V 口','12 V / 24 V powered LAN and separate 24 V port'),t('逐线载流待核','Individual wire ratings unverified')],pins,['XI']);summary('x30','20',[controller],pins,['XI']);
  for(const [p,values,note] of [
    ['02',[t('前视 RTSP 视频流 · 640×480','Forward RTSP stream · 640×480'),t('深度距离待核','Depth range unverified')],t('宾大记录的是实验室样机的视频流输出；未给出感光器原生分辨率或深度指标。','Penn records the lab camera stream output. It does not specify native sensor resolution or a depth measurement.')],
    ['07',[t('ARM 运控主机','ARM motion computer'),t('步态与平衡控制','Gait and balance control')],t('宾大列 ARM 运控处理步态和平衡，未给这台主机的具体芯片或运行内存。','Penn identifies an ARM motion computer for gait and balance, without specifying its chip model or RAM.')],
    ['08',[t('UDP 运动指令','UDP motion commands'),t('样机状态上报频率待核','Lab unit reporting rate unverified')],t('宾大 X30 Pro 运控通过 UDP 接收命令；该样机的关节状态上报频率待核。','The Penn X30 Pro receives motion commands over UDP. Its joint-state reporting rate is unverified.')]
  ]){add('x30',p,[lab],lab,values,note,['XLab']);if(p!=='02')summary('x30',p,[lab],note,['XLab']);}
  hip.sources=[...new Set([...hip.sources,'GOT','GO'])];
  const logGap=t('机载存储的介质、容量与采购关系待核。','Onboard storage medium, capacity and procurement remain unverified.');
  const eduLog=records.s2['06'].variants.find(v=>v.label===edu);
  eduLog.gap=logGap;eduLog.boundary=logGap;
  detail('s2','02',0,camera,['S2_MAP']);
  detail('s2','04',0,sockets,['S2_MAP']);
  detail('s2','20',2,sockets,['S2_MAP']);
  for(const e of x2All){
    const view=editionCapabilityViews.x2['19'][heat.config][e];
    view.sources=[...new Set(['XT',...view.sources])];
  }
  const manual=t('开发文档，实装未逐版确认','Development documentation; installation unverified by edition');
  const service=t('产品手册维护要求，未逐版确认','Product manual maintenance guidance; edition unverified');
  const option=t('两款旗舰可选，按交付核对','Optional on either flagship; verify against the delivery');
  const scopes={
    x2:{'c09-1uy90ap':manual,'c20-foewva':manual,'c19-cvrty1':manual,'c05-1k26z1i':manual,'c13-xaupgs':option},
    s2:{'c05-1ybbi9c':service,'c19-187k107':service,'c06-1m8uzsg':t(PartLayout.collectionScope,'EDU Explorer · specified collection build')}
  };
  return {scopeLabel:(m,id)=>scopes[m]?.[id]};
})();
