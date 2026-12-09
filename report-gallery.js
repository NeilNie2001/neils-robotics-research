/* Supplementary G1 plates share the existing part routes. Images never navigate the atlas. */
const ReportGallery = (() => {
  const data=window.REPORT_PLATES;
  const labels={'原图资料':'Source plates','中邮证券 · 宇树G1人形机器人拆解报告':'China Post Securities · Unitree G1 Teardown',
    '当前部件图':'Part view','查看拆解图':'View teardown plates','前一幅':'Previous image','后一幅':'Next image','放大原图':'Enlarge image','关闭大图':'Close enlarged image','原始尺寸':'Actual size',
    '打开研报原页':'Open report page','本地研究版':'Local research edition','图片未能载入，可打开研报原页。':'Image unavailable. Open the original report page.',
    '资料出处':'Report references','原页另见':'Also reproduced on','部件图与页码':'Component plates and report pages','研报图版索引':'Teardown report index','原页入口':'Report page',
    '中邮研报配图':'Teardown report plates','查看研报原照':'View the original report photograph','本站绘制 · 原页入口':'Site illustration · report page',
    '可从原页查看完整拆解图及标注。':'Open the report page for the complete annotated teardown plate.'};
  Object.assign(window.ATLAS_EN,labels,{'配置参考':'Configuration reference','结构示意':'Layout diagram','产品与样机对照':'Product and sample comparison','基础版与 EDU 对照':'Base and EDU comparison','带屏款配置图':'Controller configuration','视场与型号资料':'Field of view and model specifications','EDU 机内视图':'EDU interior','外形资料':'Model appearance','拆解图版':'Teardown plate'});
  for(const v of [...data.slides,...data.index]) {
    window.ATLAS_EN[v.title]=v.en;
    if(v.credit)window.ATLAS_EN[v.credit]=v.encredit;
  }
  const url=p=>data.base+'#page='+p;
  const anchor=(p,t)=>'<a href="'+url(p)+'" target="_blank" rel="noopener noreferrer">'+t+'</a>';
  const ref=s=>'p. '+s.page+' · Fig. '+(s.fig===10?'10–11':s.fig);
  const views = {
  "c03-rxo8sg": [
    "20a"
  ],
  "c03-1ilo9l1": [
    "20a"
  ],
  "c06-eemcqp": [
    "20a"
  ],
  "c05-kzi99j": [
    "33",
    "34"
  ],
  "c08-9frkyf": [
    "30",
    "29"
  ],
  "c10-129g9kk": [
    "18"
  ],
  "monitor": [
    "18"
  ],
  "c14-wawk3l": [
    "15"
  ],
  "c14-ak3klw": [
    "16"
  ],
  "c15-db85oz": [
    "14",
    "12"
  ],
  "c16-zrvavb": [
    "13"
  ],
  "angle": [
    "13"
  ],
  "c17-15hmyob": [
    "17"
  ],
  "control-ic": [
    "17"
  ],
  "gate": [
    "17"
  ],
  "c18-w5gcma": [
    "10",
    "40",
    "38"
  ],
  "c19-wue45l": [
    "35",
    "36"
  ],
  "c20-1xkx1ws": [
    "30",
    "28"
  ],
  "mid360": [
    "24"
  ],
  "d435i": [
    "24"
  ],
  "p03": [
    "19"
  ],
  "c03-1kfstux": [
    "22"
  ],
  "audio": [
    "27"
  ],
  "camera-audio": [
    "27"
  ],
  "speaker": [
    "27"
  ],
  "remote": [
    "23"
  ],
  "p12": [
    "32"
  ],
  "c13-1y3x0nj": [
    "3a"
  ],
  "revo2": [
    "3c"
  ],
  "joint": [
    "5",
    "12",
    "13"
  ],
  "body": [
    "9"
  ],
  "p18": [
    "9"
  ]
};
  const allSlides=new Map(data.slides.map(s=>[s.key,s]));
  Object.assign(window.ATLAS_EN,{'研报原图目录':'Original report plates','放大图片':'Enlarge image'});
  function sourceIndex(){
    return '<h3>研报原图目录</h3>'+[...data.slides,...data.index].map(s=>'<article>'+anchor(s.page,'<span>'+esc(s.title)+'</span> · '+ref(s))+'</article>').join('');
  }
  const notes = {
    'c03-rxo8sg':['箭头指向主处理器，RK3588S 的完整型号见本页正文。','The arrow marks the processor. The report text gives the full RK3588S designation.'],
    'c03-1ilo9l1':['正面标注的是江波龙 64 GB 闪存；佰维芯片为运行内存。','The front-side annotation identifies FORESEE 64 GB flash. The BIWIN packages are working memory.'],
    'c06-eemcqp':['正面标注的是江波龙 64 GB 闪存；佰维芯片为运行内存。','The front-side annotation identifies FORESEE 64 GB flash. The BIWIN packages are working memory.'],
    monitor:['图为快拆电池包及安装仓；电池监控芯片在图中不可辨认。','The pack and its mounting bay are shown. The battery-monitor IC cannot be identified here.'],
    angle:['图为关节模组拆件；读角芯片的丝印仍待核实。','The joint assembly is shown disassembled. The angle-sensing IC marking remains unverified.'],
    'control-ic':['图为所属驱动板，遮蔽区域无法辨读器件料号。','The driver board is shown. The masked component markings cannot be read.'],
    gate:['图为所属驱动板，无法从这组照片确定栅极驱动与功率开关的料号。','These driver-board views do not resolve the gate-driver or power-switch part numbers.'],
    mid360:['中邮拆解样机头部；原标注显示激光雷达和深度相机的相对位置。','Head of the unit opened for the report. The original annotations locate the lidar and depth camera.'],
    d435i:['中邮拆解样机头部；原标注显示深度相机的安装位置。','Head of the unit opened for the report. The original annotations locate the depth camera.'],
    'c03-1kfstux':['左为基础版，右为 EDU。图示机内布局；具体交付板卡以对应批次资料为准。','Base on the left and EDU on the right. The images show internal layouts; delivered boards require batch-specific evidence.'],
    'camera-audio':['图为头部音频组件的多个拆机视角，未逐颗标定四个麦克风。','Several views of the head audio assembly; the four microphones are not individually identified.'],
    speaker:['图为头部音频组件。宇树列 5 W，中邮称峰值 5 W；连续额定功率待核。','Head audio assembly. Unitree lists 5 W. China Post describes 5 W as peak power. The continuous rating is unconfirmed.'],
    remote:['图示带屏遥控器的产品外观，适用范围限此款。','Product view of the controller with a screen. It illustrates this variant only.'],
    'c13-1y3x0nj':['图 3 左栏为报告列举的因时手型，具体交付型号仍待核。','Left panel of Fig. 3, showing the Inspire hand listed in the report. The delivered model remains unverified.'],
    revo2:['图 3 右栏为报告列举的强脑 Revo 2 产品外观，适用于选配说明。','Right panel of Fig. 3, showing the BrainCo Revo 2 as an optional configuration.'],
    p12:['该拆机实例显示线束末端和缓冲电容。','This teardown example shows the harness termination and buffer capacitors.']
  };
  for(const [zh,en] of Object.values(notes))window.ATLAS_EN[zh]=en;
  Object.assign(window.ATLAS_EN,{'查看组件照片':'View assembly photographs','个人学习版':'Personal study edition','宇树G1人形机器人拆解报告':'Unitree G1 humanoid robot teardown report','原页署名':'Original credit','中邮证券研究所':'China Post Securities Research Institute'});
  const keepsPhoto=id=>['mid360','d435i','c13-1y3x0nj','revo2'].includes(id);
  function platesFor(m,n,cfg){
    if(m!=='g1'||!n)return [];
    let keys=views[n.id]||[];
    if(n.id==='c05-kzi99j'&&cfg)keys=[cfg==='G1 基础版'?'33':'34'];
    return keys.map(key=>allSlides.get(key));
  }
  function studyFigure(s,n){
    const file='g1-study-'+s.key+'-reference';
    const src=window.ATLAS_COMPONENT_PHOTOS?.[file]||'assets/'+file+'.webp';
    const note=notes[n.id]?.[0];
    return '<figure class="depth-figure study-plate" data-study-key="'+esc(s.key)+'" data-object="'+esc(n.id)+'">'+
      '<button type="button" class="product-zoom" data-enlarge-product aria-label="'+esc('放大图片 · '+s.title)+'"><img class="study-photo" src="'+esc(src)+'" alt="'+esc(s.title)+'"></button>'+
      '<figcaption><strong>'+esc(s.title)+'</strong>'+(note?'<span class="image-context">'+esc(note)+'</span>':'')+
      '<span class="plate-source"><a href="'+esc(url(s.page))+'" target="_blank" rel="noopener noreferrer">宇树G1人形机器人拆解报告 · '+ref(s)+'</a>'+
      '<span>中邮证券研究所 · 2026-03-30</span><span>原页署名 · '+esc(s.credit)+'</span></span></figcaption></figure>';
  }
  function mountContext(plates,n){
    const box=document.getElementById('report-gallery');
    box.innerHTML=plates.map(s=>studyFigure(s,n)).join('');
    box.classList.toggle('study-grid',plates.length>0);
    box.hidden=!plates.length;
  }

  const loupe=document.getElementById('report-loupe');
  const stage=loupe.querySelector('.loupe-image');
  function closeForNavigation(){
    if(!loupe.open)return false;
    loupe.close();
    stage.replaceChildren();
    return true;
  }
  function enlarge(button){
    const source=button.querySelector('img');
    const img=source.cloneNode(false);
    const title=source.alt;
    img.src=source.currentSrc || source.src;
    stage.replaceChildren(img);
    const marks=button.querySelector('.ram-marks');
    if(marks)stage.append(marks.cloneNode(true));
    loupe.querySelector('strong').textContent=title;
    loupe.classList.remove('native-size');
    loupe.querySelector('[data-native-size]').setAttribute('aria-pressed','false');
    loupe.showModal();
  }
  loupe.addEventListener('close',()=>{if(!loupe.open)stage.replaceChildren()});
  document.addEventListener('click',e=>{
    const product=e.target.closest('[data-enlarge-product]');
    if(product){enlarge(product);return}
    const size=e.target.closest('[data-native-size]');
    if(size){const d=size.closest('dialog');size.setAttribute('aria-pressed',String(d.classList.toggle('native-size')));return}
  });
  return {platesFor, studyFigure, mountContext, keepsPhoto, sourceIndex, closeForNavigation};
})();
