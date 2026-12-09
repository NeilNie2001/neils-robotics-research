/* Model-specific placement. Public v1.1 node identities stay valid after grouping. */
const PartLayout = (() => {
  const inline = new Set(['camera-audio','speaker','charger','remote','lamp','voice','wireless','mid-emitter','finger-drive','finger-link','control-ic','gate','angle','monitor','l2-scan']);
  const d1 = 'c13-1mlw6g3';
  function arrange(m,nodes) {
    function group(id,title,parent,p,refs) {
      nodes.set(id,{id,title,parent,p,system:nodes.get(parent)?.system||id,refs});
    }
    group('accessories','附件与配置',null,'13',[m==='g1'?'DS_G1':'DS_GO2']);
    const place=(id,parent)=>{nodes.get(id).parent=parent;nodes.get(id).system=nodes.get(parent).system};
    place('charger','accessories');place('remote','accessories');
    if(m==='g1'){
      nodes.get('sensor').title='感知与交互';
      group('audio','音频交互','sensor','01',['DS_G1']);
      place('camera-audio','audio');place('speaker','audio');
    }else{
      group('following','通信与跟随','compute','04',['DS_GO2']);
      place('iss','following');place('voice','accessories');place(d1,'accessories');
      place('lamp','sensor');
    }
    for(const n of nodes.values()){
      if(inline.has(n.id))n.display='row';
      if(['公司采购','研报线索'].includes(n.scope))n.display='procurement';
    }
  }
  const edits={
    '感知与交互':'Sensing and interaction','音频交互':'Audio interaction','麦克风、扬声器':'Microphones, speaker',
    '通信与跟随':'Connectivity and following','附件与配置':'Accessories and configurations','机头感知':'Head sensors',
    '同型号实物 · 外部实验平台。':'Same-model hardware on an external test platform.', '配置对照':'Edition comparison','采购与工序':'Procurement and manufacturing','部件与规格':'Components and specifications',
    '其他配置与拆机线索':'Evidence across editions and teardown samples','跨版本资料，适用性见各项证据。':'Across editions; see the evidence for applicability.',
    '整机目录入口':'Open robot directory','部件功能示意':'Component diagram','打开这一行':'Link to this row',
    '雷达、相机、音频':'Lidar, camera, audio','雷达、相机、前照灯':'Lidar, camera, lamp','接口、通信与跟随':'Interfaces, wireless, following',
    '打开型号资料':'Model reference','已列配备':'Listed','未列配备':'Not listed as fitted','见配置说明':'See configuration notes',
    '无线定位与随行':'Wireless positioning and following','部件类型示意，外观待核':'Component schematic; appearance unverified',
    '查看部件原图':'View product reference','用途中涉及的硬件':'Hardware function','返回整机图':'Robot overview',
    '同类硬件待核':'Comparable hardware unverified','拾音':'Audio input','播放':'Playback','该配置的直接证据':'Direct configuration evidence',
    '已知功能，器件厂待核':'Function documented; component supplier unverified','外接充电器输出':'External charger output',
    '选配':'Optional','列装':'Listed as fitted','各配置':'Editions','已返回所选机型的整机目录，该深层部件尚无已核的同类对照。':'Showing the selected robot directory. A matching component has yet to be verified.',
    '本图仅示意所属部件类型。':'Schematic of the component type.',
    '直达该行':'Link to row','公司采购线索':'Company sourcing evidence',
    '前照灯':'Front lamp','型号参考图':'Model reference image','器件连接示意':'Component connection diagram',
    '横向查阅':'Compare editions','部件资料':'Part evidence'
  };
  Object.assign(window.ATLAS_EN,edits,{
  "四足标准本体没有腕部灵巧手；外接末端设备按机型和配置单列。": "The standard quadruped has no wrist-mounted dexterous hand. External end effectors are documented by model and configuration.",
  "附件可安装机械臂与夹爪。总成及内部部件的供货范围以本条附件资料为准。": "The accessory adds an arm and gripper. See the accessory record for the documented scope of the assembly and its components.",
  "返回 13 号": "Back to part 13",
  "同功能部件，具体型号与配置见本机资料。": "Comparable function; see this robot’s own model and configuration evidence.",
  "在整机图或目录中选择一个部件。": "Choose a component on the robot or in the directory.",
  "从相机查到芯片": "From camera to chip",
  "以 G1 为例，依次打开相机、D435i 和 D4。部件示意解释作用；同型号照片帮助辨认外观；确认哪台机器装了它，要看右侧的装机证据。": "On G1, open Camera, D435i and then D4. A schematic explains the function. A same-model photo shows appearance. The evidence panel identifies the robot or sample in which the part was documented.",
  "备用出处": "Alternate source",
  "热端": "Heat input",
  "散热端": "Heat outlet",
  "热管传热方向": "Heat flow through the pipe",
  "热管传热示意": "Heat transport schematic"
});
  const editions=['AIR','PRO','X','EDU'];
  const config={
    voice:['未列配备','已知功能，器件厂待核','已知功能，器件厂待核','已知功能，器件厂待核'],
    iss:['未列配备','已列配备','已列配备','已列配备'],
    charger:['33.6 V / 3.5 A','33.6 V / 3.5 A','33.6 V / 3.5 A','33.6 V / 9 A'],
    remote:['选配','选配','列装','列装']
  };
  function comparison(m,n) {
    if(m!=='go2'||!config[n.id])return '';
    return '<dl class="edition-grid">'+editions.map((e,i)=>'<div><dt>'+e+'</dt><dd>'+config[n.id][i]+'</dd></div>').join('')+'</dl>';
  }
  function hint(m,key){
    if(key==='sensor')return m==='g1'?'雷达、相机、音频':'雷达、相机、前照灯';
    return (key==='compute'&&m==='go2')?'接口、通信与跟随':'';
  }
  // Scope applies to the evidence for a node; descendants inherit their assembly's scope.
  const base='G1 基础版', gala='春晚演出用机';
  const edu=['G1 EDU（无手）','G1 EDU（Dex3-1）','G1 EDU（因时手）','G1 EDU（强脑 Revo 2）'];
  const scopeRules={g1:{},go2:{},x2:{},s2:{},x30:{}};
  function scope(m,ids,label,editions){
    for(const id of ids.split(' '))scopeRules[m][id]={label,editions};
  }
  scope('g1','mid360 d435i c03-rxo8sg c03-wpaju c03-1ilo9l1 c06-eemcqp c14-wawk3l c14-ak3klw c17-15hmyob c08-9frkyf c18-w5gcma c19-wue45l c20-1xkx1ws','基础版拆机样本',[base]);
  scope('g1','c01-dn2dro',gala,[gala]);
  scope('g1','c03-1kfstux','G1 EDU 算力选配',edu);
  scope('g1','dex3',edu[1],[edu[1]]);
  scope('g1','c13-1y3x0nj',edu[2],[edu[2]]);
  scope('g1','revo2',edu[3],[edu[3]]);
  scope('go2','cQ02-st2fgt','Go2 EDU',['Go2 EDU']);
  scope('go2','c03-vr5r4e','Go2 EDU 算力选配',['Go2 EDU']);
  scope('go2','c02-heolb5','原厂附件及 EDU Plus 实验样机',['Go2 EDU']);
  scope('go2','c01-1dsof9w','外挂 MID-360',['外挂 MID-360']);
  scope('go2','c10-4qssgs','8 Ah 标准包拆机样本',['Go2 AIR','Go2 PRO','Go2 X']);
  scope('go2','iss voice','PRO、X、EDU 配置',['Go2 PRO','Go2 X','Go2 EDU']);
  scope('x2','c01-vwwm2l gemini335 c02-1sim8nm c02-j2vcde c03-bgx6gk c03-1kfgf9j c06-16l3sgc c07-1bovevy','旗舰版感知与计算资料',['Ultra 旗舰版','旗舰焕新版']);
  scope('x2','c10-67tg93','旗舰焕新版与 EDU 电池资料',['旗舰焕新版','EDU']);
  scope('x2','c15-ntgnb8','旗舰焕新版电机与 EDU 教学拆装',['旗舰焕新版','EDU']);
  scope('x2','c04-1nvy1mg c14-o6do5 c16-zrvavb','旗舰焕新版',['旗舰焕新版']);
  scope('x2','c13-xaupgs','两款旗舰可选，按交付核对',['Ultra 旗舰版','旗舰焕新版']);
  scope('x2','c09-1uy90ap c20-foewva c19-cvrty1 c05-1k26z1i','开发文档，实装未逐版确认',[]);
  scope('x2','c13-2uuzkd','选配末端，具体订单待核',[]);
  scope('s2','c02-12o8agw c02-sq68s1 c03-1q44r7n c08-gkqku1 c09-18h26yw c10-1ah2d95 c11-2x42l4 c12-1x56cnu c13-56xryw c15-hqlahu c16-a4i0d1','EDU',['EDU']);
  scope('s2','c01-1ohkscj c02-pbaziv c04-4pjk7m c10-1lu94os c12-1h01zjo c18-hwe1oq c20-18m0dbu','工业版',['工业版','工业版 V1.0']);
  scope('s2','c03-119jyn6','机型手册与 EDU',['工业版','工业版 V1.0','EDU']);
  scope('x30','c01-1j2t1kp c03-10c10j9','宾大 X30 Pro 样机',['宾大 X30 Pro 样机']);
  scope('x30','c03-21qlo4','选装智能控制器',['选装智能控制器']);
  scope('x30','c01-p2x1zm c03-3kold0 c03-ttul79 c07-15rwncm','标准本体',['标准本体','选装智能控制器']);
  scope('s2','c05-1ybbi9c c19-187k107','产品手册维护要求，未逐版确认',[]);
  scope('s2','c13-1ikgwmq','产品线披露，装机手代待核',[]);
  const collectionScope='EDU 探索者 · 指定数采版';
  scope('s2','c06-1m8uzsg',collectionScope,['EDU']);
  function evidenceScope(m,n,nodes){
    if(!scopeRules[m])return null;
    while(n && n.id!=='p'+n.p){
      if(scopeRules[m][n.id])return scopeRules[m][n.id];
      if(n.display==='procurement')return {label:n.scope==='研报线索'?'研报线索，装机型号待核':'公司层面采购或工序',editions:[]};
      if(n.display==='evidence')return {label:'编号级待核，具体器件或供方待确认',editions:[]};
      if(m==='go2' && n.scope==='单台样机')return {label:'拆机样本，交付版本待核',editions:[]};
      n=nodes.get(n.parent);
    }
    return null;
  }
  const relatedEvidence={
    x2:{p02:['c02-1sim8nm'],p14:['c14-o6do5']},
    g1:{dex3:['finger-drive','finger-link'],'c17-15hmyob':['control-ic','gate'],'c16-zrvavb':['angle'],'c10-129g9kk':['monitor']},
    go2:{'c17-51i44c':['control-ic','gate'],'c16-7gti77':['angle'],'c10-1a1q24n':['monitor'],'c10-4qssgs':['monitor']}
  };
  const related=(m,id)=>relatedEvidence[m]?.[id]||[];
  return {arrange,comparison,hint,d1,evidenceScope,related,collectionScope};
})();

