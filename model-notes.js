'use strict';
{
 const {sources, records}=window.ATLAS_DATA;
 function source(id,title,publisher,url,locator,type='监管披露'){
   sources[id]={title,publisher,url,locator,type,checked:'2026-12-07'};
 }
 function note(m,p,name,company,ticker,scope,detail,refs){
   const row=records[m][p];
   row.items.push({name,company,ticker,scope,detail,refs});
   row.refs=[...new Set([...row.refs,...refs])];
 }
 source('GEAR25','纽氏达特招股书 · 2025 年前五大客户','纽氏达特、巨潮资讯','https://dataclouds.cninfo.com.cn/sjother2/documents/2026/2026-05-11/c2cca11b4cc79d4b7fd58005b6dcc404.pdf#page=145','PDF 第 145 页，客户名称与主要销售内容');
 for(const [m,maker] of [['x2','智元'],['s2','优必选']]){
   note(m,'14','精密行星减速器 · 公司采购','纽氏达特行星传动系统技术（淄博）股份有限公司','上市代码待核','公司级供货','供应商把'+maker+'列为 2025 年精密行星减速器客户，未披露哪台机器人、哪一个关节采用。',['GEAR25']);
 }
 records.s2['14'].summary='纽氏达特确认向优必选销售精密行星减速器。S2 哪个轴采用其产品、哪家供膝关节轴承，公开资料仍未对上。';
 records.s2['14'].four[3]='纽氏达特的申报材料能对应优必选这一客户。S2 手册确认关节位置；膝、髋或腰部的具体供应商仍待核。';
 records.x2['14'].summary='智元旗舰焕新版规格列工业级交叉滚子轴承。纽氏达特给智元供精密行星减速器，其产品是否装在 X2、装在哪个轴尚待核。';
 records.x2['14'].four[1]='智元机型资料可以确认轴承型式。纽氏达特招股书确认公司间减速器交易，两个披露均未给出 X2 指定轴位的零件生产商。';
 records.x2['14'].refs.push('XJ');
 records.x2['03'].summary='运控、交互和开发机分设。基础算力在开发手册写 RK3588S 与 RK3588，产品页简写为两颗 RK3588，逐板对应关系待核。';
 records.x2['03'].items[1].detail+=' 旗舰焕新版产品页简写 RK3588 × 2。两份资料均不能把这两个具体型号逐一分配到 PC1 与 PC3。';
 records.x2['03'].items[1].refs.push('XJ');
 source('XLab','宾夕法尼亚大学 xLAB · X30 Pro 实机记录','宾夕法尼亚大学 xLAB','https://xlab.upenn.edu/Skatebots/documentation/#x30-pro','X30 Pro 段，Sensors 与 Computers','使用单位实机');
 source('XFire','Firefly AIO-3588Q 规格书','中山市天启智能科技有限公司','https://download.t-firefly.com/Spec/Mainboards/AIO-3588Q_AIO-3588JQ_AIO-3588MQ_Specification_CN.pdf#page=23','主板型号与末页主体','部件原厂');
 source('XMotorBuy','云深处招股书 · 前五大供应商','云深处、巨潮资讯','https://dataclouds.cninfo.com.cn/sjother2/documents/2026/2026-05-18/3ef52e260c1cc31a8c57ab5e0abf2c14.pdf#page=133','PDF 第 133 页，前五大供应商');
 source('XPlant','云深处招股书 · 生产环节','云深处','https://pdf.dfcfw.com/pdf/H2_AN202605181822411069_1.pdf#page=130','PDF 第 130 页，柔性化生产与整机集成');
 note('x30','01','四颗 MID-360 · X30 Pro 研究样机','览沃科技有限公司（Livox）','独立上市代码待核','仅该实验室样机','宾大 xLAB 记载其 X30 Pro 安装四颗 MID-360，并合并点云。官方手册只写四颗固态雷达。该实验室没有交代采购渠道或改装历史。',['XLab','LIV','D']);
 records.x30['01'].summary='官方标准机资料列前后四颗固态雷达，未具名。宾大实验室的 X30 Pro 能认到四颗览沃 MID-360。';
 records.x30['01'].four[1]='标准本体原厂待核；宾大实验室自述的 X30 Pro 装四颗览沃 MID-360。';
 records.x30['01'].four[3]='官方手册确认布置，实验室记录确认其 Pro 样机的雷达型号。缺少把该品牌绑定标准版批次的文件。';
 note('x30','03','AIO-3588Q 感知板 · X30 Pro 研究样机','Firefly · 中山市天启智能科技有限公司','独立上市代码待核','仅该实验室样机','宾大 xLAB 的感知主机识别为 Firefly AIO-3588Q，CPU 为瑞芯微 RK3588。同机的导航主机为 x86-64，与官方指南中的选配规格有别。实际采购渠道待核。',['XLab','XFire','RKC']);
 records.x30['03'].summary='云深处指南列两台 RK3588 本体主机，另有选配导航主机。宾大 X30 Pro 的感知板可追到 Firefly，导航主机另用 x86。';
 records.x30['03'].four[3]='本体指南确认芯片与容量；宾大单机另能识别感知板厂。两份资料的导航机架构有差异，依各自配置阅读。';
 note('x30','15','云深处的上游采购线索','陕西玖思和创电机科技有限公司','上市主体待核','公司级采购','云深处列其为 2025 年前五大供应商之一，另披露采购电机组件。公开客户表没有把具体交付物逐项对应到 X30 的电机。',['XMotorBuy','DQ','XPlant']);
 for(const [p,what] of [['10','电池'],['17','驱动器'],['18','加工及开模金属件']]){
   note('x30',p,what+' · 公司采购口径','云深处科技股份有限公司','独立上市代码待核','公司级采购','申报材料将'+what+'列入公司采购类别，并披露部件制造、装配与整机集成。未列与 X30 指定部位对应的上游料号。',['DQ','XPlant']);
 }
 for(const [id,reason] of [['01','宾大 X30 Pro 实机的四颗雷达为览沃成品。'],['03','宾大 X30 Pro 实机的感知板为 Firefly AIO-3588Q，主芯片为瑞芯微；导航主机为 x86。']]){
   records.x30[id].variants=[{label:'宾大 X30 Pro 样机',division:id==='01'?'外购成品':'混合分工',boundary:reason,refs:['XLab',id==='01'?'LIV':'XFire']}];
 }
 for(const [m,id,label,division,boundary,refs] of [
 ['g1','01','春晚演出用机','外购成品','禾赛具名该活动用 G1 搭载 JT128。',['HJ']],
 ['g1','03','G1 基础版','混合分工','中邮所拆的一台 G1 基础版主板识别到 RK3588S、两颗各 4 GB 的佰维内存和一颗 64 GB 的江波龙闪存。宇树披露核心板外购、系统自行开发；该样机的板厂和交付方待核。EDU 的 AI 模组选配另列。',['UT_GBRD','G1T','UQ','UQB','G1']],
 ['g1','03','G1 EDU（无手）','混合分工','开发版本可配置英伟达 Orin 模块，具体教育机的基础主板交付方待核。',['G1','NVI']],
 ['go2','03','Go2 EDU','混合分工','官方列有外部算力扩展方案；版本未明的样机芯片不能外推。',['GO','NVI']],
 ['s2','03','EDU','混合分工','EDU 由优必选集成 x86 与英伟达 Jetson Orin，x86 芯片厂和主机板未具名。',['SE','NVI']],
 ['x30','03','选装智能控制器','混合分工','官方给出附加导航主机 RK3588 与 16 GB／256 GB。',['D','RKC']],
 ['x30','06','选装智能控制器','待核','选配导航机为 256 GB eMMC，颗粒和模组厂家待核。',['D']],
 ['x30','12','选装智能控制器','待核','可引出 12 V 和 24 V；电源板设计及制造方待核。',['XI']]
 ]){
   const r=records[m][id]; if(!r.variants)r.variants=[];
   if(!r.variants.some(v=>v.label===label))r.variants.push({label,division,boundary,refs});
 }
 source('XCELL','蔚蓝锂芯 · 电芯客户答复','江苏蔚蓝锂芯集团股份有限公司、巨潮资讯','https://static.cninfo.com.cn/finalpage/2025-03-15/1222812069.PDF#page=3','2025 年 3 月 14 日业绩说明会，机器人电芯客户');
 note('x30','11','电芯供货 · 公司采购','江苏蔚蓝锂芯集团股份有限公司','深交所 002245','公司级供货','蔚蓝锂芯披露向云深处供应电芯。未列 X30、电池包型号或电芯料号，无法确定是否用于标准 X30。',['XCELL','D']);
 records.x30['11'].summary='蔚蓝锂芯确认给云深处供电芯，但没有点名 X30。标准机能确认的是 72 V 电池包，单颗电芯仍缺型号。';
 records.x30['11'].four[3]='供应商实名确认向云深处供电芯；机型手册仅披露整包参数。两者之间缺少电池包型号或单颗料号。';
 note('go2','01','MID-360 · Go2 原厂附件目录','览沃科技有限公司（Livox）','独立上市代码待核','原厂外挂选件','宇树将 MID-360 列在 Go2 附件目录；原装机头使用宇树 L2。仅能确认可选，不代表特定批次已安装。',['UT_GOACC','LIV','LID']);
 records.go2['01'].summary='机头的 L2 由宇树自研。宇树还把览沃 MID-360 列作可选外挂雷达，两者的安装与供货分别核对。';
 records.go2['01'].variants=[...(records.go2['01'].variants||[]),{label:'外挂 MID-360',division:'混合分工',boundary:'本体 L2 为宇树自研，另选装览沃 MID-360 成品。',refs:['GO','UT_GOACC','LIV']}];
 for(const label of ['G1 EDU（Dex3-1）','G1 EDU（因时手）']){
   const r=records.g1['03'];r.variants.push({...r.variants.find(v=>v.label==='G1 EDU（无手）'),label});
 }
 for(const m of ['g1','go2']){
   const labels=m==='g1'?['G1 EDU（无手）','G1 EDU（Dex3-1）','G1 EDU（因时手）']:['Go2 AIR','Go2 PRO','Go2 X','Go2 EDU'];
   for(const label of labels)for(const id of ['04','08','09','10','11','12','15','16','17','18','19','20']){
     const row=records[m][id];
     if(row.variants?.some(v=>v.label===label))continue;
     if(!row.variants)row.variants=[];
     row.variants.push({label,division:row.division,boundary:'按宇树披露的此类部件通用工序归类。'+(id==='11'?'宇树采购电芯，供货线索见部件卡；该版本的电芯品牌未确认。':row.four[2]+' 该配置的子件批次和厂家需单独确认。'),refs:[...new Set(['UQ',...row.refs])]});
   }
 }
 // These work steps apply to regular configurations; part brands still need configuration-specific evidence.
 const retail={
   g1:['G1 基础版','G1 EDU（无手）','G1 EDU（Dex3-1）','G1 EDU（因时手）'],
   go2:['Go2 AIR','Go2 PRO','Go2 X','Go2 EDU']
 };
 const commonSteps={
   '06':['外购成品','公司披露存储模组外购。此配置的容量、品牌与采购渠道需单独核实。',['UQ','UT_MODE']],
   '07':['混合分工','公司通用工序为采购核心板、集成自研运控系统。该配置的板号、供应商及是否独立设板待核。',['UT_MODE','UQB']],
   '14':['自研主导','按减速器总成计一项。宇树设计和装配，齿轮、轴承等子件另行采购；各配置的子件供应商需单独识别。',['UQ']]
 };
 const familySteps={
   g1:{...commonSteps,
     '01':['外购成品','问询期内人形本体激光雷达外购。各配置的实装品牌和型号须单独核对。',['UQ','G1']],
     '02':['外购成品','问询期内人形机器人光学相机外购。具体品牌按相应机型或拆机证据确认。',['UT_CAM','G1']]},
   go2:{...commonSteps,
     '01':['自研主导','问询回复明确 Go2 本体配置自研雷达，产品页标为 L2。外挂另计。',['GO','UQ']],
     '03':['混合分工','公司披露通用计算采用外购核心板、集成自研系统。Go2 拆机没有注明版本，此配置的板厂及芯片仍待核。',['UQ','GO','GOT']],
     '05':['自研主导','公司披露计算平台热控由宇树设计、定制零件并装配。各版本热控子件厂家待核。',['UQ']],
     'Q01':['待核','各版本均有接地足端。现有资料未区分足垫由谁设计、成型和供货。',['GO','UT_GOACC']]}
 };
 for(const [m,steps] of Object.entries(familySteps)){
   for(const [id,[division,boundary,refs]] of Object.entries(steps)){
     const row=records[m][id];
     row.variants??=[];
     if(id==='14' && m==='g1')row.division=division;
     for(const label of retail[m]){
       if(!row.variants.some(v=>v.label===label))row.variants.push({label,division,boundary,refs});
     }
   }
 }
 for(const m of ['x30','go2']){
   for(const label of m==='x30'?['选装智能控制器','宾大 X30 Pro 样机']:['外挂 MID-360']){
     const r=records[m]['13'];if(!r.variants)r.variants=[];
     r.variants.push({label,division:'不适用',boundary:'该记录所指的四足本体或附件组合没有灵巧手配置。',refs:m==='x30'?['D','XM']:['GO','UT_GOACC']});
   }
 }
 source('S2_V1PC','Walker S2 产品手册 V1.0 · 计算配置','优必选（由经销商镜像提供）','https://www.robotsinternational.com/mwdownloads/download/link/id/489#page=7','2025-09 版，PDF 第 7 页 Computing Power Configuration','机型手册');
 const s2pc=records.s2['03'];
 s2pc.summary='Walker S2 产品手册 V1.0 与 EDU 文档都列 x86 + 英伟达 Jetson Orin。具体 x86 芯片、板卡交付方与各批次配置仍待核。';
 s2pc.items[0].company='x86 处理器与整板厂商待核';s2pc.items[0].detail='V1.0 产品手册列 x86 与 Jetson Orin；x86 是架构，不能据此确认处理器或核心板的交付方。';s2pc.items[0].refs.push('S2_V1PC');
 s2pc.items[1].name='Jetson Orin · V1.0 与 EDU 文档';s2pc.items[1].scope='机型手册与 EDU';s2pc.items[1].detail='优必选两份手册都点名英伟达的 Jetson Orin。资料中没有足够信息确定具体模组料号、整板生产商或工厂交付批次。';s2pc.items[1].refs.push('S2_V1PC');
 s2pc.four=['V1.0 产品手册与 EDU 文档均列 x86 和 Jetson Orin，承担通用与 AI 计算。','Orin 来自英伟达。x86 仅标架构，整机主板、x86 CPU 的厂商和批次待核。','优必选集成通用计算与 AI 平台，并提供软件与开发接口。','V1.0 与 EDU 都能识别 Orin；具体客户实装板卡仍须交付记录或实物铭牌验证。'];
 s2pc.division='混合分工';s2pc.boundary='V1.0 手册可追到外部 Orin 平台和优必选的机内系统集成；实际板厂与客户批次待核。';s2pc.refs.push('S2_V1PC');
 records.g1['07'].refs.push('UT_GBRD');
 sources.UT_WEIT.alternate='https://www.weikeng.com.tw/content.php?no=20';
 sources.X2_LENSX1.alternate='https://www.stcn.com/article/detail/1504062.html';
 for(const s of Object.values(sources))if(!s.checked)s.checked='2026-12-07';
}
