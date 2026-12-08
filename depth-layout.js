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
  return {arrange,comparison,hint,d1};
})();

Object.assign(window.ATLAS_EN,{"点整机编号，在右栏选型号，再点内部件。缩进行可直接查芯片，证据标签说明对应机型或资料范围。":"Select a numbered part on the robot, choose a model in the details panel, then open its components. Indented links lead directly to chips. Evidence labels identify the model or source scope."});

Object.assign(window.ATLAS_EN,{"右栏列出公司身份、配置和依据。":"The details panel lists company identities, configurations and supporting evidence."});

Object.assign(window.ATLAS_EN,{
  '整机官方页':'Robot product page','复制本条证据链接':'Copy evidence link',
  '证据链接已复制':'Evidence link copied','本条证据链接':'Evidence link',
  '本机文件链接仅在能访问同一文件的位置使用。':'This local link requires access to the same file.',
  '复制下方链接':'Copy the link below','作者：Neil':'By Neil'
});