Object.assign(window.ATLAS_EN,{"点整机编号，在右栏选型号，再点内部件。缩进行可直接查芯片，证据标签说明对应机型或资料范围。":"Select a numbered part on the robot, choose a model in the details panel, then open its components. Indented links lead directly to chips. Evidence labels identify the model or source scope."});

Object.assign(window.ATLAS_EN,{"右栏列出公司身份、配置和依据。":"The details panel lists company identities, configurations and supporting evidence."});

Object.assign(window.ATLAS_EN,{
  '整机官方页':'Robot product page','复制本条证据链接':'Copy evidence link',
  '证据链接已复制':'Evidence link copied','本条证据链接':'Evidence link',
  '本机文件链接仅在能访问同一文件的位置使用。':'This local link requires access to the same file.',
  '复制下方链接':'Copy the link below','作者：Neil':'By Neil'
});

Object.assign(window.ATLAS_EN,{
  "中邮所拆的一台 G1 基础版主板识别到 RK3588S、两颗各 4 GB 的佰维内存和一颗 64 GB 的江波龙闪存。宇树披露核心板外购、系统自行开发；该样机的板厂和交付方待核。EDU 的 AI 模组选配另列。": "China Post identified an RK3588S processor, two 4 GB BIWIN memory packages and a 64 GB FORESEE flash package on one G1 Base board. Unitree reports buying core boards and developing its system in-house. The board manufacturer and direct supplier for this sample remain unconfirmed. The EDU AI option is listed separately.",
  "其他配置与样机资料": "Other editions and sample evidence",
  "此条证据适用范围": "This evidence applies to",
  "基础版拆机样本": "Base teardown sample",
  "G1 EDU 算力选配": "G1 EDU optional compute module",
  "Go2 EDU 算力选配": "Go2 EDU optional compute module",
  "原厂附件及 EDU Plus 实验样机": "Official accessory and an EDU Plus research unit",
  "8 Ah 标准包拆机样本": "Standard 8 Ah pack teardown sample",
  "PRO、X、EDU 配置": "PRO, X and EDU editions",
  "公司层面采购或工序": "Company-level procurement or manufacturing",
  "拆机样本，交付版本待核": "Teardown sample, delivered edition unconfirmed",
  "组件内部待核项": "Unverified internal components",
  "返回组件资料": "Back to assembly evidence",
  "编号级待核，具体器件或供方待确认": "Part-level evidence gap; the internal device or supplier is unconfirmed",
  "研报线索，装机型号待核": "Research report lead; installation in this model is unconfirmed"
});

