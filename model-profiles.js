/* Evidence shared by the two candidate profiles. Edition labels are stable URL values. */
const ModelProfiles = (() => {
  const ledger = window.ATLAS_DATA;
  const dict = window.ATLAS_EN;
  function pair(zh,en){dict[zh]=en;return zh;}
  const refreshed='旗舰焕新版', ultra=pair('Ultra 旗舰版','Ultra flagship'), edu='EDU';
  const flagships=[ultra,refreshed];
  const goEditions=['Go2 AIR','Go2 PRO','Go2 X','Go2 EDU'];
const industrial='工业版', education='EDU', bodyEdition='标准本体', accessoryEdition='选装智能控制器', labEdition='宾大 X30 Pro 样机';
  const profiles={

  s2:{
    lead:['面向工业搬运的人形机器人，可自主更换电池。EDU 开放计算、关节与传感器接口，教育套装按订单核对。','An industrial humanoid for material handling with autonomous battery swapping. EDU provides access to computers, joints and sensors. Educational bundles are order-specific.'],
    keys:[['EDU 探索者项目单价','EDU Explorer project price','¥836,000'],['工业双臂搬运','Industrial two-arm load','15 kg'],['工业自主换电','Industrial battery swap','≈ 3 min']],
    by:['成交价取自东莞职业技术学院项目；负载与换电取自工业版产品页。','Price from the Dongguan Polytechnic award. Handling and swap figures from the industrial product page.'],
    sources:['S4_AWARD','SI'],entryPart:'10',editions:[industrial,education],
    specs:[[
  "工业版在 0–1.8 m 作业高度双臂搬运 15 kg，头部双目使用 RGB 图像估深。双包供电支持自主换电。优必选 2025 年报介绍的 Walker S2 有 52 个自由度。开发手册描述的三代手配置全身为 42 个自由度，其中每只手 6 个。两份资料均未给出覆盖所有订单的配置对应表。",
  "Industrial: two-arm handling of 15 kg at 0–1.8 m. Head stereo uses RGB images for depth. The dual-pack system supports autonomous swapping. UBTECH's 2025 annual report describes a Walker S2 with 52 degrees of freedom. The development manual describes a configuration with third-generation hands and 42 whole-body degrees of freedom, including six per hand. Neither document maps all customer orders to a configuration.",
  [
    "SI",
    "REV_16",
    "REV_17"
  ]
],
      ['EDU 身高 176 cm，不含灵巧手重 70 kg，计算平台为 x86 与 Jetson Orin。锂电系统为 48 V，综合续航 2.5 小时。关节和手指能力按对应开发配置列示。','EDU stands 176 cm tall and weighs 70 kg without dexterous hands. It uses x86 and Jetson Orin with a 48 V battery system and 2.5 h combined runtime. Joint and finger figures follow the documented configuration.',['SE','SJ']]],
    finance:[['东莞职业技术学院 2026 年 4 月项目第 1-3 项列 EDU 探索者三套，每套 83.6 万元，共 250.8 万元。项目总额 509.7 万元，另含其他设备。工业裸机统一报价、S2 单型号毛利率和单机硬件分项成本待核。','In April 2026 Dongguan Polytechnic listed three EDU Explorer sets at CNY 836,000 each, CNY 2.508m combined. The CNY 5.097m contract also covers other equipment. The industrial base price, model margin and per-unit hardware costs remain unverified.',['S4_AWARD']],[
  "优必选全尺寸具身智能人形机器人产品及解决方案在 2025 年的收入约为 8.206 亿元、销量为 1,079 台；2026 年上半年收入约为 5.903 亿元、销量为 921 台。这组经营数据涵盖公司产品线，Walker S2 单型号毛利率尚待披露。",
  "UBTECH's full-size embodied intelligent humanoid robot products and solutions generated about CNY 820.6 million with 1,079 units sold in 2025, and about CNY 590.3 million with 921 units sold in the first half of 2026. These are product-line figures. A Walker S2 model-specific gross margin remains undisclosed.",
  [
    "REV_19",
    "REV_20",
    "REV_21",
    "REV_22"
  ]
]]
  },
  x30:{
    lead:['面向巡检的工业四足机器人。标准本体、选装智能控制器与宾大实验室的 Pro 实机分别列示。','An industrial quadruped for inspection. The standard body, optional intelligent controller and Penn Pro research unit are documented separately.'],
    keys:[['历史起售价','Historical starting price','¥380,000'],['标准机有效载荷','Effective payload','20 kg'],['空载续航','Unloaded runtime','≈ 4 h']],
    by:['历史起价来自竞品问询表；有效载荷及理想工况续航来自云深处开发手册。','Historical starting price from the issuer comparison. Payload and ideal-condition endurance from the manufacturer manual.'],
    sources:['X4_PRICE','D'],entryPart:'03',editions:[bodyEdition,accessoryEdition,labEdition],
    specs:[[
  "云深处披露，绝影 X30 电力巡检方案于 2024 年 12 月落地新加坡能源集团地下管廊项目，2025 年完成第二阶段首批交付。",
  "DEEP Robotics reported that its Jueying X30 power-inspection system was deployed in SP Group's underground utility tunnel in Singapore in December 2024. The first phase-two units were delivered in 2025.",
  [
    "REV_35",
    "REV_36"
  ]
],['标准机约 56 kg，有效载荷 20 kg，有效载荷下续航约 2.5 小时。IP67，工作温度 −20 至 55°C。85 kg 属极限测试载荷。','The standard body weighs about 56 kg. Endurance is about 2.5 h with the 20 kg effective payload. It is rated IP67 at −20 to 55°C. The 85 kg figure is an extreme test load.',['D']],
      ['标准机的运控与感知主机均为 RK3588，智能控制器另有导航主机。宾大 Pro 的感知板为 Firefly AIO-3588Q，导航主机为 x86-64，四颗雷达均标为 MID-360。','The stock motion and perception computers use RK3588. The optional controller adds navigation compute. Penn identifies a Firefly AIO-3588Q perception board, x86-64 navigation and four MID-360 units on its Pro.',['D','XLab']]],
    finance:[['竞品表列 X30 历史起价 38 万元。杭州铁塔巡林项目限价为不含税 543,218 元，适用于招标配置。','The comparison lists a historical starting price of CNY 380,000. The Hangzhou tower-inspection tender caps its specified configuration at CNY 543,218 before tax.',['X4_PRICE','X4_TENDER']],
      [
  "云深处招股书列 2025 年绝影 X 系列均价 28.75 万元、单位成本 13.12 万元、毛利率 54.35%。系列覆盖 X30、X30 Pro 等。X30 单型号毛利率及标准机硬件成本待核。发行人列 2025 年绝影 X 系列销量为 681 台；2026 年上半年为 541 台，同期均价 22.82 万元、单位成本 13.75 万元、毛利率 39.75%。",
  "For the Jueying X series the prospectus lists 2025 ASP of CNY 287,500, unit cost of CNY 131,200 and gross margin of 54.35%. The series includes X30 and X30 Pro. Standalone X30 margin and hardware cost remain unconfirmed. The issuer reported 681 Jueying X-series units sold in 2025 and 541 in the first half of 2026. First-half average price was CNY 228,200, unit cost CNY 137,500 and gross margin 39.75%.",
  [
    "X4_FIN",
    "REV_33",
    "REV_34"
  ]
],
      ['河南采购合同第 11 项标为 X30、单价 5 万元，技术附件却列含电池 20 kg、IP54、15 Ah。需用交付清单和铭牌确认具体机型。','Item 11 of a Henan contract labels a CNY 50,000 unit X30, yet its annex lists 20 kg with battery, IP54 and 15 Ah. A delivery record and nameplate are needed to identify this unit.',['X4_CONTRACT','D']]]
  }
,
    x2:{
      lead:['面向交互与开发的小型人形机器人。胸前感知、机内算力和可装末端随配置变化。','A compact humanoid for interaction and development. Sensors, onboard compute and end effectors depend on the edition.'],
      keys:[[
  "青春版历史预售起价",
  "Historical Youth Edition presale price, from",
  "¥98,000"
],['主动自由度','Active DoF','29–31'],['型号毛利率','Model gross margin',pair('待核','Unverified')]],
      by:[
  "9.8 万元为 2025 年 8 月青春版历史预售起价。主动自由度见 AimDK，按配置分列。",
  "CNY 98,000 was the August 2025 Youth Edition presale starting price. Active degrees of freedom are listed by edition in AimDK."
],sources:[
  "XT",
  "C3_PRICE",
  "REV_2"
],
      specs:[[
  "智元于 2026 年 9 月 29 日披露，100 台灵犀 X2 入驻爱仕达全国 100 家门店，用于零售服务。",
  "On 29 September 2026, AGIBOT reported deploying 100 Lingxi X2 units across 100 ASD stores in China for retail service.",
  [
    "REV_4"
  ]
],
        ['Ultra 旗舰版约 39 kg，30 个主动自由度；旗舰焕新版约 39 kg，31 个。两款均有胸前 E1R、前向 Gemini 335 和内置 PC2。','Ultra is about 39 kg with 30 active DoF; the refreshed flagship is about 39 kg with 31. Both list a chest E1R, a front Gemini 335 and onboard PC2.',['XT','XS','XC']],
        [
  "EDU 在 AimDK 中约 33 kg、29 个主动自由度，原配 PC1。2026 年 10 月产品册列含假头高 130 cm、重 35 kg。两份资料的交付批次待核。网页三种配置沿用 AimDK 的命名。2026 年 10 月产品册另列青春焕新版及具身版，参数按各自列头读取。",
  "AimDK lists EDU at about 33 kg, with 29 active DoF and PC1. The October 2026 brochure lists 130 cm with dummy head and 35 kg. Delivery revisions are unconfirmed. The three editions shown here follow AimDK. The October 2026 brochure also lists the refreshed Youth Edition and the Embodied Edition. Read each specification under its own column heading.",
  [
    "XT",
    "XC",
    "X2_BROCHURE",
    "REV_5",
    "REV_6"
  ]
],
        ['手册列特定姿态最大负载 3 kg，全空间不超过 1 kg，均不含末端。旗舰焕新版与 EDU 的电池在 AimDK 中约 421 Wh，在后续产品册中为 500 Wh。','The manual lists 3 kg in a specified pose and at most 1 kg across the workspace, excluding the end effector. Refreshed and EDU packs are about 421 Wh in AimDK and 500 Wh in the later brochure.',['XT','X2_BROCHURE']]
      ],
      finance:[[
  "宇树问询的竞品表将 X2 发布时间列为 2025 年 3 月，起售价列为 9.80 万元。公开销售报道将 9.8 万元起对应到 2025 年 8 月青春版预售。安徽省科技馆 2025 年 12 月 11 日中标公告列一台 X2 旗舰版，标的单价 44.5 万元，项目总额 69.85 万元，中标供应商为合肥新富智能科技有限公司。成交包含哪些服务仍须查交付清单。",
  "Unitree's comparison table lists March 2025 as the X2 release date and CNY 98,000 as the starting price. Sales coverage identifies CNY 98,000 as the August 2025 Youth Edition presale starting price. Anhui Science Museum's 11 December 2025 award listed one X2 flagship at CNY 445,000 in a CNY 698,500 project. The winning supplier was Hefei Xinfu Intelligent Technology Co., Ltd. The delivery schedule is still needed to identify included services.",
  [
    "C3_PRICE",
    "C3_AWARD",
    "REV_1",
    "REV_2",
    "REV_3"
  ]
]],
      editions:[ultra,refreshed,edu]
    },
    go2:{
      lead:['四足移动平台。四款标准本体均有机头 L2；深度相机、背载机械臂和额外雷达按订单区分。','A quadruped platform with head-mounted L2 on all four standard editions. Depth cameras, back-mounted arms and extra lidar depend on the order.'],
      keys:[['大陆官网起售价','China list price from','¥9,997'],['关节电机','Joint motors','12'],['Go2 毛利率 · 2025 年 1–9 月','Go2 gross margin · Jan–Sep 2025','49.75%']],
      by:['售价见国内产品页；毛利率为发行人披露的 Go2 型号平均销售毛利率。','Price from the mainland product page; gross margin is the reported average for Go2 sales.'],
      specs:[[
  "整机含电池约 15 kg。AIR、PRO、X、EDU 的常规载荷分别约 7、8、8、8 kg，极限约 10、10、12、12 kg；爬坡角分别为 30°、40°、40°、40°。宇树官网列最大攀爬落差约为 AIR 15 cm，PRO、X、EDU 各 16 cm。2026 年 8 月招股书的 Go2 型号介绍另列约 20 cm，未按配置说明测试条件。",
  "About 15 kg including the battery. AIR, PRO, X and EDU list regular payloads of about 7, 8, 8 and 8 kg; limits are about 10, 10, 12 and 12 kg. Climbing angles are 30°, 40°, 40° and 40°. Unitree lists maximum climbable drops of about 15 cm for AIR and 16 cm each for PRO, X and EDU. Its August 2026 prospectus separately lists about 20 cm for Go2 without edition-specific test conditions.",
  [
    "GO",
    "REV_24",
    "REV_25"
  ]
],
        ['AIR、PRO、X 的标准包为 8 Ah，EDU 标配 15 Ah。长续航包约 2–4 h；足端力传感器在配置表中仅 EDU 勾选。轮足 Go2-W 单列。','AIR, PRO and X list 8 Ah; EDU lists 15 Ah. About 2–4 h refers to the long-life pack. Only EDU is marked for foot-force sensors. Go2-W is a separate wheeled model.',['GO','GOBMAN']]],
      finance:[['Go2 平均销售毛利率为 2023 年 36.84%、2024 年 48.89%、2025 年 1–9 月 49.75%。最近一期直接材料、直接人工、制造费用分别占该型号成本的 77.13%、10.34%、12.53%。','Go2 gross margin averaged 36.84% in 2023, 48.89% in 2024 and 49.75% in Jan–Sep 2025. In that last period materials, direct labour and manufacturing overhead were 77.13%, 10.34% and 12.53% of model cost.',['C3_GM','C3_MAT']],
        ['同期间 Go 系列平均单位成本约 0.97 万元、毛利率 50.51%，涵盖 Go1、Go2、Go2-W。替换电池按美元零售价记录在 10 号。各配置的单机物料成本仍待核。','Over the same period the Go series averaged CNY 9,700 unit cost and 50.51% gross margin across Go1, Go2 and Go2-W. Retail replacement pack prices are recorded under 10. Hardware BOMs by edition remain unverified.',['C3_SERIES','C3_PACK']],[
  "宇树招股书列 2023、2024、2025 年四足机器人销量分别为 3,121、7,136、23,037 台，平均售价分别为 3.83、3.23、3.03 万元，毛利率分别为 43.71%、51.65%、56.72%。",
  "Unitree's prospectus lists 3,121, 7,136 and 23,037 quadrupeds sold in 2023, 2024 and 2025 respectively, at average prices of CNY 38,300, 32,300 and 30,300. Corresponding gross margins were 43.71%, 51.65% and 56.72%.",
  [
    "REV_26",
    "REV_27"
  ]
]],
      editions:goEditions
    }
  };
  for(const [id,[title,en,url,locator,enLocator,publisher,enPublisher]] of Object.entries(candidateSources)){
    ledger.sources[id]={title:pair(title,en),url,locator:pair(locator,enLocator),publisher:publisher?pair(publisher,enPublisher):id==='C3_AWARD'?pair('安徽省科学技术馆','Anhui Science Museum'):pair('宇树科技','Unitree Robotics'),type:pair('公开资料','Public source')};
  }
  // AimDK also identifies the modules, positions and maximum configurable frequency.
  ledger.sources.R118.alternate=ledger.sources.X2_FORSENSE.url;
  reviewedParts.x2['09'].refs=['XS','X2_FORSENSE','R118'];
  ledger.sources.S2BATMAN.alternate=ledger.sources.S2_V1PC.url;
  reviewedParts.s2['07'].refs.push('SI');
  const scopeNote=pair('配置与证据范围','Configuration and evidence scope');
  const noCost=pair('单机硬件成本尚无可核分母。下表按现有编号列出成本证据，整机图显示部件位置。','A verified per-robot hardware denominator is unavailable. The ledger lists the evidence by component and the drawing shows part locations.');
  const unpriced=pair('量产单价待核','Production unit cost unverified');
  const notFitted=pair('标准本体未配','Absent from the standard body');
  const packRetail=pair('替换整包零售价：BT2-05 为 500 美元，BT2-06 为 700 美元（2026-12-06）。出厂采购价待核。','Retail replacement packs on 6 Dec 2026: USD 500 for BT2-05 and USD 700 for BT2-06. Factory purchase prices remain unconfirmed.');
  const bundled=pair('随电池包核算，电芯采购价待核。','Counted within the pack. Cell purchase price unconfirmed.');
  function cost(m,p){if((m==='go2'||m==='x30')&&p==='13')return notFitted;if(m==='go2'&&p==='10')return packRetail;if(p==='11')return bundled;return unpriced;}
  const costBasis = {
  "01": [
    "通用预算应把原配雷达与外挂雷达分开计数；发射、接收和惯导随各自的模组核算。",
    "Count stock and add-on lidar separately. Transmitter, receiver and IMU costs belong to their respective modules."
  ],
  "02": [
    "按安装位置和模组数量计；深度芯片随相机模组核算。",
    "Count camera modules at each position. The depth processor belongs to its camera assembly."
  ],
  "03": [
    "运存随所在计算板；内置主机与外接开发机分项计。",
    "Attribute DRAM to its board and separate the onboard and external computers."
  ],
  "04": [
    "主板自带端口随板核算，单独采购的接口板另列。",
    "Onboard ports belong to their board. Count a separately purchased interface board separately."
  ],
  "05": [
    "先确认计算板是否随附风扇、散热器及导热件。",
    "Check whether cooling hardware is supplied with the compute board."
  ],
  "06": [
    "按所在主机取存储器价格，单板报价可能已含存储。",
    "Identify the host for the flash; its price may already be included in the board."
  ],
  "07": [
    "运控与通用计算共用板卡的部分只计一次。",
    "Count a board shared by motion and general computing once."
  ],
  "08": [
    "按域控板、收发器和线缆的实际交付范围归集。",
    "Distinguish domain controllers, transceivers and cables by delivery scope."
  ],
  "09": [
    "本体惯导与雷达内置惯导分开核算。",
    "Separate the body IMU from an IMU integrated in lidar."
  ],
  "10": [
    "整包报价含哪些电芯和 BMS 需按同一包号核对。",
    "Use the same pack part number to establish which cells and BMS are included."
  ],
  "11": [
    "只有整包价格时，电芯随 10 号核算。",
    "When only the full pack is priced, its cells are included under 10."
  ],
  "12": [
    "板上电源管理芯片已含于板卡报价时不重复列价。",
    "Avoid counting a board-mounted PMIC again when it is included in the board price."
  ],
  "13": [
    "按实际安装的末端和件数核算；选装机械臂与标准本体分列。",
    "Count fitted end effectors and their quantities; optional arms are separate from the stock body."
  ],
  "14": [
    "须查轴位、减速比、件数及关节总成报价范围。",
    "Identify axis, ratio, quantity and the scope of the complete joint quotation."
  ],
  "15": [
    "区分裸电机价格与含传动、编码器的关节总成价。",
    "Separate the bare motor from a joint quoted with gearing and encoder."
  ],
  "16": [
    "若编码器已随关节报价，归入对应关节总成。",
    "Attribute an encoder already included in a joint quote to that assembly."
  ],
  "17": [
    "区分关节随附驱动板与独立采购的驱动板。",
    "Distinguish integrated drive boards from independently purchased boards."
  ],
  "18": [
    "机身骨架、外壳与各关节内部的结构件分列。",
    "Separate the frame and outer shell from structures inside individual joints."
  ],
  "19": [
    "本体、关节与计算舱的散热件按安装位置核对。",
    "Allocate cooling hardware by location: body, joints and compute bay."
  ],
  "20": [
    "确认线束报价是否已经包含两端端子和接插件。",
    "Check whether a harness quotation already includes its terminals and connectors."
  ],
  "Q01": [
    "量产足端和售后替换件价格分列；单脚与全机四脚分别计量。",
    "Separate factory and replacement feet and distinguish the price of one foot from a set of four."
  ],
  "Q02": [
    "先确认具体配置装有独立测力器件，再计数量和成本。",
    "Establish that the edition has a distinct force sensor before assigning quantity or price."
  ]
};
  function basisFor(m,p){
    return m==='x2' && p==='13' ? pair('按实际交付的手型、数量和选件报价核算。','Use the delivered hand model, quantity and option quote.') : pair(...costBasis[p]);
  }
  function costRefs(m,p){return m==='go2'&&p==='10'?['C3_PACK','GOBMAN']:reviewedParts[m][p].refs;}
  const unknown=pair('此配置的具体装机或部件读数待核。其他配置的证据可在下方逐条查看。','Installation or part readings on this edition remain unconfirmed. Other editions are documented below.');
  const eduNoSense=pair('EDU 原厂配置表未配这一感知模组。具体加装件以交付清单为准。','The standard EDU sensor table omits this module. An individual retrofit requires its delivery list.');
  const eduCompute=pair('EDU 原配 RK3588 运控机 PC1；无内置 PC2 或 PC3。外接电脑按具体订单另列。','EDU ships with the RK3588 PC1 motion computer. PC2 and PC3 are not built in; an external computer is order-specific.');
  const x2ByEdition={
    '01':[null,null,eduNoSense],'02':[null,null,eduNoSense],'03':[null,null,eduCompute],
    '04':[pair('Ultra 有两个 USB-A、两个 USB-C、两个千兆网口。','Ultra has two USB-A, two USB-C and two gigabit Ethernet ports.'),pair('焕新版有三个 USB-C 和两个千兆网口。两个 USB-C 接 Orin，一个接 RK3588。','Refreshed: three USB-C and two gigabit Ethernet ports. Two USB-C connect to Orin and one to RK3588.'),pair('EDU 有一个 USB-C 和一个千兆网口。','EDU has one USB-C and one gigabit Ethernet port.')],
    '06':[null,null,eduCompute],'07':[null,null,eduCompute],'09':[null,null,unknown],
    '10':[unknown,null,null],'13':[unknown,null,unknown],'14':[unknown,null,unknown],'15':[unknown,null,unknown],'16':[unknown,null,unknown],
    '18':[null,null,null],'20':[unknown,null,unknown]
  };
  // A factory specification, an accessory and a lab unit are distinct evidence scopes.
  const editionNotes = {
    s2:{
      '01':{I:['工业机头部采用被动双 RGB 估深。机身其他位置是否安装独立雷达仍待确认。','The industrial head uses passive RGB stereo. A separate lidar elsewhere remains unconfirmed.','SI']},
      '02':{I:['工业头部使用双 RGB，厂方图可定位腰前和体后相机；工业交付批次品牌仍待确认。','The industrial head uses two RGB cameras. The manufacturer locates the waist and rear cameras; batch-specific brands remain unconfirmed.','SI S2_MAP'],E:['开发手册列腰前、体后各一台奥比中光 Gemini 2 L。','The development manual identifies one Orbbec Gemini 2 L at the front waist and one at the rear.','S2_RGBD S4_SDK30']},
      '03':{I:['产品手册 V1.0 列 x86 与 Jetson Orin。具体工业交付批次及模组料号待核。','The V1.0 manual lists x86 and Jetson Orin. Industrial delivery batches and module numbers remain unconfirmed.','S2_V1PC'],E:['EDU 硬件表列 x86 与 Jetson Orin；具体模组、内存档和功耗模式待核。','EDU lists x86 and Jetson Orin. Module number, memory tier and power mode remain unverified.','SE']},
      '04':{I:['工业位置图标出背部接口，主板和桥接芯片型号待核。','The industrial diagram locates rear ports. Board and bridge IC models remain unverified.','S2_MAP'],E:['开发手册用以太网连接两台机载主机，分别为 x86 PC1 与 ARM PC2。','The development guide connects via Ethernet to x86 PC1 and ARM PC2.','S2_PC']},
      '07':{I:['优必选披露工业协作与运控平台；运控处理器料号待核。','UBTECH documents industrial coordination and motion control. The processor is unidentified.','SI S2_INTERIM'],E:['开发 SDK 指定运控板执行电机控制和订阅，PC1 为 x86 架构。','The SDK places motor control and subscriptions on the motion board; PC1 uses x86.','S4_SDK21 S2_PC']},
      '10':{I:['工业机支持双包切换和约 3 分钟自主换电。每包容量、BMS 原厂待核。','Industrial dual-pack operation supports autonomous swaps in about three minutes. Individual pack capacities and BMS maker remain unverified.','SI'],E:['EDU 标注 48 V、综合续航 2.5 小时；维护资料另列 30 Ah 主电池与 3 Ah 电池。','EDU lists 48 V and 2.5 h combined runtime. Maintenance documentation separately lists 30 Ah main and 3 Ah batteries.','SE S2_SERVICE']},
      '12':{I:['工业版支持双包切换与快充，分路电流与电源器件型号待核。','The industrial model supports pack switching and fast charging. Branch currents and power ICs remain unverified.','SI S2_MAP'],E:['开发接口可读 x86、Orin、腿和腰部分路电流及 MOS 温度，状态上报频率为 4.8 Hz。','Development telemetry reports x86, Orin, leg and waist currents plus MOS temperature at 4.8 Hz.','S2_PWR']},
      '18':{I:['工业双臂在 0–1.8 m 作业高度可搬运 15 kg，载荷中心及持续时间待核。','Industrial two-arm handling reaches 15 kg across 0–1.8 m working height. Load centre and duration are unknown.','SI'],E:['EDU 身高 176 cm，不含灵巧手重 70 kg，双臂最大负载 15 kg。','EDU stands 176 cm tall, weighs 70 kg without hands, and lists a 15 kg two-arm maximum load.','SE']}
    },
    x30:{
      '01':{B:['标准机头尾各两颗固态雷达，四个安装位置可核，具体型号待核。','Two solid-state lidars are mounted at each end of the standard unit. Their models remain unidentified.','D DL'],L:['宾大 X30 Pro 实机的四颗雷达为 Livox MID-360。','Penn identifies four Livox MID-360 units on its X30 Pro.','XLab']},
      '02':{B:['头部标配一台广角相机，双光云台为可选附件。','The stock head carries one wide-angle camera. The dual-sensor gimbal is optional.','D'],L:['宾大公开的视频流为 640×480，传感器的原生分辨率待核。','Penn documents a 640 × 480 stream; native sensor resolution remains unknown.','XLab']},
      '03':{B:['标准本体配运控、感知两台 RK3588。','The stock motion and perception computers both use RK3588.','D'],A:['官方选装智能控制器增加 RK3588 导航主机。','The official optional controller adds an RK3588 navigation computer.','D'],L:['宾大 Pro 感知板为 Firefly AIO-3588Q；另有 x86-64 导航主机。','Penn identifies Firefly AIO-3588Q perception and x86-64 navigation on its Pro.','XLab XFire']},
      '04':{B:['本体有两组对外网口。','The body provides two external Ethernet connections.','XI'],A:['控制器另有带电源输出的 LAN 口与两个 USB 2.0 口。','The controller adds powered LAN connections and two USB 2.0 ports.','XI']},
      '06':{B:['运控与感知主机分别配 32、64 GB 存储和 4、8 GB 运行内存。','Motion and perception list 32 and 64 GB of storage and 4 and 8 GB of RAM respectively.','D'],A:['官方选装导航主机配 16 GB 运行内存和 256 GB 存储。','The official optional navigation computer lists 16 GB RAM and 256 GB storage.','D'],L:['宾大导航主机采用 x86-64，其存储料号与容量待核。','Penn uses x86-64 navigation. Its drive model and capacity remain unverified.','XLab']},
      '07':{B:['运控主机为 RK3588，配 4 GB LPDDR4x 与 32 GB eMMC。','The motion computer uses RK3588 with 4 GB LPDDR4x and 32 GB eMMC.','D'],L:['宾大文档将步态与平衡控制归到运控主机。','Penn assigns gait and balance to the motion computer.','XLab']},
      '12':{B:['本体对外供电为 72 V，总输出限制为 600 W。','The body supplies 72 V externally, with a 600 W aggregate limit.','XI'],A:['控制器 12 V、24 V 供电网口上限分别为 36 W、72 W；独立 24 V 口上限 480 W。仍受上游总功率限制。','Powered LAN outputs are limited to 36 W at 12 V and 72 W at 24 V; the dedicated 24 V port is limited to 480 W. The upstream aggregate limit also applies.','XI']},
      '20':{B:['本体两组外接网口的触点和线色见接口手册，内部线束供应商待核。','The manual specifies pinouts and colours for both body Ethernet ports. The internal harness supplier is unverified.','XI'],A:['控制器供电网口逐口列针脚与信号，线束供应商待核。','Controller powered LAN pinouts and signals are documented. The harness supplier remains unknown.','XI']}
    }
  };
  function addScopedEditions(m,p,record,f) {
    const previous=record.variants||[];
    const labels=[...new Set([...profiles[m].editions,...previous.map(v=>v.label)])];
    const eduParts=['06','08','09','11','13','15','16','17'];
    const industrialParts=['05','19'];
    record.variants=labels.map(label=>{
      const old=previous.find(v=>v.label===label);
      const key=({'工业版':'I','工业版 V1.0':'I','EDU':'E','标准本体':'B','选装智能控制器':'A','宾大 X30 Pro 样机':'L'})[label];
      const spec=editionNotes[m][p]?.[key];
      if(spec) return {...old,label,division:old?.division||'待核',summary:pair(spec[0],spec[1]),boundary:f.gap[0],refs:spec[2].split(' ')};
      if(old&&(old.summary||old.boundary))return {...old,summary:old.summary||old.boundary};
      const applies=m==='s2'?(key==='E'&&eduParts.includes(p)||key==='I'&&industrialParts.includes(p)):key==='B';
      if(applies)return {label,division:'待核',summary:f.claim[0],boundary:f.gap[0],refs:f.refs};
      return {label,division:'此配置未核实',summary:unknown,boundary:f.gap[0],refs:f.refs};
    });
  }

  for(const [m,parts] of Object.entries(reviewedParts)){
    for(const [p,f] of Object.entries(parts)){
      const r=ledger.records[m][p];
      r.summary=pair(...f.claim);pair(...f.scope);r.four[3]=pair(...f.gap);
      r.refs=[...new Set([...r.refs,...f.refs])];
      if(m==='s2'||m==='x30')addScopedEditions(m,p,r,f);
      if(m==='x2'){
        const old=r.variants||[];
        r.variants=profiles.x2.editions.map((label,i)=>{
          const existing=old.find(v=>v.label===label);
          const specific=x2ByEdition[p];
          const summary=existing?.summary || (specific ? specific[i]??r.summary : unknown);
          return {...existing,label,summary,division:existing?.division||(summary===unknown?'此配置未核实':r.division),
            boundary:existing?.boundary||f.gap[0],refs:[...new Set([...(existing?.refs||[]),...f.refs])]};
        });
      }
    }
  }
  const missingWork=pair('现有资料尚未落实本配置的设计、装配与直接供货分工。','The available evidence does not establish design, assembly or direct supply for this edition.');
  function scopedGap(m,p,v,f){
    if(v.boundary && v.boundary!==f.gap[0])return v.boundary===v.summary?'':v.boundary;
    if(v.summary===unknown || v.summary===eduNoSense)return '';
    if(m==='s2'){
      if(p==='10' && v.label==='EDU')return pair('两块电池在这套 EDU 上的包厂、BMS 型号及各自承担的负载待核。','The pack makers, BMS models and load allocation between the two EDU batteries remain unverified.');
      if(p==='02' && v.label==='EDU')return pair('两台 Gemini 2 L 在这批 EDU 上的交付渠道与实机采集设置待核。','The delivery channel and capture settings for the two Gemini 2 L cameras on this EDU batch remain unverified.');
      if(p==='03')return pair('该配置的计算模组料号、内存档与功耗模式待核。','Module numbers, memory tiers and power modes remain unverified for this edition.');
      if(p==='04')return pair('本配置的接口板、桥接芯片和实测速率待核。','Interface board, bridge ICs and measured link speeds remain unverified for this edition.');
    }
    if(m==='x30'){
      if(p==='01' && v.label===labEdition)return pair('宾大样机的安装批次与雷达采购渠道待核。','The installation batch and lidar purchase channel for the Penn unit remain unverified.');
      if(p==='02')return pair('这套配置的相机原生分辨率、模组料号与装配方待核。','Native resolution, module number and assembler for this camera configuration remain unverified.');
      if(p==='03')return pair('该配置主机的具体 PCB 版次与交付清单待核。','The PCB revision and delivery manifest for this configuration remain unverified.');
    }
    if(m==='x2'){
      if(p==='01')return pair('该配置雷达的采购批次、成交渠道待核。','Procurement batch and transaction channel for this lidar remain unverified.');
      if(p==='03'||p==='07')return pair('本配置运控机的板卡版次与直接装配方待核。','The motion computer board revision and direct assembler for this edition remain unverified.');
      if(p==='09')return pair('该配置实际使用的量程档位与上报频率待核。','The configured range and reporting frequency on the installed unit remain unverified.');
      if(p==='18')return pair('该交付批次的胸架与机壳加工方待核。','The chest-frame and enclosure fabricators for this batch remain unverified.');
    }
    return v.boundary||'';
  }
  for(const [m,parts] of Object.entries(reviewedParts)){
    for(const [p,f] of Object.entries(parts)){
      for(const v of ledger.records[m][p].variants||[]){
        if(v.summary===unknown){
          const source=m==='s2'?(v.label===education?'SE':'SI'):m==='x30'?(v.label===labEdition?'XLab':'D'):'XT';
          v.refs=[source];
        }
        if(m==='x2' && v.summary===eduNoSense)v.refs=['XS','XT'];
        if(m==='x2' && p==='18'){
          const dof=({[ultra]:[30,1],[refreshed]:[31,2],EDU:[29,0]})[v.label];
          if(dof)v.summary=pair('AimDK 列本配置机身主动自由度 '+dof[0]+' 个，其中颈部 '+dof[1]+' 个。','AimDK lists '+dof[0]+' active body degrees of freedom for this edition, including '+dof[1]+' in the neck.');
        }
        if(m==='go2'){
          v.summary=v.summary||v.boundary;
          // Older edition records describe either specifications or manufacturer processes.
          v.work=v.boundary!==v.summary?v.boundary:'';
          v.gap='';
        }else{
          v.gap=scopedGap(m,p,v,f);
          v.work=v.division==='此配置未核实'||v.summary===unknown?'':missingWork;
          if(m==='x2'&&p==='13'&&v.label===refreshed)v.work=pair('配置资料列出可选末端；交付哪款、由谁装配，仍须核对订单。','The configuration documents list optional end effectors. The order is needed to identify the delivered hand and its assembler.');
          if(m==='x2'&&p==='15'&&v.label===refreshed)v.work=pair('智元披露 PowerFlow 电机设计；各轴电机的绕组与制造商待核。','AGIBOT reports its PowerFlow motor design. Winding and manufacturing suppliers remain unverified by axis.');
          if(m==='x30'&&p==='01'&&v.label===labEdition)v.work=pair('宾大实机资料识别到 Livox 雷达。采购渠道及安装方待核。','The Penn unit identifies Livox lidar. The purchase channel and installer remain unverified.');
          if(v.division==='不适用' || v.summary===eduNoSense)v.work='';
          if(m==='x2' && v.summary===eduNoSense)v.division='不适用';
          if(m==='s2'&&v.label==='EDU'&&p==='02')v.work=pair('开发手册识别到奥比中光相机模组；装配与采购环节仍待交付资料确认。','The development guide identifies Orbbec camera modules. Delivery evidence is still needed for final assembly and purchasing.');
          if(m==='s2'&&v.label==='EDU'&&p==='10')v.work=pair('EDU 手册描述整机电源规格，维护资料列出两块电池。','The EDU manual documents system power specifications; the service documentation lists two batteries.');
          if(m==='x30'&&p==='03'&&v.label===labEdition)v.work=pair('宾大记录识别到 Firefly 感知板，导航主机的采购与改装分工待核。','Penn identifies the Firefly perception board. Procurement and modification of the navigation computer remain unverified.');
        }
      }
    }
  }


  // The references belong to the particular configuration. A product listing can
  // identify a module without identifying the company that built the whole board.
  function documentWork(m,p,labels,division,zh,en,refs){
    const work=pair(zh,en);
    for(const label of labels){
      const v=ledger.records[m][p].variants.find(entry=>entry.label===label);
      v.division=division;v.work=work;v.workRefs=refs;
    }
  }
  documentWork('x2','01',flagships,'外购成品','两款旗舰的胸前雷达均使用速腾聚创 E1R 模组，由智元接入感知系统。直接供货渠道待核。','Both flagships integrate RoboSense E1R lidar in the chest. The direct supply channel remains unverified.',['XS','XT']);
  documentWork('x2','02',flagships,'外购成品','智元的两款旗舰采用外部品牌相机：RGB-D 模组为奥比中光 Gemini 335，前视双目模组列森云。采购渠道待核。','Both flagships integrate external cameras, including an Orbbec Gemini 335 RGB-D module and a SENSING front stereo module. The purchasing channel remains unverified.',['XS']);
  documentWork('x2','09',flagships,'外购成品','手册列胸部与胯部的原极惯性模组。可识别模组品牌；芯片来源和直接交易方待核。','The manual identifies Forsense inertial modules in the chest and hip. The internal IC source and direct seller remain unverified.',['XS','X2_FORSENSE']);
  documentWork('x2','03',flagships,'混合分工','智元把运控、交互和开发分配给三块计算单元；其中开发单元采用英伟达 Jetson Orin NX。各整板的制造商待核。','AGIBOT assigns motion, interaction and development to three computers. The development unit uses NVIDIA Jetson Orin NX. Board manufacturers remain unverified.',['XC','XT']);
  documentWork('x2','03',[edu],'混合分工','智元将瑞芯微 RK3588 运控机 PC1 集成进 EDU；原厂配置只有 PC1。整板设计与装配方待核。','AGIBOT integrates the Rockchip RK3588 PC1 motion computer in EDU. PC1 is the only factory-installed computer. Board design and assembly remain unverified.',['XC']);
  documentWork('x2','07',flagships,'混合分工','智元将 PC1 接入整机运动控制系统，并将交互、开发分别交给 PC3、PC2。PC1 主板的制造与直接供货方待核。','AGIBOT integrates PC1 for motion control, PC3 for interaction and PC2 for development. The manufacturer and direct supplier of the PC1 board remain unverified.',['XC','XT']);
  documentWork('x2','07',[edu],'混合分工','EDU 由智元集成瑞芯微平台的 PC1 执行整机运控。手册未识别板卡制造方。','AGIBOT integrates a Rockchip-based PC1 for EDU motion control. The manual does not identify the board manufacturer.',['XC']);
  documentWork('x2','18',[...flagships,edu],'待核','手册按配置列出机身自由度。蓝思披露承接灵犀系列整机制造，这一披露未细分本配置的结构设计、机壳加工和总装分工。','The manual specifies body degrees of freedom by edition. Lens Technology reports manufacturing for the Lingxi series, without assigning structural design, enclosure fabrication or assembly for this edition.',['XT','X2_LENS']);
  documentWork('x2','20',[refreshed],'待核','产品资料列中空走线和外设电源座型号。连接器可识别，整机线束的设计、加工与装配方待核。','The product documents identify internal cable routing and the external power connector. Whole-harness design, fabrication and assembly remain unverified.',['XJ','X2_EXT','AMXT']);
  documentWork('s2','03',[education],'混合分工','优必选在 EDU 中集成 x86 与英伟达 Jetson Orin 算力平台。硬件表未列整板制造方或具体模组档位。','UBTECH integrates x86 and NVIDIA Jetson Orin compute platforms in EDU. Its hardware table does not identify the board manufacturer or module tier.',['SE']);
  documentWork('s2','03',['工业版 V1.0'],'混合分工','工业版 V1.0 手册列出优必选系统使用的 x86 与 Jetson Orin 平台。具体交付批次的整板供应商待核。','The industrial V1.0 manual lists x86 and Jetson Orin platforms in the UBTECH system. The board supplier for a particular delivery batch remains unverified.',['S2_V1PC']);
  documentWork('s2','13',[education],'待核','优必选开放三代与四代手的控制接口。接口资料可核对手型和控制方式；该批 EDU 实装哪一代、谁制造内部零件，仍须核对交付记录。','UBTECH documents control interfaces for third- and fourth-generation hands. Delivery records are needed to establish the generation fitted to a particular EDU and the makers of its internal parts.',['SJ','S2_H3','S2_H4']);
  documentWork('x30','03',[accessoryEdition],'混合分工','云深处将瑞芯微 RK3588 用作选装智能控制器的导航主机。可确认其在整机中的用途；主板设计与装配方待核。','DEEP Robotics assigns a Rockchip RK3588 navigation host to the optional intelligent controller. Board design and assembly remain unverified.',['D']);
  // These part-level capabilities also apply to the EDU with the Revo 2 hand.
  // The corresponding evidence describes the robot platform, independently of the hand.
  const baseG1='G1 基础版', revoG1='G1 EDU（强脑 Revo 2）';
  for(const p of ['01','02','03','10','11','15','16','18','19']){
    const r=ledger.records.g1[p];
    const eduPlatform=r.variants.find(v=>v.label==='G1 EDU（无手）');
    r.variants.push({...eduPlatform,label:revoG1});
  }
  const baseTeardownRows=[
  [
    "08",
    "基础版拆机记录了关节 CAN 通信与线路。",
    "The base teardown documents joint CAN communication and wiring.",
    "收发芯片原厂和该版接口板的设计、贴片分工待核。",
    "The transceiver maker and design and assembly roles for this interface board are unconfirmed.",
    "UT_GLINK"
  ],
  [
    "12",
    "中邮对基础版的 BOM 估算把电源控制分列为 PDU、DC/DC 和其他三项。",
    "The base-edition BOM estimate lists the PDU, DC/DC conversion and other power-control costs separately.",
    "该样机配电板的设计、加工与器件采购分工待核。",
    "Design, assembly and component sourcing for this sample’s power distribution board remain unconfirmed.",
    "CPG1P12"
  ],
  [
    "17",
    "基础版样机的小腿小关节可见电机驱动板。",
    "The base teardown shows a motor driver board in the lower-leg joint.",
    "这块驱动板的设计、贴片方和芯片料号待核。",
    "The designer, board assembler and IC part numbers for this driver board remain unconfirmed.",
    "UT_GDR"
  ],
  [
    "20",
    "基础版样机中可识别关节线束和 XT30 接口。",
    "The base teardown identifies joint wiring and an XT30 connector.",
    "这套线束的设计、加工方和具体端子料号待核。",
    "The designer, fabricator and terminal part numbers of this harness remain unconfirmed.",
    "UT_GLINK"
  ]
];
  for(const [p,zh,en,gap,gapEn,ref] of baseTeardownRows){
    const boundary=pair(gap,gapEn);
    ledger.records.g1[p].variants.unshift({label:baseG1,division:'待核',summary:pair(zh,en),boundary,refs:[ref]});
  }
  const baseFacts={
    '04':['基础版样机拆机识别到计算接口板；板上桥接芯片及各接口实测速率待核。','The base teardown identifies a compute interface board. Its bridge IC and measured per-port throughput remain unverified.'],
    '10':['基础版使用 9 Ah 快拆电池包；宇树列出的约两小时续航是整机指标。','The base model uses a removable 9 Ah battery. Unitree’s approximately two-hour runtime refers to the robot.'],
    '11':['宇树采购电芯并组包；现有资料没有识别这台基础版样机的电芯料号。','Unitree buys cells and assembles battery packs. The cell part number in the base teardown unit is unconfirmed.'],
    '16':['基础版配置表列双编码器。单台样机的测角芯片和测量精度仍待确认。','The base specification lists dual encoders. The angle-sensing IC and measurement accuracy on the teardown unit remain unverified.'],
    '18':['基础版机身高约 1.32 米、重约 35 千克，原厂表列 23 个关节自由度。','The base robot is about 1.32 m tall and weighs about 35 kg. The manufacturer lists 23 joint degrees of freedom.'],
    '19':['宇树列基础版采用局部风冷；拆机图中的导热件对应报告所拆样机。','Unitree specifies local air cooling on the base edition. The pictured heat spreaders belong to the teardown unit.']
  };
  for(const [p,fact] of Object.entries(baseFacts)){
    const r=ledger.records.g1[p];
    const caps=capabilityParts[p].models.g1.filter(row=>row.editions?.includes(baseG1));
    r.variants.unshift({label:baseG1,division:r.division,summary:pair(...fact),boundary:r.boundary,
      refs:[...new Set([...r.refs,...caps.flatMap(row=>row.sources)])]});
  }
  for(const p of ['01','02']){
    for(const v of ledger.records.g1[p].variants){
      if(v.label.startsWith('G1 EDU'))v.summary=p==='01'
        ?pair('G1 EDU 的原厂配置列三维激光雷达，具体型号待核。','The G1 EDU specification lists a 3D lidar. Its model remains unverified.')
        :pair('G1 EDU 的原厂配置列深度相机，具体型号待核。','The G1 EDU specification lists a depth camera. Its model remains unverified.');
      if(v.label===baseG1){
        v.summary=p==='01'
          ?pair('中邮所拆的一台基础版 G1 使用览沃 MID-360。','China Post Securities identified a Livox MID-360 in one base G1.')
          :pair('中邮所拆的一台基础版 G1 使用 RealSense D435i 深度相机。','China Post Securities identified a RealSense D435i depth camera in one base G1.');
        v.refs=[...new Set([...v.refs,'G1T'])];
      }
    }
  }
  function refs(ids){return '<div class="refs">'+sourceLinks(ids)+'</div>';}
  function statements(rows){return rows.map(([zh,en,ids])=>'<p>'+esc(pair(zh,en))+'</p>'+refs(ids)).join('');}
  function overview(m){
    const profile=profiles[m];
    const lead=G1Cost.lead(model[m].name,pair(...profile.lead),profile.keys.map(([z,e,v])=>[pair(z,e),v]),pair(...profile.by));
    const links=profile.editions.map(label=>{
      const p=profile.entryPart||(m==='x2'?'03':'10');
      return '<a href="#/'+m+'/'+p+'?viewcfg='+encodeURIComponent(label)+'">'+esc(label)+'</a>';
    }).join(' · ');
    const enumeration=idsFor(m).map(p=>'<tr><th><a href="#/'+m+'/'+p+'"><b>'+p+'</b> '+esc(partName(m,p))+'</a></th><td>'+esc(cost(m,p))+'<small>'+esc(basisFor(m,p))+'</small></td></tr>').join('');
    const sys=[...DepthAtlas.tree(m).values()].filter(n=>!n.parent).map(n=>'<a data-object-link="'+esc(n.id)+'" href="#/'+m+'/'+n.p+'?node='+n.id+'">'+esc(n.title)+'</a>').join(' · ');
    return '<div class="bom-overview">'+lead+refs(profile.sources||(m==='x2'?['XT','C3_PRICE']:['GO','C3_GM']))+
      statements(profile.specs)+'<div class="refs"><strong>'+esc((m==='x2'||m==='x30')?pair('按配置查看计算模组','Compute by edition'):pair('按配置查看电池','Battery by edition'))+'</strong> '+links+'</div>'+
      G1Cost.fold('finance','售价与毛利率','Pricing and gross margin',statements(profile.finance))+
      '<h3>'+esc(pair('单机硬件成本','Per-robot hardware cost'))+'</h3><p>'+esc(noCost)+'</p>'+
      G1Cost.fold('ledger','按编号查看成本依据','Component cost ledger','<table class="bom-table candidate-ledger"><thead><tr><th>'+esc(pair('编号／部件','No. / component'))+'</th><th>'+esc(pair('成本口径','Cost basis'))+'</th></tr></thead><tbody>'+enumeration+'</tbody></table>')+
      G1Cost.fold('systems','按系统浏览','Browse by system',sys)+'<div class="actionbar"><button data-act="division">查看自研与外购分工</button><button data-act="sources">资料索引</button></div></div>';
  }
  function noteFor(m,id,cfg){
    const note=reviewedNodeNotes[m]?.[id];
    return note && (!cfg || !note.editions || note.editions.includes(cfg)) ? note : null;
  }
  function evidenceText(m,n,cfg,existingRefs=[]){
    const note=noteFor(m,n.id,cfg);
    if(!note || note.inCost)return (n.detail?'<p>'+esc(n.detail)+'</p>':'')+(existingRefs?.length?refs(existingRefs):'');
    const text=note.byEdition?.[cfg]||note.text;
    const added=text?esc(pair(...text)):'';
    const lead=note.leadByEdition?.[cfg];
    if(lead)return '<p>'+esc(pair(...lead))+'</p>'+refs(note.refs)+
      '<p><strong>'+esc(pair('不同配置的处理器资料','Processor references across editions'))+'</strong></p>'+
      '<p>'+esc(n.detail)+'</p>'+(existingRefs.length?refs(existingRefs):'')+'<p>'+added+'</p>'+refs(note.refs);
    const both=[...new Set([...(existingRefs||[]),...note.refs])];
    if(note.separate){
      const label=m==='x2'&&n.id==='c15-ntgnb8'?'<strong>'+esc(pair('旗舰焕新版电机资料','Refreshed flagship motor documentation'))+'</strong> · ':'';
      return (n.detail?'<p>'+label+esc(n.detail)+'</p>':'')+(existingRefs?.length?refs(existingRefs):'')+
      '<p>'+added+'</p>'+refs(note.refs);
    }
    return (n.detail||added?'<p>'+esc(n.detail||'')+(added?' <span>'+added+'</span>':'')+'</p>':'')+refs(both);
  }
  function numberedNote(m,n,cfg){
    const note=noteFor(m,n.id,cfg);
    const text=note?.byEdition?.[cfg]||note?.text;
    return note?(text?'<p>'+esc(pair(...text))+'</p>':'')+refs(note.refs):'';
  }
  function research(m,n,cfg){
    const f=reviewedParts[m]?.[n.p];if(!f)return '';
    if(n.id!=='p'+n.p){
      const note=noteFor(m,n.id,cfg);
      const costNote=note?.inCost?'<p>'+esc(pair(...note.text))+'</p>'+refs(note.refs):'';
      if(n.parent&&m==='go2'&&['c10-1a1q24n','c10-4qssgs'].includes(n.id))return '<div class="bom-part"><p>'+esc(packRetail)+'</p>'+refs(['C3_PACK','GOBMAN'])+'</div>';
      if(!n.display && n.parent && n.scope && n.id!=='p'+n.p)
        return G1Cost.fold('component-cost','部件成本依据','Component cost basis','<p>'+esc(basisFor(m,n.p))+'</p><p>'+esc(unpriced)+'</p>'+refs(costRefs(m,n.p))+costNote);
      return '';
    }
    const v=cfg&&ledger.records[m][n.p].variants?.find(x=>x.label===cfg);
    const labCamera=m==='x30' && n.p==='02' && cfg===labEdition;
    const costSection=labCamera ?
      '<section class="bom-part candidate-cost"><small>'+esc(pair('本编号成本','Component cost'))+'</small><p>'+esc(pair('宾大记录了前视视频流。该样机的相机模组、采购价格及是否含深度处理器待核。','Penn documents the forward video stream. The camera assembly, purchase price and presence of a depth processor remain unverified for this unit.'))+'</p>'+refs(['XLab'])+'</section>' :
      '<section class="bom-part candidate-cost"><small>'+esc(pair('本编号成本','Component cost'))+'</small><p>'+esc(m==='x2' && cfg==='EDU' && ['01','02'].includes(n.p) ? pair('原配未装；后装价格待核。','Not fitted as standard. Retrofit price unverified.') : m==='x2' && n.p==='13' && flagships.includes(cfg) ? pair('选配整手按交付报价核算，基础配置不计入该选件。','Price the optional hand against the delivery quote. It is excluded from the base configuration.') : cost(m,n.p))+'</p><p>'+esc(basisFor(m,n.p))+'</p>'+(m==='go2'&&n.p==='10'?refs(costRefs(m,n.p)):'')+'</section>';
    return '<div class="refs candidate-sources">'+sourceLinks(v?.refs||f.refs)+'</div>'+numberedNote(m,n,cfg)+
      (!cfg?'<details class="bom-fold" data-cap-open="review-scope"><summary>'+esc(scopeNote)+'</summary><p><strong>'+esc(f.scope[0])+'</strong></p>'+refs(f.refs)+'<p>'+esc(f.gap[0])+'</p></details>':'')+
      costSection;
  }
  function title(m,n,cfg){
    const scoped=reviewedNodeNotes[m]?.[n.id]?.titleByEdition?.[cfg];
    return scoped?pair(...scoped):n.title;
  }
  return {title,has:m=>Object.hasOwn(profiles,m),overview,research,evidenceText,editions:profiles.x2.editions,flagships};
})();

Object.assign(window.ATLAS_EN,{'旗舰版感知与计算资料':'Flagship sensor and computer evidence','选配末端，具体订单待核':'Optional tooling; specific order unconfirmed','Ultra · 旗舰焕新版 · EDU':'Ultra · Refreshed flagship · EDU'});