Object.assign(window.ATLAS_EN,{
  "同在机头的触摸器件": "Touch sensing in the same head assembly",
  "同一关节总成的电机资料": "Motor evidence for the same joint assembly",
  "公司采购与工序：具体手型待核": "Company procurement and manufacturing; hand model unconfirmed",
  "供应商和证据范围": "Supplier identification and scope of evidence",
  "查看本条资料": "Open this evidence record",
  "PowerFlow · 膝关节输出与编码反馈": "PowerFlow knee-joint output and encoder feedback",
  "同行机型的机头触摸器件尚待核实。": "Head touch controllers in peer models have yet to be verified.",
  "智元列明机头触摸控制器的型号，艾为手册说明其功能。该机的模组装配方与直接供货渠道待核。": "AgiBot identifies the head touch controller. Awinic documents its function. The module assembler and direct supply channel for this unit remain unconfirmed.",
  "智元披露自研 PowerFlow 电机。120 N·m 对应焕新版膝关节输出峰值，裸电机的额定扭矩及指定轴位的代工厂待核。": "AgiBot reports designing the PowerFlow motor. The refreshed model reaches 120 N·m at the knee joint output. The bare motor rating and contract manufacturer for a particular axis remain unconfirmed.",
  "采购披露覆盖宇树公司层面。将电机或传动件落实到某款手，需要对应的料号或订单。": "The disclosure covers Unitree company procurement. Matching a motor or transmission component to a hand model requires a corresponding part number or order."
});

window.ATLAS_EN['产品线披露，装机手代待核']='Product-line disclosure; installed hand generation unconfirmed';
