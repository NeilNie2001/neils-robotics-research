/* One record per measured configuration. Section views, product views and peer tables share these values. */
const capabilityParts = {
  "10": {fields: ["单次整机续航","电池包","补能方式或充电器"], models: {
    g1: [
      {"config":"基础 / EDU · 产品页","values":["约2 h","9 Ah · 13串","快拆"],"sources":["G1","UT_GPK","G1BMAN"],"notes":["官网未给负载与速度，列充电器54 V / 5 A。宇树组包并开发BMS。","另一份电池手册镜像列46.8 V、421.2 Wh，配54.6 V / 5.5 A充电器，充电约1.5 h；按该手册配套理解。"],"node":"c10-129g9kk","editions":["G1 基础版","G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"旗舰焕新版","values":["约2 h @ 0.5 m/s","开发手册约421 Wh / 产品册约500 Wh¹","充电≤1.5 h²"],"sources":["XT","X2_BROCHURE"],"notes":["连续行走。¹ 开发手册约421 Wh，产品册约500 Wh，包号尚未对应。² 开发手册配54.6 V / 10 A充电器。"],"node":"c10-67tg93"}
    ],
    s2: [
      {"config":"V1.0 手册","values":["2.5 h · 综合续航","48 V · 系统电压","54 V / 8 A 充电"],"sources":["S2BATMAN","S2_V1PC"],"notes":["手册未给负载、速度或与工业双电池的包号对应关系。"]},
      {"config":"工业双电池","values":["该配置待核","双包交替供电","自主换电约3 min"],"sources":["SI"],"notes":["取下一块电池时另一块继续供电。此时间描述换电操作。"],"node":"c10-1lu94os"},
      {"config":"EDU · 电池维护手册","values":["该配置待核","30 Ah 主电池 / 3 Ah 电池","按手册分开维护"],"sources":["S2_SERVICE"],"notes":["手册分别说明两块电池的维护。工业版可热换双包的容量需独立证据。"],"editions":["EDU"]}
    ],
    go2: [
      {"config":"AIR / PRO / X","values":["约1–2 h","8 Ah · 236.8 Wh","33.6 V / 3.5 A"],"sources":["GO","UT_GBAT","GOT","GOBMAN"],"notes":["标准包铭牌29.6 V；续航缺统一载荷、路线。BMS有均衡、温度与短路保护。","申万宏源（2026年11月25日，第14页）写空载1–2 h；华泰（11月11日，第10页）及光大（12月7日，第24页）写约2–4 h。研报未对应包号；表中按原厂配置分档。"],"node":"c10-1a1q24n","editions":["Go2 AIR","Go2 PRO","Go2 X"]},
      {"config":"EDU · 长续航包","values":["约2–4 h","15 Ah · 432 Wh","33.6 V / 9 A"],"sources":["GO","UT_GBAT","GOBMAN"],"notes":["长续航包按电池手册列能量，快充规格依充电器配套。"],"node":"c10-1a1q24n","editions":["Go2 EDU"]}
    ],
    x30: [
      {"config":"标准电池包","values":["4 h 空载 / 2.5 h 载20 kg","72 V · 22.4 Ah","充电2.5–3 h"],"sources":["D","XBat"],"notes":["容量为25 ℃理想条件。快拆，支持自主充电，充电器84 V / 8 A。线路与速度未说明。"]}
    ],
  }},
  "11": {fields: ["已知的电芯或监测能力","单体性能"], models: {
    g1: [
      {"config":"G1 电池包","values":["外购电芯","料号、容量待核"],"sources":["UT_CEL","UT_AZ"],"notes":["公司客户关系无法对应这块电池。13串和9 Ah均为整包指标。"],"editions":["G1 基础版","G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"电池管理资料","values":["过压、欠压、单体压差","料号、寿命待核"],"sources":["X2_PMU","X2_DIAG"],"notes":["诊断资料证明监控功能。单体容量和循环寿命需电芯料号。"]}
    ],
    s2: [
      {"config":"V1.0 手册","values":["48 V 锂电系统","化学体系待核"],"sources":["S2_V1PC","SE"],"notes":["工业双包电芯原厂、料号及循环寿命仍待核实。"]}
    ],
    go2: [
      {"config":"标准及长续航包","values":["外购电芯","型号、倍率待核"],"sources":["UT_CEL","UT_AZ"],"notes":["8/15 Ah为整包容量。两种包的单体化学体系和寿命分别待核。"],"editions":["Go2 AIR","Go2 PRO","Go2 X","Go2 EDU"]}
    ],
    x30: [
      {"config":"标准电池包","values":["72 V 整包","单体料号待核"],"sources":["D","XCELL"],"notes":["22.4 Ah为整包容量。已知公司交易尚未对应X30内部单体。"]}
    ],
  }},
  "12": {fields: ["配电或外设供电","输出或监控"], models: {
    g1: [
      {"config":"整机配电","values":["整机分路供电","逐路上限待核"],"sources":["G1","DS_FY","UT_MODE"],"notes":["54 V / 5 A描述产品页充电器。板上转换效率、额定电流待实测。"]}
    ],
    x2: [
      {"config":"旗舰焕新版 · 外设","values":["12 V / 3 A · 48 V / 5 A","1 Hz · PMU上报"],"sources":["X2_EXT","X2_PMU"],"notes":["两组数对应不同供电支路。状态话题的刷新周期和保护响应时间分别核实。"],"node":"c12-zslkmp"}
    ],
    s2: [
      {"config":"开发接口","values":["腰、腿、电脑等分路","支路电流、器件温度"],"sources":["S2_PWR"],"notes":["软件可读取状态；单路额定输出待实装板规格。"],"node":"c12-1x56cnu"}
    ],
    go2: [
      {"config":"样机核心板","values":["RK806-1 PMIC","多路低压"],"sources":["GOT"],"notes":["此器件给核心板局部供电，实际各路负载和整机配电上限待核。"],"node":"c12-1p2zu4c"}
    ],
    x30: [
      {"config":"本体外接供电","values":["72 V","≤600 W"],"sources":["XI"],"notes":["外置控制器另有12/24 V接口。600 W适用于本体指定输出。"]},
      {"config":"选装智能控制器","values":["12 V / 24 V","对外总功率≤600 W"],"sources":["XI"],"notes":["12 V LAN口最高36 W，24 V LAN口最高72 W，独立24 V供电口最高480 W。同时使用受总功率限制。"],"editions":["选装智能控制器"]}
    ],
  }},
  "13": {fields: ["手部或选件","动作或负载"], models: {
    g1: [
      {"config":"基础版 / EDU 无手配置","values":["无主动灵巧手","—"],"sources":["G1"],"notes":["主动手属于另列的EDU配置。"],"editions":["G1 基础版","G1 EDU（无手）"]},
      {"config":"EDU · Dex3-1","values":["三指 · 7个主动自由度","最大抓持500 g"],"sources":["UT_DEX","G1"],"notes":["三指自由度为3+2+2。抓持条件为常温、规定掌面方向、直径5 cm硬圆物。手体约710 g；指尖重复定位±2 mm。"],"node":"dex3","editions":["G1 EDU（Dex3-1）"]},
      {"config":"EDU · 因时手","values":["五指 · 6 个主动轴（报告手型）","具体手号待核；被动指尖载荷 8 kg"],"sources":["UT_GOPT","CPG1P10"],"notes":["具体料号尚未对应样机，抓持力和速度待核。"],"node":"c13-1y3x0nj","editions":["G1 EDU（因时手）"]},
      {"config": "EDU · 强脑 Revo 2", "values": ["五指 · 6 个主动轴", "最大抓取 3 kg · 最大抓力 80 N"], "sources": ["CPG1P9", "CPG1P10"], "notes": ["中邮所列手型参数。测试物体和受力方向待核。"], "node": "revo2", "editions": ["G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"OmniHand 灵动款 / 触觉款 · 型号规格","values":["每手10主动 / 16总自由度","五指稳定抓握2 kg¹"],"sources":["X2_HANDSPEC","HANDPDF","X2_END"],"notes":["¹ 智元6月23日版规格书列混合力控下五指稳定抓握2 kg，另列整手负载5 kg。指尖重复定位0.3 mm，最小张开、闭合各0.5 s。具体X2交付手的硬件修订待核。","较早的X2开发手册v0.8.2列最大抓取负载0.5 kg、最大静载1 kg、指尖力典型5 N、重复定位0.5 mm、开合典型0.7 s。两份资料的测量对象和条件不同。","触觉版量程0–20 N、分辨率0.1 N。OmniPicker是另款夹爪。"],"node":"c13-xaupgs"}
    ],
    s2: [
      {"config":"开发文档 · 三 / 四代","values":["拇指侧摆","65.34° / 121°"],"sources":["S2_H3","S2_H4"],"notes":["分别对应第三和第四代。工业交付手部代次仍待确认。"],"node":"c13-56xryw","editions":["EDU"]}
    ],
    go2: [
      {"config":"标准本体","values":["无灵巧手","—"],"sources":["GO","UT_HC"],"notes":["研究用EDU Plus样机可外挂D1机械臂和夹爪，附件负载另计。"],"editions":["Go2 AIR","Go2 PRO","Go2 X","Go2 EDU"]}
    ],
    x30: [
      {"config":"标准本体","values":["无灵巧手","—"],"sources":["D","XM"],"notes":["标准工业机以四脚着地；外挂工具须匹配具体配置。"],"editions":["选装智能控制器","宾大 X30 Pro 样机"]}
    ],
  }},
  "14": {fields: ["传动或轴承","减速比或回差"], models: {
    g1: [
      {"config":"小腿拆机样本","values":["两级行星减速","约 20.58∶1 · 小腿驱踝样机"],"sources":["G1J","CPG1P22"],"notes":["报告按该样机两级齿数给出减速比。回差、额定载荷和寿命待核。"],"node":"c14-wawk3l","editions":["G1 基础版"]}
    ],
    x2: [
      {"config":"旗舰焕新版","values":["交叉滚子轴承","膝轴齿比待核"],"sources":["XJ","GEAR25"],"notes":["公司级采购可追踪。膝轴承寿命与具体供应商还缺轴位证据。"]}
    ],
    s2: [
      {"config":"公司采购记录","values":["行星减速器采购","机型与轴位待对应"],"sources":["GEAR25","S2_SERVO"],"notes":["供应商目录齿比不能直接对应Walker S2交付件。"]}
    ],
    go2: [
      {"config":"腿部拆机估算","values":["行星减速","约6∶1"],"sources":["GOJ"],"notes":["数值为样机拆解估算。回差、效率和寿命尚缺同机测量。"],"node":"c14-16n2g0s"}
    ],
    x30: [
      {"config":"标准本体","values":["每腿三个驱动关节","逐轴齿比待核"],"sources":["DJ","XM"],"notes":["厂商另售关节系列。具体齿比和回差需整机轴位与料号对应。"]}
    ],
  }},
  "15": {fields: ["所测位置","额定扭矩","峰值或最大扭矩"], models: {
    g1: [
      {"config":"基础版","values":["膝关节输出","未披露","90 N·m · 最大"],"sources":["G1"],"notes":["数值在减速传动后的膝轴测定口径；持续时长和裸电机连续扭矩待核。","国信证券招股书梳理（2026年8月22日，第9页）另列模组瞬时140 N·m，缺G1膝轴及配置对应。该值仅作口径核对。"],"editions":["G1 基础版"]},
      {"config":"EDU","values":["膝关节输出","未披露","120 N·m · 最大"],"sources":["G1"],"notes":["对应EDU膝关节。其他部位的关节模组需单独取值。"],"editions":["G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"旗舰焕新版 · PowerFlow","values":["膝关节输出","未披露","120 N·m · 峰值"],"sources":["XJ"],"notes":["低惯量内转子永磁同步电机驱动关节。峰值持续时间、温升及裸电机额定扭矩待核。"]}
    ],
    s2: [
      {"config":"开发手册配置","values":["膝关节输出","75 N·m","225 N·m · 峰值"],"sources":["SJ"],"notes":["手册按轴给值。工业交付批次和裸电机厂商另核。"]},
      {"config":"开发手册配置","values":["踝部单驱输出","22.65 N·m","65 N·m · 峰值"],"sources":["SJ"],"notes":["这是踝部驱动的额定与峰值输出。"]}
    ],
    go2: [
      {"config":"PRO / X / EDU","values":["最大关节，轴位未明","未披露","约45 N·m · 最大"],"sources":["GO","GOJ"],"notes":["四腿共12个驱动关节。此值只指最大关节，AIR规格栏未给对应值。"],"editions":["Go2 PRO","Go2 X","Go2 EDU"]}
    ],
    x30: [
      {"config":"标准本体","values":["12个电驱关节","未披露","未披露"],"sources":["XJoint","XM"],"notes":["可读各轴力矩反馈。反馈字段本身无法确定额定或峰值能力。"]}
    ],
  }},
  "16": {fields: ["位置反馈","角度精度或分辨率","状态上报频率"], models: {
    g1: [
      {"config":"关节","values":["双编码器","准确度待核","接口频率待核"],"sources":["G1","UT_GDR"],"notes":["两路反馈有助于观察传动两端。实际分辨率和误差需编码器料号与标定。"],"node":"c16-zrvavb","editions":["G1 基础版","G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"旗舰焕新版","values":["双编码器","准确度待核","接口频率待核"],"sources":["XJ","X2_DIAG"],"notes":["故障表区分两路读角。位数、真实角度误差及回差需同轴测量。"],"node":"c16-zrvavb"}
    ],
    s2: [
      {"config":"开发接口","values":["电机位置回读","位数与精度待核","接口频率待核"],"sources":["S2_MOVE"],"notes":["接口确认能读位置。单双编码器结构及读角芯片待识别。"]}
    ],
    go2: [
      {"config":"拆机样本","values":["磁性绝对编码器","零点误差待核","接口频率待核"],"sources":["GOJ"],"notes":["反馈类型有实物依据；分辨率和芯片型号仍需标识。"],"node":"c16-7gti77"}
    ],
    x30: [
      {"config":"关节状态接口","values":["12轴角度与角速度","编码器角度误差待核","200 Hz · 上报"],"sources":["XJoint"],"notes":["原始编码器位数、角度误差及机械回差未披露。"]}
    ],
  }},
  "17": {fields: ["驱动功能","电流或热信息"], models: {
    g1: [
      {"config":"小关节拆机","values":["关节本地驱动板","额定电流待核"],"sources":["UT_GDR"],"notes":["板上功率器件丝印尚未确认，持续电流需板级条件。"],"node":"c17-15hmyob"}
    ],
    x2: [
      {"config":"开发手册","values":["位置、速度、力矩命令","相电流与过温监测"],"sources":["X2_JOINT","X2_DIAG"],"notes":["诊断区分驱动器、绕组及控制芯片告警。额定电流仍待实物或板级规格。"],"node":"c17-4fhn1m"}
    ],
    s2: [
      {"config":"开发配置","values":["一体化关节伺服","持续电流待核"],"sources":["S2_SERVO","SJ"],"notes":["板上功率器件和开关频率仍待机型级资料。"],"node":"c17-14mf7y2"}
    ],
    go2: [
      {"config":"腿部拆机","values":["电机驱动、编码器闭环","持续及峰值电流待核"],"sources":["GOJ"],"notes":["驱动板与绕组、编码器相连。PWM频率和功率管料号待核。"],"node":"c17-51i44c"}
    ],
    x30: [
      {"config":"关节状态接口","values":["逐轴驱动反馈","温度可读"],"sources":["XJoint","DJ"],"notes":["额定电流、功率器件和热告警阈值仍缺逐轴资料。"]}
    ],
  }},
  "18": {fields: ["整机重量与尺寸","自由度或活动范围","负载及测量部位"], models: {
    g1: [
      {"config":"基础版","values":["约35 kg · 高1.32 m","23个关节自由度","单臂最大约2 kg，随姿态变化"],"sources":["G1"],"notes":["厂商列手臂最大负载约2 kg，随伸展姿态变化。膝活动范围0–165°适用于关节总成。","瑞银（2026年8月28日，第7页）列身高127 cm；表中站立高度采用宇树当前规格。两个数值的测量姿态未对齐。"],"editions":["G1 基础版"]},
      {"config":"EDU","values":["按末端配置","23–43个关节自由度","单臂最大约3 kg，随姿态变化"],"sources":["G1"],"notes":["手臂最大负载约3 kg，随姿态变化。整臂负载与手指抓持重量分开。"],"editions":["G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"旗舰焕新版","values":["约39 kg","31主动自由度 · 单臂展558 mm","单臂最大3 kg¹"],"sources":["XT"],"notes":["¹ 特定姿态，不含末端；全空间≤1 kg，单臂展558 mm。旧旗舰30个主动自由度，人人造版29个。"]}
    ],
    s2: [
      {"config":"工业版","values":["该配置重量待核","腰部约±162°","0–1.8 m作业区搬运15 kg"],"sources":["SI","S2_MAP"],"notes":["厂商列整机协调搬运能力，手指夹力另计。"]},
      {"config":"V1.0 手册","values":["70 kg · 不含灵巧手","臂展177 cm","双臂最大15 kg"],"sources":["S2_V1PC"],"notes":["手册中体重与臂展均不含灵巧手。双臂协同负载按该手册列值。"]}
    ],
    go2: [
      {"config":"AIR","values":["约15 kg · 70 × 31 × 40 cm","小腿关节 −156° 至 −48°","约7 kg · 最大约10 kg"],"sources":["GO"],"notes":["约15 kg为带电池整机重量，尺寸按站立姿态。厂商分别列载荷及最大值，未给持续时间、速度与测试地面。"],"editions":["Go2 AIR"]},
      {"config":"PRO","values":["约15 kg · 70 × 31 × 40 cm","小腿关节 −156° 至 −48°","约8 kg · 最大约10 kg"],"sources":["GO"],"notes":["约15 kg为带电池整机重量，尺寸按站立姿态。厂商分别列载荷及最大值，未给持续时间、速度与测试地面。"],"editions":["Go2 PRO"]},
      {"config":"X / EDU","values":["约15 kg · 70 × 31 × 40 cm","小腿关节 −156° 至 −48°","约8 kg · 最大约12 kg"],"sources":["GO"],"notes":["约15 kg为带电池整机重量，尺寸按站立姿态。厂商分别列载荷及最大值，未给持续时间、速度与测试地面。","华泰（2026年11月11日，第10页）列12 kg极限载荷。额定持续载荷需具体姿态和温升条件。"],"editions":["Go2 X","Go2 EDU"]}
    ],
    x30: [
      {"config":"标准本体","values":["约56 kg · 1000 × 470 × 695 mm","台阶高度20 cm","有效载荷20 kg"],"sources":["D","XM"],"notes":["85 kg是极限测试。另列的最高4.95 m/s和20 cm台阶分属各自条件，未证实可同时满载达到。"]}
    ],
  }},
  "19": {fields: ["散热方式或防护","工况或证据范围"], models: {
    g1: [
      {"config":"拆机样本","values":["局部风冷、膝部导热","持续负载温升待测"],"sources":["G1","UT_GHEAT"],"notes":["膝部传热结构和腰部风扇分别处理局部热量。缺环境温度与持续负载的同步测量。"],"node":"c19-wue45l"},
      {"config":"基础与 EDU · 原厂冷却方式","values":["局部风冷","散热功率待测"],"sources":["G1"],"notes":["原厂对两版均列局部风冷。膝部导热结构仍按已拆样机核对。"],"editions":["G1 基础版","G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"旗舰焕新版","values":["大腿风扇故障监测","整机环境−10至40 ℃"],"sources":["XT","X2_DIAG"],"notes":["温度范围针对整机。风扇风量和关节持续温升待测。"],"node":"c19-cvrty1"}
    ],
    s2: [
      {"config":"维护手册","values":["风扇及通风孔","风量、热阻待测"],"sources":["S2_SERVICE","S2_MAN"],"notes":["维护手册支持空气通道的位置。持续搬运时长仍需工况测试。"],"node":"c19-187k107"}
    ],
    go2: [
      {"config":"AIR / PRO / X / EDU","values":["关节热管辅助散热","持续散热功率待测"],"sources":["GO"],"notes":["四种配置均列热管。温升和热阻需在同环境同负载下测试。"],"node":"c19-1xxq076","editions":["Go2 AIR","Go2 PRO","Go2 X","Go2 EDU"]}
    ],
    x30: [
      {"config":"整机额定","values":["IP67","−20–55 °C"],"sources":["D"],"notes":["整机防尘防水和环境温度范围可核对；裸关节热阻、可连续散去的功率另查。"]}
    ],
  }},
  "20": {fields: ["线束或接口","电气或机械边界"], models: {
    g1: [
      {"config":"拆机样本","values":["中空走线 · XT30","弯折寿命待测"],"sources":["G1","UT_GLINK"],"notes":["允许电流依装机线径、端子及散热条件确定。"],"node":"c20-1xkx1ws"}
    ],
    x2: [
      {"config":"外设电源口","values":["XT30UPB-F","12 V / 3 A · 48 V / 5 A"],"sources":["X2_EXT","X2_AMASS","XJ"],"notes":["这是两路外设电源的工作额定值。内部线束弯折寿命和端子极限须另查。"],"node":"c20-1upl8g1"}
    ],
    s2: [
      {"config":"机身背部","values":["网口、USB、充电口","机内线规待核"],"sources":["S2_MAP","S2_FE"],"notes":["供应商客户关系尚未对应到背部端子料号。过流与弯折寿命待测。"],"node":"c20-18m0dbu"}
    ],
    go2: [
      {"config":"膝部样机","values":["内走线与接头固定","弯折寿命待测"],"sources":["GOJ","UT_SMT"],"notes":["实物可确认走线。线材订单仍缺对应型号及持续载流条件。"],"node":"c20-1xjefll"}
    ],
    x30: [
      {"config":"外部扩展口","values":["以太网与供电针脚","逐线载流待核"],"sources":["XI"],"notes":["接口手册给出针脚。线束原厂、插拔寿命及弯折寿命待核。"]}
    ],
  }},
  "01": {fields: ["测距（10%反射率）","水平视场"], models: {
    g1: [
      {"config":"MID-360 · 基础版样机","values":["40 m @ 100 klx","360°"],"sources":["LIV"],"notes":["80%反射率时为70 m。垂直−7°至+52°，近盲区0.1 m。","10 m处测距精密度（1σ）≤2 cm，条件为25 ℃、80%反射率。典型10 Hz，首回波200,000点/s。"],"node":"mid360","editions":["G1 基础版"]},
      {"config":"JT128 · 春晚演出配置","values":["40 m · 全通道","360°"],"sources":["JTM","JT"],"notes":["标称量程上限60 m；128通道，典型准确度±3 cm，典型重复性2 cm。","产品页写超半球189°；手册按激光通道投影写95°（−4.4°至90.5°）。装机遮挡另计。","10/20 Hz；单/双回波分别为1,152,000/2,304,000点/s。"],"node":"c01-dn2dro","editions":["春晚演出用机"]},
      {"config":"EDU · 原厂配置","values":["配备三维雷达，型号待核","视场待型号确认"],"sources":["G1"],"notes":["官网确认 EDU 配备三维雷达。基础版拆出的 MID-360 及演出用 JT128 各有独立证据。"],"editions":["G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"E1R · 旗舰焕新版胸前","values":["30 m @ 100 klx","120°"],"sources":["E1","E1MAN","XS"],"notes":["垂直视场90°。最远75 m适用另一目标条件；人人造版未配同套感知硬件。","手册列盲区0.1 m，测距精密度±5 cm（1σ）；条件为10–30 m、50%漫反射靶。"],"node":"c01-vwwm2l"}
    ],
    s2: [
      {"config":"工业版 · 双目视觉","values":["独立雷达待核","未披露"],"sources":["SI","S2_MAP"],"notes":["头部通过双目估算深度。其他位置的雷达型号和实装证据仍缺。"]}
    ],
    go2: [
      {"config":"标准本体 · L2","values":["15 m","360°"],"sources":["U2","L2MAN"],"notes":["90%反射率时30 m；近盲区0.05 m。垂直常规90°、NAGE模式96°。","手册列测量准确度≤2 cm（见规格表注释）。有效64,000点/s，采样128,000点/s。"],"node":"l2","editions":["Go2 AIR","Go2 PRO","Go2 X","Go2 EDU"]},
      {"config":"原厂附件 · MID-360","values":["40 m @ 100 klx","360°"],"sources":["UT_GOACC","LIV"],"notes":["附件目录列此型号，实际选装随订单；范围为单颗原厂规格。"],"node":"c01-1dsof9w","editions":["外挂 MID-360"]}
    ],
    x30: [
      {"config":"标准机 · 前后各两颗","values":["单颗型号待核","整机覆盖待测"],"sources":["D","DL"],"notes":["原厂给出布局。整机视野还取决于安装角与遮挡。"],"node":"c01-p2x1zm"},
      {"config":"宾大 Pro 样机 · 4 × MID-360","values":["40 m @ 100 klx","360° / 颗"],"sources":["XLab","LIV"],"notes":["两项数值均为单颗规格。样机配备和标准量产配置分别核对。"],"node":"c01-1j2t1kp","editions":["宾大 X30 Pro 样机"]}
    ],
  }},
  "02": {fields: ["相机与用途","推荐深度距离"], models: {
    g1: [
      {"config":"基础版拆机","values":["RealSense D435i · RGB-D","0.3–3 m"],"sources":["DS_RS","UT_GSEN"],"notes":["深度视场87°×58°；厂商标称在2 m处深度准确度<2%。最高1280×720与最高90 fps为分别公布的上限。","RGB支持1920×1080 @ 30 fps。D430提供双目图像，D4计算深度，内置六轴IMU测量相机运动。"],"node":"d435i","editions":["G1 基础版"]},
      {"config":"EDU · 原厂配置","values":["深度相机，型号待核","距离待型号确认"],"sources":["G1"],"notes":["官网确认 EDU 有深度相机。基础版样机的 D435i 测距范围保留在该型号行。"],"editions":["G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"旗舰焕新版 · 前向深度","values":["Gemini 335 · RGB-D","0.26–3 m"],"sources":["XS","X2_ORBBEC"],"notes":["基线50 mm；1280×800 @ 30 fps。2 m、指定分辨率及中央90%×90% ROI下，空间精度RMSE≤1.5%。另列的最高帧率需按模式读取。","智元另列最高60 fps，未将其与最高深度分辨率配对。1280×800、2 m处的深度视场为90°×65°（±3°）。"],"node":"gemini335"},
      {"config":"旗舰焕新版 · 森云","values":["前视、交互、后视 RGB","—"],"sources":["XS"],"notes":["前视2064×1552、最高40 fps；交互2608×1960、最高30 fps；后视2064×1552、最高30 fps。前/后视场156°×120°，交互110°×80°。后视安装方向随批次。"],"node":"c02-j2vcde"}
    ],
    s2: [
      {"config":"工业版","values":["头部双目视觉","未披露"],"sources":["SI","S2_MAP"],"notes":["官方展示头部双目。装在不同位置的深度相机须按工业交付或开发手册分别核对。"],"node":"c02-pbaziv"},
      {"config":"开发手册配置","values":["Gemini 2 L · RGB-D","0.25–7 m"],"sources":["S2_RGBD","S2_ORB"],"notes":["规格范围0.2–10 m；基线100 mm，4 m处RMSE<2%。深度视场水平91°、垂直66°。"],"node":"c02-12o8agw","editions":["EDU"]}
    ],
    go2: [
      {"config":"标准本体","values":["前置广角相机","—"],"sources":["GO"],"notes":["有彩色画面，型号、分辨率及视场仍缺机型级规格。"],"node":"c02-15mkiqm","editions":["Go2 AIR","Go2 PRO","Go2 X","Go2 EDU"]},
      {"config":"EDU · 原厂深度相机配置","values":["深度相机，型号待核","距离待型号确认"],"sources":["GO"],"notes":["官网在 EDU 的附件栏列有深度相机，未注明品牌。D435i 的测距仅适用于有该型号依据的选装件。"],"editions":["Go2 EDU"]},
      {"config":"选配深度相机","values":["D435i · RGB-D","0.3–3 m"],"sources":["UT_GOACC","DS_RS"],"notes":["限于选装D435i。深度视场87°×58°；普通广角相机另列。"],"node":"c02-heolb5"}
    ],
    x30: [
      {"config":"标准及巡检选件","values":["机头广角；选配双光云台","未披露"],"sources":["D"],"notes":["标准相机与可见光/热成像云台用途不同。分辨率、测温范围须匹配云台型号。"]}
    ],
  }},
  "03": {fields: ["处理器或板卡","内存或算力"], models: {
    g1: [
      {"config":"基础版样机","values":["RK3588S","NPU 6 TOPS"],"sources":["UT_GBRD"],"notes":["八核CPU；样机有8 GB运行内存。应用帧率取决于模型、数值精度及功耗。"],"node":"c03-rxo8sg","editions":["G1 基础版"]},
      {"config":"EDU 扩展位","values":["Jetson Orin","板型待核"],"sources":["G1"],"notes":["中邮列举的 EDU 开发主机 PC2 配 Orin NX 16 GB、100 TOPS；具体交付板及功耗模式待核。"],"node":"c03-1kfstux","editions":["G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]},
      {"config":"基础与 EDU · 原厂基础算力","values":["八核高性能 CPU","原厂表未列内存"],"sources":["G1"],"notes":["此行指基础计算平台。中邮样机的 RK3588S 与 EDU 可选 Orin 分列。"],"editions":["G1 基础版","G1 EDU（无手）","G1 EDU（因时手）","G1 EDU（Dex3-1）","G1 EDU（强脑 Revo 2）"]}
    ],
    x2: [
      {"config":"旗舰开发电脑 PC2","values":["Orin NX","16 GB · 157 TOPS¹"],"sources":["XC","XT"],"notes":["¹ 开发资料标称上限；数值精度和功耗模式未配齐。PC1运控、PC3交互独立。基础处理器资料对RK3588/S后缀写法有别。"],"node":"c03-bgx6gk"}
    ],
    s2: [
      {"config":"V1.0 / EDU 文档","values":["x86 + Jetson Orin","工业交付板待核"],"sources":["S2_V1PC","S2_PC"],"notes":["工业交付尚缺板卡料号及功耗模式，系列峰值不能用于推算实机吞吐量。","高盛《中国AI机器人指南》（2026年11月26日，第28页）列AGX Orin最高275 TOPS（INT8）；这条二手记录没有给出工业交付件板号和功耗模式。"],"node":"c03-119jyn6","editions":["EDU"]}
    ],
    go2: [
      {"config":"PRO / X / EDU · 基础算力","values":["八核高性能 CPU","芯片型号与内存待核"],"sources":["GO"],"notes":["按原厂配置表。单台拆机的芯片和 EDU 扩展算力分别列示。"],"editions":["Go2 PRO","Go2 X","Go2 EDU"]},
      {"config":"拆机样本","values":["RK3588S","8 GB"],"sources":["GOT"],"notes":["两颗4 GB运行内存。"],"node":"c03-rim9in"},
      {"config":"EDU 扩展位","values":["Orin","40–100 TOPS"],"sources":["GO"],"notes":["原厂列可选算力范围，板型、精度及模式随配套模块核对。"],"node":"c03-vr5r4e","editions":["Go2 EDU"]}
    ],
    x30: [
      {"config":"标准运控主机","values":["RK3588","4 GB"],"sources":["D"],"notes":["负责运动控制，感知另设主机。"],"node":"c03-3kold0"},
      {"config":"标准感知主机","values":["RK3588","8 GB"],"sources":["D"],"notes":["实验室Pro样机另识别Firefly感知板和x86导航主机。"],"node":"c03-ttul79"},
      {"config":"选配导航主机","values":["RK3588","16 GB"],"sources":["D"],"notes":["对应原厂选配导航主机。"],"node":"c03-21qlo4","editions":["选装智能控制器"]},
      {"config":"宾大 Pro 样机 · 导航主机","values":["x86-64","31 GB RAM"],"sources":["XLab"],"notes":["实验室在这台样机上记录了x86导航机和31 GB内存。原厂选配RK3588导航主机另列。"],"editions":["宾大 X30 Pro 样机"]},
      {"config":"宾大 Pro 样机 · 感知主机","values":["Firefly AIO-3588Q · RK3588","样机内存待核"],"sources":["XLab"],"notes":["该样机另有独立 x86 导航电脑，两台主机承担不同任务。"],"editions":["宾大 X30 Pro 样机"]}
    ],
  }},
  "04": {fields: ["接口或制式","速率或条件"], models: {
    g1: [
      {"config":"基础版样机","values":["计算接口板","逐口速率待核"],"sources":["UT_GBRD"],"notes":["D435i的USB 3.1 Gen 1描述相机接口。机身对外带宽需单独验证。"],"editions":["G1 基础版"]}
    ],
    x2: [
      {"config":"旗舰焕新版","values":["3 × USB-C · 2 × GbE","5 / 10 Gbps"],"sources":["X2_DEBUG","XT"],"notes":["瑞芯微侧USB-C为5 Gbps；Orin侧两个USB-C共享10 Gbps。旧旗舰2A+2C，人人造版1C。"],"node":"c04-1nvy1mg"}
    ],
    s2: [
      {"config":"背部接口","values":["GbE · USB 3.0","并发吞吐待测"],"sources":["S2_MAN","S2_PC"],"notes":["外部接口有据，内部桥接芯片及接口板待核。"],"node":"c04-4pjk7m"}
    ],
    go2: [
      {"config":"拆机 · EC20-CE","values":["LTE Cat 4","150/50 Mbps (FDD)"],"sources":["EC20","GOT"],"notes":["TDD下行/上行130/30 Mbps。数值为通信模组规格，现场网速取决于网络。"],"node":"ec20"},
      {"config":"拆机 · BL-M8552BU1","values":["Wi-Fi 6","吞吐待测"],"sources":["GOT"],"notes":["无线局域网和蜂窝通信各用独立模组。"],"node":"wifi"},
      {"config":"全系 · 无线局域网","values":["Wi-Fi 6","双频，实机吞吐待测"],"sources":["GO"],"notes":["宇树列四个版本均支持双频 Wi-Fi 6。拆机识别出的模组型号只归属于该样本。"],"editions":["Go2 AIR","Go2 PRO","Go2 X","Go2 EDU"]},
      {"config":"PRO / X / EDU · 蜂窝通信","values":["4G + GPS","实机网速待测"],"sources":["GO"],"notes":["原厂列有带 GPS 的 4G 模组。具体供应商与可用网络随批次和销售地区核对。"],"editions":["Go2 PRO","Go2 X","Go2 EDU"]}
    ],
    x30: [
      {"config":"标准及扩展控制器","values":["以太网；扩展网口及USB","逐口共享带宽待核"],"sources":["XI","D"],"notes":["需按控制器具体接口定义核对供电和数据能力。"]}
    ],
  }},
  "05": {fields: ["散热或监测方式","已公开的测量"], models: {
    g1: [
      {"config":"基础版拆机","values":["风扇＋铝散热片","持续温升待测"],"sources":["UT_GHEAT"],"notes":["EDU均热板另有拆机记录。缺同环境、同负载的温升和降频曲线。"],"node":"c05-kzi99j","editions":["G1 基础版"]}
    ],
    x2: [
      {"config":"旗舰焕新版","values":["风扇状态监测","风量待测"],"sources":["X2_PMU","X2_DIAG"],"notes":["诊断表记录告警，风扇位置与计算分路的对应尚待核实。"],"node":"c05-1k26z1i"}
    ],
    s2: [
      {"config":"维护手册","values":["风扇及通风孔","降频温度待测"],"sources":["S2_SERVICE","S2_MAN"],"notes":["手册给出整机检查点，处理器专用散热器待识别。"],"node":"c05-1ybbi9c"}
    ],
    go2: [
      {"config":"拆机样本","values":["导热垫、热管与风扇","持续温升待测"],"sources":["GOT"],"notes":["热量经散热片排出，缺同负载温升、噪声和降频曲线。"],"node":"c05-1rcu4dt"}
    ],
    x30: [
      {"config":"主机状态接口","values":["CPU温度和频率","1 Hz · 状态上报"],"sources":["XCpu"],"notes":["该频率描述数据刷新。散热能力与降频阈值待实测。"]}
    ],
  }},
  "06": {fields: ["持久存储","使用位置"], models: {
    g1: [
      {"config":"基础版样机","values":["64 GB · FORESEE","系统与日志"],"sources":["UT_GBRD"],"notes":["运行内存另有8 GB。闪存顺序读写速度和耐久度待核。"],"node":"c06-eemcqp","editions":["G1 基础版"]}
    ],
    x2: [
      {"config":"旗舰开发电脑","values":["512 GB","PC2"],"sources":["XC"],"notes":["这是标称容量。品牌、剩余空间及写入寿命待核。"],"node":"c06-16l3sgc"}
    ],
    s2: [
      {"config":"开发配置","values":["容量待核","机载记录"],"sources":["S2_LOG"],"notes":["有机载数据记录功能，工业机磁盘型号及剩余空间待核。"]}
    ],
    go2: [
      {"config":"拆机样本","values":["64 GB eMMC","系统盘"],"sources":["GOT"],"notes":["佰维 BWCTAKJ11X64G。系统可用容量、读写速度和寿命待核。"],"node":"c06-aoyfkk"}
    ],
    x30: [
      {"config":"标准运控与感知主机","values":["32 / 64 GB eMMC","运控 / 感知"],"sources":["D"],"notes":["运控主机配32 GB，感知主机配64 GB。"]},
      {"config":"选配导航主机","values":["256 GB eMMC","导航"],"sources":["D"],"notes":["此容量对应原厂选配智能控制器内的导航主机。"],"editions":["选装智能控制器"]}
    ],
  }},
  "07": {fields: ["运控方案","可确认的能力"], models: {
    g1: [
      {"config":"开发接口","values":["宇树运控","读取机身与关节状态"],"sources":["UT_MODE","UT_GSDK"],"notes":["独立运控板与主板的关系待核。主处理器NPU峰值不能用来估计步态控制周期。"]}
    ],
    x2: [
      {"config":"旗舰焕新版","values":["PC1 运控","与PC2、PC3分设"],"sources":["XC","XT"],"notes":["PC3负责交互，PC2供开发。三台电脑的任务和性能边界不同。"],"node":"c07-1bovevy"}
    ],
    s2: [
      {"config":"S2 软件适配","values":["ROSA v2","复用作业技能"],"sources":["S2_ROSA","S2_INTERIM"],"notes":["实际运控芯片与最低闭环时延尚缺板级证据。"],"node":"c07-h122i"}
    ],
    go2: [
      {"config":"标准本体","values":["宇树步态控制","按机身及关节状态调步"],"sources":["UT_GOSDK","UT_MODE"],"notes":["SDK提供反馈。实际闭环周期依硬件和固件版本核对。"]}
    ],
    x30: [
      {"config":"运控主机","values":["RK3588","4 GB RAM"],"sources":["D","XMotion"],"notes":["感知主机另有8 GB。接口消息率描述上报节奏。"],"node":"c07-15rwncm"}
    ],
  }},
  "08": {fields: ["传输或指令","反馈或频率"], models: {
    g1: [
      {"config":"拆机样本","values":["CAN","位置与状态"],"sources":["UT_GLINK","UT_GSDK"],"notes":["收发器型号、总线速率与端到端时延均待核。"],"node":"c08-9frkyf"}
    ],
    x2: [
      {"config":"开发手册","values":["上下肢域控","500 / 333 Hz"],"sources":["X2_JOINT","X2_DIAG"],"notes":["臂、腿和腰发布关节状态500 Hz；头部333 Hz。命令频率和电驱内部电流环另计。"],"node":"c08-ir73aj"}
    ],
    s2: [
      {"config":"开发接口","values":["关节命令","位置与状态"],"sources":["S2_MOVE"],"notes":["能读回位置。接口文档未给板级总线与端到端时延。"],"node":"c08-gkqku1"}
    ],
    go2: [
      {"config":"开发接口","values":["关节控制","关节反馈"],"sources":["UT_GOSDK","GOJ"],"notes":["SDK字段可核对，机内接口板速率与收发器待识别。"],"node":"c08-b0vnka"}
    ],
    x30: [
      {"config":"开发接口","values":["UDP 运动指令","200 Hz · 关节状态"],"sources":["XMotion","XJoint"],"notes":["200 Hz描述开发者收到的关节状态。驱动内部控制周期另计。"]}
    ],
  }},
  "09": {fields: ["测量对象","采样或上报"], models: {
    g1: [
      {"config":"本体","values":["机身姿态","未披露"],"sources":["UT_GSDK","DS_IMU"],"notes":["相机和雷达各自也可带IMU，本体惯性芯片待识别。"]}
    ],
    x2: [
      {"config":"胸、胯各一只","values":["六轴 · FSS-IMU16460-DM","≤1 kHz · 可配置"],"sources":["XS","X2_FORSENSE"],"notes":["三轴角速度、三轴加速度。最高配置与实际订阅率分别核实；模组串口使用六针Pico-Clasp座。"],"node":"c09-1uy90ap"}
    ],
    s2: [
      {"config":"EDU 开发接口","values":["加速度、角速度、姿态","速率待核"],"sources":["S2_ATT","S2_V1PC"],"notes":["可在Orin侧读取数据；芯片、安装位置和量程待确认。"],"node":"c09-18h26yw"}
    ],
    go2: [
      {"config":"本体","values":["机身惯性数据","速率待核"],"sources":["UT_GOSDK","U2"],"notes":["本体与L2内置IMU独立。L2的500 Hz上报率只适用于雷达。"],"node":"c09-1kyntec"}
    ],
    x30: [
      {"config":"UDP 状态接口","values":["姿态、加速度、角速度","200 Hz · 上报"],"sources":["XImu","XFrame"],"notes":["该值为消息更新频率，芯片最高采样率仍待料号。"]}
    ],
  }},
  "Q01": {fields: ["落脚结构","可核规格"], models: {
    go2: [
      {"config":"原厂足端附件","values":["可快换足端","56 g / 件"],"sources":["UT_GOACC"],"notes":["重量针对单件附件。抓地系数、耐磨里程及地面条件待测。"],"node":"cQ01-1m1f077"}
    ],
    x30: [
      {"config":"标准本体","values":["模型可定位四个落脚点","材料与寿命待核"],"sources":["XM","D"],"notes":["整机越障能力不能直接说明脚垫材料或摩擦性能。"]}
    ],
  }},
  "Q02": {fields: ["足力证据","量程与精度"], models: {
    go2: [
      {"config":"AIR / PRO / X","values":["原厂表未列为配备","标准配置无测量规格"],"sources":["GO","UT_GOSDK"],"notes":["三个版本的原厂配置栏均为空心圆。SDK 有足力字段，无法据此识别实装传感器。"],"editions":["Go2 AIR","Go2 PRO","Go2 X"]},
      {"config":"EDU","values":["原厂配置列足端力传感器","未披露"],"sources":["GO","UT_GOSDK"],"notes":["原厂表把足端力传感器列入 EDU。测力元件型号、量程及标定方法未披露。"],"node":"cQ02-st2fgt","editions":["Go2 EDU"]}
    ],
    x30: [
      {"config":"标准本体","values":["可读取关节力矩","独立足力器件待核"],"sources":["XJoint","XM"],"notes":["软件估力与直接测量是两种方法。实际器件、量程和标定尚待机型证据。"]}
    ],
  }},
};
const capabilityChildren = {
  "g1": {
    "mid-imu": {
      "label": "测量对象",
      "value": "雷达的角速度与加速度",
      "sources": [
        "DS_MID",
        "DS_ICS"
      ],
      "notes": [
        "厂商列ICM40609，样机的完整后缀待核。"
      ],
      "editions": [
        "G1 基础版"
      ]
    },
    "mid-emitter": {
      "label": "发射波长",
      "value": "905 nm",
      "sources": [
        "LIV"
      ],
      "notes": [
        "波长描述光源，量程见整颗雷达。"
      ],
      "editions": [
        "G1 基础版"
      ]
    },
    "d4": {
      "label": "处理任务",
      "value": "双目视差转深度",
      "sources": [
        "UT_RS",
        "DS_RS"
      ],
      "notes": [
        "相机内部计算深度，主机可直接读取深度数据。"
      ],
      "editions": [
        "G1 基础版"
      ]
    },
    "d430": {
      "label": "模组作用",
      "value": "左右红外双目成像",
      "sources": [
        "DS_RS",
        "UT_RS"
      ],
      "notes": [
        "为D4提供双目图像；推荐测距属于配套D435i成品。"
      ],
      "editions": [
        "G1 基础版"
      ]
    },
    "rgb": {
      "label": "彩色输出",
      "value": "1920 × 1080 @ 30 fps",
      "sources": [
        "DS_RS"
      ],
      "notes": [
        "彩色模组记录外观。深度帧率另计。"
      ],
      "editions": [
        "G1 基础版"
      ]
    },
    "imu": {
      "label": "惯性测量",
      "value": "三轴加速度＋三轴角速度",
      "sources": [
        "DS_IMU"
      ],
      "notes": [
        "BMI055/BMI085随相机硬件版本，样机实装待确认。"
      ],
      "editions": [
        "G1 基础版"
      ]
    },
    "c03-wpaju": {
      "label": "运行内存",
      "value": "8 GB",
      "sources": [
        "UT_GBRD"
      ],
      "notes": [
        "样机内存供程序运行；持久存储见06。"
      ],
      "editions": [
        "G1 基础版"
      ]
    },
    "charger": {
      "label": "产品页充电器",
      "value": "54 V / 5 A",
      "sources": [
        "G1",
        "G1BMAN"
      ],
      "notes": [
        "电池手册另列54.6 V / 5.5 A；按对应电池与充电器核对。"
      ],
      "editions": [
        "G1 基础版",
        "G1 EDU（无手）",
        "G1 EDU（因时手）",
        "G1 EDU（Dex3-1）"
      ]
    },
    "camera-audio": {
      "label": "输入",
      "value": "四麦克风阵列",
      "sources": [
        "DS_G1"
      ],
      "notes": [
        "用于采集环境声音与语音。"
      ],
      "editions": [
        "G1 基础版",
        "G1 EDU（无手）",
        "G1 EDU（因时手）",
        "G1 EDU（Dex3-1）"
      ]
    },
    "speaker": {
      "label": "输出功率",
      "value": "5 W",
      "sources": [
        "DS_G1"
      ],
      "notes": [
        "用于播放语音与提示音。"
      ],
      "editions": [
        "G1 基础版",
        "G1 EDU（无手）",
        "G1 EDU（因时手）",
        "G1 EDU（Dex3-1）"
      ]
    }
  },
  "x2": {
    "mx6800": {
      "label": "处理任务",
      "value": "在相机内计算深度",
      "sources": [
        "XS",
        "X2_ORBBEC"
      ],
      "notes": [
        "推荐距离针对配套Gemini 335整机。"
      ]
    },
    "c02-1sim8nm": {
      "label": "触摸芯片最高采样率",
      "value": "250 kHz",
      "sources": [
        "XS"
      ],
      "notes": [
        "AW93208GQNR识别点击、长按和滑动。该频率属于触摸芯片。"
      ]
    }
  },
  "go2": {
    "l2-imu": {
      "label": "采样 / 上报",
      "value": "1 kHz / 500 Hz",
      "sources": [
        "L2MAN",
        "DS_L2"
      ],
      "notes": [
        "适用于雷达内置IMU，机器人本体IMU另见09。"
      ],
      "editions": [
        "Go2 AIR",
        "Go2 PRO",
        "Go2 X",
        "Go2 EDU"
      ]
    },
    "l2-scan": {
      "label": "有效点频",
      "value": "64,000 points/s",
      "sources": [
        "L2MAN"
      ],
      "notes": [
        "采样频率128,000点/s，点频描述点云输出。"
      ],
      "editions": [
        "Go2 AIR",
        "Go2 PRO",
        "Go2 X",
        "Go2 EDU"
      ]
    },
    "c03-1x206hl": {
      "label": "样机运行内存",
      "value": "2 × 4 GB",
      "sources": [
        "GOT"
      ],
      "notes": [
        "两颗合计8 GB。"
      ]
    },
    "ram": {
      "label": "通信模组内存",
      "value": "128 MB Flash + 128 MB RAM",
      "sources": [
        "GOT"
      ],
      "notes": [
        "内存位于蜂窝模组。系统盘见06。"
      ]
    },
    "charger": {
      "label": "标准 / 快充",
      "value": "33.6 V · 3.5 / 9 A",
      "sources": [
        "GO",
        "GOBMAN"
      ],
      "notes": [
        "AIR、PRO、X 配 3.5 A 标准充电器，EDU 配 9 A 快充。"
      ],
      "editions": [
        "Go2 AIR",
        "Go2 PRO",
        "Go2 X",
        "Go2 EDU"
      ],
      "byEdition": {
        "Go2 AIR": "33.6 V / 3.5 A",
        "Go2 PRO": "33.6 V / 3.5 A",
        "Go2 X": "33.6 V / 3.5 A",
        "Go2 EDU": "33.6 V / 9 A"
      }
    },
    "c10-4qssgs": {
      "label": "标准包铭牌",
      "value": "29.6 V · 236.8 Wh",
      "sources": [
        "GOT",
        "GOBMAN"
      ],
      "notes": [
        "对应标准包；长续航包另有额定值。"
      ]
    }
  }
};
Object.assign(window.ATLAS_DATA.sources, {
  "G1BMAN": {
    "title": "G1 电池与充电器手册 · 镜像",
    "publisher": "Unitree",
    "url": "https://manuals.plus/m/09b8a4e44f11b0333685503dc13888ebfb1e3dddc0fd8854a6855735c09c5401",
    "alternate": "https://www.ifixit.com/Document/yX5nUZ6bFvsv2nKC/G1-Battery_%26_Charger.pdf",
    "locator": "Battery and Charger Specifications",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  },
  "GOBMAN": {
    "title": "Go2 电池与充电器手册 · 镜像",
    "publisher": "Unitree",
    "url": "https://static.generation-robots.com/media/Go2-Battery-and-Charger.pdf#page=2",
    "locator": "Battery / Charger Specifications",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  },
  "HANDPDF": {
    "title": "OmniHand 早期规格 · X2 开发手册",
    "publisher": "AGIBOT",
    "url": "https://x2-aimdk.agibot.com/en/v0.8.2/_downloads/825bf3c0703854ede6a37a9198ee53af/omni_hand_introduction.pdf#page=3",
    "alternate": "https://x2-aimdk.agibot.com/zh-cn/v0.8.2/_downloads/825bf3c0703854ede6a37a9198ee53af/omni_hand_introduction.pdf#page=3",
    "locator": "AimDK v0.8.2 · p. 3",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  },
  "JTM": {
    "title": "禾赛 JT128 手册 · 量程与视场",
    "publisher": "Hesai",
    "url": "https://www.hesaitech.com/wp-content/uploads/2026/04/JT128_User_Manual_J01-en-260330.pdf#page=20",
    "locator": "J01 · §1.5",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  },
  "E1": {
    "title": "速腾聚创 E1R 产品参数",
    "publisher": "RoboSense",
    "url": "https://www.robosense.ai/en/rslidar/E1R",
    "locator": "E1R",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  },
  "E1MAN": {
    "title": "E1R 手册 · 量程与照度",
    "publisher": "RoboSense",
    "url": "https://github.com/RoboSense-Robotics/product-manual/blob/main/docs/en/E1R.md",
    "locator": "§2.3",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  },
  "L2MAN": {
    "title": "宇树 L2 手册 · 测量条件",
    "publisher": "Unitree",
    "url": "https://oss-global-cdn.unitree.com/static/Unitree%204D%20LiDAR%20L2%20User%20Manual.pdf#page=17",
    "locator": "Specifications · notes 2–5",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  },
  "EC20": {
    "title": "移远 EC20-CE Mini PCIe 速率表",
    "publisher": "Quectel",
    "url": "https://www.quectel.com/content/uploads/2025/08/Quectel_Product_Brochure_V8.4.pdf#page=25",
    "locator": "V8.4 · p. 25",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  },
  "S2BATMAN": {
    "title": "Walker S2 产品手册 · 综合续航",
    "publisher": "UBTECH",
    "url": "https://cdn.robotshop.com/media/U/Ubt/RB-Ubt-37/pdf/ubtech-walker-s2-product%20manual.pdf#page=7",
    "locator": "V1.0 · pp. 6–7",
    "type": "产品技术资料",
    "checked": "2026-12-08"
  }
});
// The manufacturer also maintains a model comparison with the D435i measurement conditions.
window.ATLAS_DATA.sources.DS_RS.alternate = 'https://www.realsenseai.com/compare-depth-cameras/';
const capabilityEnglish = {
  "中邮列举的 EDU 开发主机 PC2 配 Orin NX 16 GB、100 TOPS；具体交付板及功耗模式待核。": "The EDU PC2 described by China Post uses Orin NX 16 GB, rated at 100 TOPS. The delivered board and power mode require verification.",
  "具体手号待核；被动指尖载荷 8 kg": "Exact SKU unverified; passive fingertip load 8 kg",
  "五指 · 6 个主动轴（报告手型）": "Five fingers · six active axes (reported hand)",
  "报告按该样机两级齿数给出减速比。回差、额定载荷和寿命待核。": "The report derives the reduction from the two stages on this sample. Backlash, rated load and service life remain unverified.",
  "约 20.58∶1 · 小腿驱踝样机": "Approx. 20.58:1 · sampled lower-leg ankle drive",
  "OmniHand 灵动款 / 触觉款 · 型号规格": "OmniHand standard / tactile · model specification",
  "五指稳定抓握2 kg¹": "Stable five-finger grasp 2 kg¹",
  "¹ 智元6月23日版规格书列混合力控下五指稳定抓握2 kg，另列整手负载5 kg。指尖重复定位0.3 mm，最小张开、闭合各0.5 s。具体X2交付手的硬件修订待核。": "¹ AGIBOT’s June 23 specification gives 2 kg stable five-finger grasp under hybrid force control and a separate 5 kg whole-hand load. Fingertip repeat positioning is 0.3 mm; minimum opening and closing times are 0.5 s each. The revision delivered on an individual X2 remains unconfirmed.",
  "较早的X2开发手册v0.8.2列最大抓取负载0.5 kg、最大静载1 kg、指尖力典型5 N、重复定位0.5 mm、开合典型0.7 s。两份资料的测量对象和条件不同。": "The earlier X2 v0.8.2 manual gives a 0.5 kg maximum grasp load, 1 kg static load, typical fingertip force of 5 N, 0.5 mm repeat positioning and a typical 0.7 s opening/closing time. The documents use different quantities and conditions.",
  "触觉版量程0–20 N、分辨率0.1 N。OmniPicker是另款夹爪。": "The tactile version has a 0–20 N range and 0.1 N resolution. OmniPicker is a separate gripper.",
  "OmniHand 早期规格 · X2 开发手册": "Earlier OmniHand specifications · X2 development manual",
  "9 Ah · 13串": "9 Ah · 13S",
  "测距（10%反射率）": "Range at 10% reflectivity",
  "水平视场": "Horizontal FoV",
  "MID-360 · 基础版样机": "MID-360 · base sample",
  "80%反射率时为70 m。垂直−7°至+52°，近盲区0.1 m。": "At 80% reflectivity the range is 70 m. Vertical coverage is −7° to +52° and the close blind zone is 0.1 m.",
  "10 m处测距精密度（1σ）≤2 cm，条件为25 ℃、80%反射率。典型10 Hz，首回波200,000点/s。": "Range precision (1σ) is ≤2 cm at 10 m, 25 °C and 80% reflectivity. Typical frame rate is 10 Hz, with 200,000 first-return points/s.",
  "JT128 · 春晚演出配置": "JT128 · gala configuration",
  "40 m · 全通道": "40 m · all channels",
  "标称量程上限60 m；128通道，典型准确度±3 cm，典型重复性2 cm。": "Instrumented range extends to 60 m. The 128 channels have a typical ranging accuracy of ±3 cm and typical precision of 2 cm.",
  "产品页写超半球189°；手册按激光通道投影写95°（−4.4°至90.5°）。装机遮挡另计。": "The product page quotes 189° across the hyper-hemisphere. The manual gives a 95° channel span (−4.4° to 90.5°). Mounting can restrict coverage.",
  "10/20 Hz；单/双回波分别为1,152,000/2,304,000点/s。": "10/20 Hz. Single and dual returns yield 1,152,000 and 2,304,000 points/s respectively.",
  "E1R · 旗舰焕新版胸前": "E1R · refreshed flagship, chest",
  "垂直视场90°。最远75 m适用另一目标条件；人人造版未配同套感知硬件。": "Vertical FoV is 90°. The 75 m maximum uses a different target condition. The Maker edition has a different sensor configuration.",
  "工业版 · 双目视觉": "Industrial · stereo vision",
  "独立雷达待核": "LiDAR unconfirmed",
  "未披露": "Undisclosed",
  "头部通过双目估算深度。其他位置的雷达型号和实装证据仍缺。": "Head stereo cameras estimate depth. An installed LiDAR model elsewhere on the robot has yet to be identified.",
  "标准本体 · L2": "Standard · L2",
  "90%反射率时30 m；近盲区0.05 m。垂直常规90°、NAGE模式96°。": "30 m at 90% reflectivity. The close blind zone is 0.05 m. Vertical FoV is 90° in normal operation and 96° in NAGE mode.",
  "手册列测量准确度≤2 cm（见规格表注释）。有效64,000点/s，采样128,000点/s。": "The manual specifies ≤2 cm measurement accuracy under its test conditions. Effective output is 64,000 points/s from 128,000 samples/s.",
  "原厂附件 · MID-360": "Catalog option · MID-360",
  "附件目录列此型号，实际选装随订单；范围为单颗原厂规格。": "Listed as an accessory. Installation depends on the order. Figures describe one sensor.",
  "标准机 · 前后各两颗": "Standard · two front and two rear",
  "单颗型号待核": "Individual model unknown",
  "整机覆盖待测": "Installed coverage unknown",
  "原厂给出布局。整机视野还取决于安装角与遮挡。": "The OEM identifies sensor positions. The installed view depends on mounting angles and occlusion.",
  "宾大 Pro 样机 · 4 × MID-360": "UPenn Pro sample · 4 × MID-360",
  "360° / 颗": "360° per sensor",
  "两项数值均为单颗规格。样机配备和标准量产配置分别核对。": "Both figures apply to one sensor. The lab identified this hardware on its Pro sample.",
  "相机与用途": "Camera and function",
  "推荐深度距离": "Recommended depth range",
  "基础版拆机": "Base teardown",
  "深度视场87°×58°；厂商标称在2 m处深度准确度<2%。最高1280×720与最高90 fps为分别公布的上限。": "Depth FoV is 87°×58°. The vendor rates depth accuracy at <2% at 2 m. Its 1280×720 resolution and 90 fps ceilings are specified separately.",
  "RGB支持1920×1080 @ 30 fps。D430提供双目图像，D4计算深度，内置六轴IMU测量相机运动。": "RGB supports 1920×1080 at 30 fps. The D430 provides stereo images, the D4 computes depth and the six-axis IMU measures camera motion.",
  "旗舰焕新版 · 前向深度": "Refreshed flagship · front depth",
  "基线50 mm；1280×800 @ 30 fps。2 m、指定分辨率及中央90%×90% ROI下，空间精度RMSE≤1.5%。另列的最高帧率需按模式读取。": "50 mm baseline and 1280×800 at 30 fps. Spatial precision is ≤1.5% RMSE at 2 m under the specified resolution and central 90%×90% ROI. Maximum frame rates depend on mode.",
  "旗舰焕新版 · 森云": "Refreshed flagship · SENSING",
  "前视、交互、后视 RGB": "Front, interaction and rear RGB",
  "前视2064×1552、最高40 fps；交互2608×1960、最高30 fps；后视2064×1552、最高30 fps。前/后视场156°×120°，交互110°×80°。后视安装方向随批次。": "Front: 2064×1552, up to 40 fps. Interaction: 2608×1960, up to 30 fps. Rear: 2064×1552, up to 30 fps. Front/rear FoV is 156°×120°, interaction 110°×80°. Rear orientation varies by batch.",
  "工业版": "Industrial",
  "头部双目视觉": "Head stereo vision",
  "官方展示头部双目。装在不同位置的深度相机须按工业交付或开发手册分别核对。": "The OEM identifies stereo vision in the head. Depth cameras at other positions require a match to the industrial delivery or development configuration.",
  "开发手册配置": "Development manual",
  "规格范围0.2–10 m；基线100 mm，4 m处RMSE<2%。深度视场水平91°、垂直66°。": "Specified range is 0.2–10 m. Baseline is 100 mm and RMSE is <2% at 4 m. Depth FoV is 91° horizontal and 66° vertical.",
  "标准本体": "Standard",
  "前置广角相机": "Front wide-angle camera",
  "有彩色画面，型号、分辨率及视场仍缺机型级规格。": "The front camera supplies images. Its sensor model, resolution and FoV remain unidentified.",
  "选配深度相机": "Optional depth camera",
  "限于选装D435i。深度视场87°×58°；普通广角相机另列。": "Applies when the D435i is installed. Its depth FoV is 87°×58°. The standard wide-angle camera is listed separately.",
  "标准及巡检选件": "Standard and inspection option",
  "机头广角；选配双光云台": "Front wide-angle camera; optional dual-sensor gimbal",
  "标准相机与可见光/热成像云台用途不同。分辨率、测温范围须匹配云台型号。": "The optional gimbal combines visible and thermal imaging. Resolution and temperature range depend on the gimbal model.",
  "处理器或板卡": "Processor or board",
  "内存或算力": "RAM or compute ceiling",
  "基础版样机": "Base sample",
  "八核CPU；样机有8 GB运行内存。应用帧率取决于模型、数值精度及功耗。": "Eight CPU cores and 8 GB of sample RAM. Application frame rate depends on the workload, numerical precision and power mode.",
  "EDU 扩展位": "EDU expansion",
  "板型待核": "Board variant unknown",
  "选装算力与基础板分开；该台扩展板型号和功耗模式待确认。": "Optional compute is separate from the base board. The installed module and power mode remain unknown.",
  "旗舰开发电脑 PC2": "Flagship development PC2",
  "¹ 开发资料标称上限；数值精度和功耗模式未配齐。PC1运控、PC3交互独立。基础处理器资料对RK3588/S后缀写法有别。": "¹ Development documentation lists a ceiling. Precision and power mode are unspecified. PC1 handles motion and PC3 interaction. Sources differ on the RK3588/S suffix for the base processor.",
  "V1.0 / EDU 文档": "V1.0 / EDU documentation",
  "工业交付板待核": "Industrial board unconfirmed",
  "工业交付尚缺板卡料号及功耗模式，系列峰值不能用于推算实机吞吐量。": "A board part number and power mode are needed to establish throughput on an industrial delivery.",
  "拆机样本": "Teardown sample",
  "两颗4 GB运行内存。": "Two 4 GB RAM packages.",
  "原厂列可选算力范围，板型、精度及模式随配套模块核对。": "The OEM lists this optional range. Board, precision and power mode depend on the module.",
  "标准运控主机": "Standard motion host",
  "负责运动控制，感知另设主机。": "Runs motion control on a host separate from perception.",
  "标准感知主机": "Standard perception host",
  "实验室Pro样机另识别Firefly感知板和x86导航主机。": "The Pro lab sample separately identifies a Firefly perception board and an x86 navigation host.",
  "选配导航主机": "Optional navigation host",
  "对应原厂选配导航主机。": "Applies to the optional OEM navigation computer.",
  "接口或制式": "Interface or standard",
  "速率或条件": "Rate or condition",
  "计算接口板": "Compute interface board",
  "逐口速率待核": "Per-port rates unknown",
  "D435i的USB 3.1 Gen 1描述相机接口。机身对外带宽需单独验证。": "USB 3.1 Gen 1 describes the D435i interface. The robot's external bandwidth needs separate evidence.",
  "旗舰焕新版": "Refreshed flagship",
  "瑞芯微侧USB-C为5 Gbps；Orin侧两个USB-C共享10 Gbps。旧旗舰2A+2C，人人造版1C。": "The Rockchip USB-C port supports 5 Gbps. Two Orin USB-C ports share 10 Gbps. The earlier flagship has 2A+2C and the Maker edition 1C.",
  "背部接口": "Rear panel",
  "并发吞吐待测": "Concurrent throughput unknown",
  "外部接口有据，内部桥接芯片及接口板待核。": "External ports are documented. The bridge chip and internal interface board remain unidentified.",
  "拆机 · EC20-CE": "Teardown · EC20-CE",
  "TDD下行/上行130/30 Mbps。数值为通信模组规格，现场网速取决于网络。": "TDD downlink/uplink is 130/30 Mbps. These are module rates; field speeds depend on the network.",
  "拆机 · BL-M8552BU1": "Teardown · BL-M8552BU1",
  "吞吐待测": "Throughput unmeasured",
  "无线局域网和蜂窝通信各用独立模组。": "Wi-Fi and cellular connectivity use separate modules.",
  "标准及扩展控制器": "Standard and expansion controller",
  "以太网；扩展网口及USB": "Ethernet; expansion Ethernet and USB",
  "逐口共享带宽待核": "Per-port bandwidth sharing unknown",
  "需按控制器具体接口定义核对供电和数据能力。": "Power and data capabilities depend on the controller and connector.",
  "散热或监测方式": "Cooling or monitoring",
  "已公开的测量": "Available measurement",
  "风扇＋铝散热片": "Fan and aluminium heatsink",
  "持续温升待测": "Sustained temperature rise unknown",
  "EDU均热板另有拆机记录。缺同环境、同负载的温升和降频曲线。": "A vapor chamber is documented on an EDU sample. Temperature rise and throttling under matched loads remain unmeasured.",
  "风扇状态监测": "Fan status monitoring",
  "风量待测": "Airflow unknown",
  "诊断表记录告警，风扇位置与计算分路的对应尚待核实。": "Diagnostics identify alarms. The fan-to-compute-rail mapping remains unconfirmed.",
  "维护手册": "Service manual",
  "风扇及通风孔": "Fans and air vents",
  "降频温度待测": "Throttling temperature unknown",
  "手册给出整机检查点，处理器专用散热器待识别。": "The manual locates robot ventilation checks. The processor-specific cooler remains unidentified.",
  "导热垫、热管与风扇": "Thermal pads, heatpipe and fan",
  "热量经散热片排出，缺同负载温升、噪声和降频曲线。": "Heat passes through a heatsink. Matched-load temperature, noise and throttling tests are unavailable.",
  "主机状态接口": "Host telemetry",
  "CPU温度和频率": "CPU temperature and frequency",
  "1 Hz · 状态上报": "1 Hz · status reporting",
  "该频率描述数据刷新。散热能力与降频阈值待实测。": "This rate describes telemetry. Cooling capacity and throttling thresholds require testing.",
  "持久存储": "Persistent storage",
  "使用位置": "Location",
  "系统与日志": "System and logs",
  "运行内存另有8 GB。闪存顺序读写速度和耐久度待核。": "RAM is a separate 8 GB. Sequential storage speed and endurance remain unknown.",
  "旗舰开发电脑": "Flagship development PC",
  "这是标称容量。品牌、剩余空间及写入寿命待核。": "Nominal capacity. Brand, free space and write endurance are unconfirmed.",
  "开发配置": "Development configuration",
  "容量待核": "Capacity unknown",
  "机载记录": "Onboard logging",
  "有机载数据记录功能，工业机磁盘型号及剩余空间待核。": "Onboard logging is supported. The industrial drive and its available space remain unidentified.",
  "系统盘": "System drive",
  "佰维 BWCTAKJ11X64G。系统可用容量、读写速度和寿命待核。": "Biwin BWCTAKJ11X64G. Usable space, speed and endurance remain unknown.",
  "标准及选配主机": "Standard and optional hosts",
  "运控 / 感知 / 选配导航": "Motion / perception / optional navigation",
  "前两项为eMMC。实验室样机导航主机另按实物核对。": "The first two are eMMC. The lab sample has a separately identified navigation computer.",
  "运控方案": "Motion-control system",
  "可确认的能力": "Documented capability",
  "开发接口": "Developer interface",
  "宇树运控": "Unitree motion control",
  "读取机身与关节状态": "Body and joint telemetry",
  "独立运控板与主板的关系待核。主处理器NPU峰值不能用来估计步态控制周期。": "The relationship between motion and main boards is unconfirmed. Main-processor NPU throughput does not establish the gait control period.",
  "PC1 运控": "PC1 motion",
  "与PC2、PC3分设": "Separate from PC2 and PC3",
  "PC3负责交互，PC2供开发。三台电脑的任务和性能边界不同。": "PC3 handles interaction and PC2 development. The computers have distinct roles.",
  "S2 软件适配": "S2 software integration",
  "复用作业技能": "Reusable task skills",
  "实际运控芯片与最低闭环时延尚缺板级证据。": "The motion processor and control-loop latency require board-level evidence.",
  "宇树步态控制": "Unitree gait control",
  "按机身及关节状态调步": "Adjusts gait using body and joint state",
  "SDK提供反馈。实际闭环周期依硬件和固件版本核对。": "The SDK exposes feedback. Loop timing depends on hardware and firmware.",
  "运控主机": "Motion host",
  "感知主机另有8 GB。接口消息率描述上报节奏。": "The separate perception host has 8 GB. Interface rates describe telemetry.",
  "传输或指令": "Transport or commands",
  "反馈或频率": "Feedback or rate",
  "位置与状态": "Position and status",
  "收发器型号、总线速率与端到端时延均待核。": "Transceiver model, bus bitrate and end-to-end latency are unknown.",
  "开发手册": "Development manual",
  "上下肢域控": "Upper/lower-body domain controllers",
  "臂、腿和腰发布关节状态500 Hz；头部333 Hz。命令频率和电驱内部电流环另计。": "Arm, leg and waist status publishes at 500 Hz; head status at 333 Hz. Command and inner current-loop rates are separate.",
  "关节命令": "Joint commands",
  "能读回位置。接口文档未给板级总线与端到端时延。": "Position readback is supported. The internal bus and end-to-end latency are unspecified.",
  "关节控制": "Joint control",
  "关节反馈": "Joint feedback",
  "SDK字段可核对，机内接口板速率与收发器待识别。": "SDK fields are documented. Internal interface-board bitrate and transceiver are unidentified.",
  "UDP 运动指令": "UDP motion commands",
  "200 Hz · 关节状态": "200 Hz · joint state",
  "200 Hz描述开发者收到的关节状态。驱动内部控制周期另计。": "200 Hz describes published joint status. The internal drive loop has a separate timing budget.",
  "测量对象": "Measured quantity",
  "采样或上报": "Sampling or reporting",
  "本体": "Robot body",
  "机身姿态": "Body attitude",
  "相机和雷达各自也可带IMU，本体惯性芯片待识别。": "The camera and LiDAR can each carry an IMU. The body IMU chip remains unidentified.",
  "胸、胯各一只": "One each at chest and hip",
  "六轴 · FSS-IMU16460-DM": "Six axes · FSS-IMU16460-DM",
  "≤1 kHz · 可配置": "≤1 kHz · configurable",
  "三轴角速度、三轴加速度。最高配置与实际订阅率分别核实；模组串口使用六针Pico-Clasp座。": "Three gyroscope and three accelerometer axes. Subscription rate depends on configuration. The module exposes a six-pin Pico-Clasp serial connector.",
  "EDU 开发接口": "EDU interface",
  "加速度、角速度、姿态": "Acceleration, angular velocity, attitude",
  "速率待核": "Rate unconfirmed",
  "可在Orin侧读取数据；芯片、安装位置和量程待确认。": "Orin-side software can read the data. Chip, mounting location and range are unknown.",
  "机身惯性数据": "Body inertial data",
  "本体与L2内置IMU独立。L2的500 Hz上报率只适用于雷达。": "The body IMU is separate from the L2 IMU. Its 500 Hz reporting specification belongs to the LiDAR.",
  "UDP 状态接口": "UDP state interface",
  "姿态、加速度、角速度": "Attitude, acceleration, angular velocity",
  "200 Hz · 上报": "200 Hz · reporting",
  "该值为消息更新频率，芯片最高采样率仍待料号。": "This is the message rate. A chip part number is needed to establish maximum sampling rate.",
  "单次整机续航": "Robot runtime per charge",
  "电池包": "Battery pack",
  "补能方式或时间": "Replenishment",
  "基础 / EDU · 产品页": "Base / EDU · product page",
  "约2 h": "About 2 h",
  "快拆": "Quick release",
  "官网未给负载与速度，列充电器54 V / 5 A。宇树组包并开发BMS。": "The product page does not specify load or speed and lists a 54 V / 5 A charger. Unitree assembles the pack and develops its BMS.",
  "另一份电池手册镜像列46.8 V、421.2 Wh，配54.6 V / 5.5 A充电器，充电约1.5 h；按该手册配套理解。": "A separate battery manual mirror pairs 46.8 V and 421.2 Wh with a 54.6 V / 5.5 A charger and about 1.5 h charging time. These figures describe that manual's pairing.",
  "约2 h @ 0.5 m/s": "About 2 h at 0.5 m/s",
  "开发手册约421 Wh / 产品册约500 Wh¹": "Developer guide ~421 Wh / product brochure ~500 Wh¹",
  "充电≤1.5 h²": "Charge ≤1.5 h²",
  "连续行走。¹ 开发手册约421 Wh，产品册约500 Wh，包号尚未对应。² 开发手册配54.6 V / 10 A充电器。": "Continuous walking. ¹ Development manual: about 421 Wh; brochure: about 500 Wh. Pack IDs have yet to reconcile the figures. ² The manual pairs this time with a 54.6 V / 10 A charger.",
  "V1.0 手册": "V1.0 manual",
  "2.5 h · 综合续航": "2.5 h · mixed use",
  "48 V · 系统电压": "48 V · system voltage",
  "54 V / 8 A 充电": "54 V / 8 A charging",
  "手册未给负载、速度或与工业双电池的包号对应关系。": "Load, speed and pack identity relative to industrial dual batteries are unspecified.",
  "工业双电池": "Industrial dual-battery system",
  "该配置待核": "Unconfirmed for this configuration",
  "双包交替供电": "Two packs alternate",
  "自主换电约3 min": "Autonomous swap ≈3 min",
  "取下一块电池时另一块继续供电。此时间描述换电操作。": "One pack keeps the robot powered while the other is removed. The time describes the swap itself.",
  "约1–2 h": "About 1–2 h",
  "标准包铭牌29.6 V；续航缺统一载荷、路线。BMS有均衡、温度与短路保护。": "Standard pack label: 29.6 V. No common load or route is specified for runtime. BMS functions include balancing, temperature and short-circuit protection.",
  "EDU · 长续航包": "EDU · long-range pack",
  "约2–4 h": "About 2–4 h",
  "长续航包按电池手册列能量，快充规格依充电器配套。": "Energy is taken from the long-range pack manual. Fast charging requires its paired charger.",
  "标准电池包": "Standard pack",
  "4 h 空载 / 2.5 h 载20 kg": "4 h unloaded / 2.5 h at 20 kg",
  "充电2.5–3 h": "Charge 2.5–3 h",
  "容量为25 ℃理想条件。快拆，支持自主充电，充电器84 V / 8 A。线路与速度未说明。": "Capacity is quoted at 25 °C under ideal conditions. Quick release and autonomous charging are supported, with an 84 V / 8 A charger. Route and speed are unspecified.",
  "已知的电芯或监测能力": "Cell identity or monitoring",
  "单体性能": "Individual cell specification",
  "G1 电池包": "G1 pack",
  "外购电芯": "Purchased cells",
  "料号、容量待核": "Part number and capacity unknown",
  "公司客户关系无法对应这块电池。13串和9 Ah均为整包指标。": "The customer relationship has not been linked to this pack. The 13-series layout and 9 Ah rating describe the pack.",
  "电池管理资料": "Battery management data",
  "过压、欠压、单体压差": "Overvoltage, undervoltage and cell imbalance",
  "料号、寿命待核": "Part number and life unknown",
  "诊断资料证明监控功能。单体容量和循环寿命需电芯料号。": "Diagnostics document monitoring. Cell capacity and cycle life require a cell ID.",
  "48 V 锂电系统": "48 V lithium system",
  "化学体系待核": "Cell chemistry unknown",
  "工业双包电芯原厂、料号及循环寿命仍待核实。": "Industrial dual-pack cell maker, part number and cycle life remain unknown.",
  "标准及长续航包": "Standard and long-range packs",
  "型号、倍率待核": "Model and C-rate unknown",
  "8/15 Ah为整包容量。两种包的单体化学体系和寿命分别待核。": "8/15 Ah are pack capacities. Each pack's cell chemistry and life need separate verification.",
  "72 V 整包": "72 V pack",
  "单体料号待核": "Cell part number unknown",
  "22.4 Ah为整包容量。已知公司交易尚未对应X30内部单体。": "22.4 Ah describes the pack. Corporate transactions have yet to identify cells inside the X30.",
  "配电或外设供电": "Distribution or external supply",
  "输出或监控": "Output or monitoring",
  "整机配电": "Robot distribution",
  "整机分路供电": "Power distribution rails",
  "逐路上限待核": "Per-rail limits unknown",
  "54 V / 5 A描述产品页充电器。板上转换效率、额定电流待实测。": "54 V / 5 A describes the charger on the product page. Board efficiency and rated rail current require separate evidence.",
  "旗舰焕新版 · 外设": "Refreshed flagship · peripherals",
  "1 Hz · PMU上报": "1 Hz · PMU reporting",
  "两组数对应不同供电支路。状态话题的刷新周期和保护响应时间分别核实。": "The ratings refer to separate outputs. Telemetry interval and protection response time are different measurements.",
  "腰、腿、电脑等分路": "Waist, leg and computer rails",
  "支路电流、器件温度": "Rail current and device temperature",
  "软件可读取状态；单路额定输出待实装板规格。": "Software exposes telemetry. Rated per-rail output requires the installed board specification.",
  "样机核心板": "Sample core board",
  "多路低压": "Multiple low-voltage rails",
  "此器件给核心板局部供电，实际各路负载和整机配电上限待核。": "This PMIC supplies local core-board rails. Individual loads and whole-robot distribution limits are unknown.",
  "本体外接供电": "External robot supply",
  "外置控制器另有12/24 V接口。600 W适用于本体指定输出。": "Expansion controllers have separate 12/24 V ports. The 600 W ceiling belongs to the specified robot output.",
  "手部或选件": "Hand or option",
  "动作或负载": "Motion or load",
  "基础版": "Base",
  "无主动灵巧手": "No actuated hand",
  "主动手属于另列的EDU配置。": "Actuated hands belong to separately listed EDU configurations.",
  "三指 · 7个主动自由度": "Three fingers · 7 active DoF",
  "最大抓持500 g": "Maximum grasp 500 g",
  "三指自由度为3+2+2。抓持条件为常温、规定掌面方向、直径5 cm硬圆物。手体约710 g；指尖重复定位±2 mm。": "The digits have 3+2+2 DoF. Load is measured at room temperature with a specified palm orientation and a 5 cm rigid round object. Hand weight is about 710 g; fingertip repeat positioning is ±2 mm.",
  "EDU · 因时手": "EDU · Inspire hand",
  "五指手选件": "Optional five-finger hand",
  "实装手号待核": "Installed hand model unknown",
  "具体料号尚未对应样机，抓持力和速度待核。": "Grasp force and speed require an installed hand part number.",
  "OmniHand 灵动款 / 触觉款": "OmniHand standard / tactile",
  "每手10主动 / 16总自由度": "10 active / 16 total DoF per hand",
  "抓握0.5 kg / 勾握1 kg": "Grasp 0.5 kg / hook 1 kg",
  "型号表列典型最大指尖力5 N、重复定位0.5 mm、开合0.7 s。触觉款量程0–20 N、分辨率0.1 N。OmniPicker为另一夹爪选件。": "The model sheet lists a typical maximum fingertip force of 5 N, repeat positioning of 0.5 mm and a 0.7 s open/close time. Tactile variant: 0–20 N range, 0.1 N resolution. OmniPicker is a separate gripper option.",
  "开发文档 · 三 / 四代": "Development docs · Gen 3 / 4",
  "拇指侧摆": "Thumb abduction",
  "分别对应第三和第四代。工业交付手部代次仍待确认。": "Values refer to Gen 3 and Gen 4 respectively. The hand generation delivered on industrial units remains unconfirmed.",
  "无灵巧手": "No dexterous hand",
  "研究用EDU Plus样机可外挂D1机械臂和夹爪，附件负载另计。": "A research EDU Plus sample uses a D1 arm and gripper. Payload belongs to the accessory.",
  "标准工业机以四脚着地；外挂工具须匹配具体配置。": "The standard industrial robot has four feet. External tools require a specific installation.",
  "传动或轴承": "Transmission or bearing",
  "减速比或回差": "Ratio or backlash",
  "小腿拆机样本": "Lower-leg teardown",
  "两级行星减速": "Two-stage planetary",
  "实装齿比待核": "Installed ratio unknown",
  "输出端见交叉滚子轴承。齿比、回差、额定载荷和寿命须按该轴位核对。": "A crossed-roller bearing supports the output. Ratio, backlash, rated load and life require axis-specific evidence.",
  "交叉滚子轴承": "Crossed-roller bearing",
  "膝轴齿比待核": "Knee ratio unknown",
  "公司级采购可追踪。膝轴承寿命与具体供应商还缺轴位证据。": "Corporate procurement is traceable. Knee bearing life and supplier need axis-specific identification.",
  "公司采购记录": "Corporate purchasing record",
  "行星减速器采购": "Planetary reducer purchases",
  "机型与轴位待对应": "Model and axis unconfirmed",
  "供应商目录齿比不能直接对应Walker S2交付件。": "Catalog ratios require an installed reducer part number for this model.",
  "腿部拆机估算": "Leg teardown estimate",
  "行星减速": "Planetary reduction",
  "约6∶1": "About 6:1",
  "数值为样机拆解估算。回差、效率和寿命尚缺同机测量。": "Estimated on a teardown sample. Backlash, efficiency and service life lack measurements on that unit.",
  "每腿三个驱动关节": "Three driven joints per leg",
  "逐轴齿比待核": "Axis-specific ratios unknown",
  "厂商另售关节系列。具体齿比和回差需整机轴位与料号对应。": "The maker also sells standalone joints. Installed ratios and backlash require a matching axis and part number.",
  "所测位置": "Measured output",
  "额定扭矩": "Rated torque",
  "峰值或最大扭矩": "Peak or maximum torque",
  "膝关节输出": "Knee joint output",
  "90 N·m · 最大": "90 N·m · maximum",
  "数值在减速传动后的膝轴测定口径；持续时长和裸电机连续扭矩待核。": "Specified at the knee output after reduction. Duration and bare-motor continuous torque are unreported.",
  "120 N·m · 最大": "120 N·m · maximum",
  "对应EDU膝关节。其他部位的关节模组需单独取值。": "Applies to the EDU knee. Other joint modules have separate specifications.",
  "旗舰焕新版 · PowerFlow": "Refreshed flagship · PowerFlow",
  "120 N·m · 峰值": "120 N·m · peak",
  "低惯量内转子永磁同步电机驱动关节。峰值持续时间、温升及裸电机额定扭矩待核。": "A low-inertia inner-rotor permanent-magnet synchronous motor drives the joint. Peak duration, thermal rise and rated motor torque are unspecified.",
  "225 N·m · 峰值": "225 N·m · peak",
  "手册按轴给值。工业交付批次和裸电机厂商另核。": "The manual specifies torque by axis. Industrial batches and bare-motor suppliers need separate evidence.",
  "踝部单驱输出": "Single ankle drive",
  "65 N·m · 峰值": "65 N·m · peak",
  "这是踝部驱动的额定与峰值输出。": "Rated and peak figures refer to the ankle drive.",
  "最大关节，轴位未明": "Largest joint, axis unspecified",
  "约45 N·m · 最大": "About 45 N·m · maximum",
  "四腿共12个驱动关节。此值只指最大关节，AIR规格栏未给对应值。": "There are 12 driven joints. The figure applies to the largest joint. The AIR column omits this rating.",
  "12个电驱关节": "12 electric joints",
  "可读各轴力矩反馈。反馈字段本身无法确定额定或峰值能力。": "Per-axis torque feedback is available. Telemetry alone does not establish rated or peak output.",
  "位置反馈": "Position feedback",
  "角度性能": "Angular performance",
  "关节": "Joint",
  "双编码器": "Dual encoders",
  "准确度待核": "Accuracy unknown",
  "两路反馈有助于观察传动两端。实际分辨率和误差需编码器料号与标定。": "Two feedback channels can observe both sides of a transmission. Resolution and error require the installed encoder and calibration.",
  "故障表区分两路读角。位数、真实角度误差及回差需同轴测量。": "Diagnostics distinguish two angle channels. Bit depth, angular error and backlash require axis-specific evidence.",
  "电机位置回读": "Motor position readback",
  "位数与精度待核": "Bit depth and accuracy unknown",
  "接口确认能读位置。单双编码器结构及读角芯片待识别。": "Position is readable. Encoder count and angle-sensor chip remain unidentified.",
  "磁性绝对编码器": "Magnetic absolute encoder",
  "零点误差待核": "Zero error unknown",
  "反馈类型有实物依据；分辨率和芯片型号仍需标识。": "The teardown identifies the feedback type. Chip identification is needed for resolution.",
  "关节状态接口": "Joint state interface",
  "12轴角度与角速度": "12-axis angle and speed",
  "原始编码器位数、角度误差及机械回差未披露。": "Native encoder bit depth, angular error and mechanical backlash are unspecified.",
  "驱动功能": "Drive capability",
  "电流或热信息": "Electrical or thermal evidence",
  "小关节拆机": "Small-joint teardown",
  "关节本地驱动板": "Local joint drive board",
  "额定电流待核": "Rated current unknown",
  "板上功率器件丝印尚未确认，持续电流需板级条件。": "Power device markings are unconfirmed. Continuous current requires board-level conditions.",
  "位置、速度、力矩命令": "Position, speed and torque commands",
  "相电流与过温监测": "Phase-current and overtemperature monitoring",
  "诊断区分驱动器、绕组及控制芯片告警。额定电流仍待实物或板级规格。": "Diagnostics distinguish drive, winding and controller alarms. Rated current requires board-level evidence.",
  "一体化关节伺服": "Integrated joint servo",
  "持续电流待核": "Continuous current unknown",
  "板上功率器件和开关频率仍待机型级资料。": "The power devices and switching frequency need model-level evidence.",
  "腿部拆机": "Leg teardown",
  "电机驱动、编码器闭环": "Motor drive and encoder feedback",
  "持续及峰值电流待核": "Continuous and peak current unknown",
  "驱动板与绕组、编码器相连。PWM频率和功率管料号待核。": "The drive connects to the windings and encoder. PWM frequency and power transistor IDs are unknown.",
  "逐轴驱动反馈": "Per-axis drive feedback",
  "温度可读": "Temperature readable",
  "额定电流、功率器件和热告警阈值仍缺逐轴资料。": "Rated current, power devices and thermal alarm thresholds need axis-specific documentation.",
  "结构或重量": "Structure or mass",
  "整机动作或负载": "Robot motion or payload",
  "约35 kg · 高1.32 m": "About 35 kg · 1.32 m tall",
  "23个关节自由度": "23 joint DoF",
  "厂商列手臂最大负载约2 kg，随伸展姿态变化。膝活动范围0–165°适用于关节总成。": "The maker quotes about 2 kg maximum arm load, depending on extension. The 0–165° knee range applies to the joint assembly.",
  "按末端配置": "Depends on end effector",
  "23–43个关节自由度": "23–43 joint DoF",
  "手臂最大负载约3 kg，随姿态变化。整臂负载与手指抓持重量分开。": "Maximum arm payload is about 3 kg, depending on pose. Arm payload and fingertip grasp capacity are measured separately.",
  "约39 kg · 31主动自由度": "About 39 kg · 31 active DoF",
  "单臂最大3 kg¹": "Up to 3 kg per arm¹",
  "¹ 特定姿态，不含末端；全空间≤1 kg，单臂展558 mm。旧旗舰30个主动自由度，人人造版29个。": "¹ Pose-specific, excluding the end effector. Across the workspace the rating is ≤1 kg. Arm reach is 558 mm. The earlier flagship has 30 active DoF and the Maker edition has 29.",
  "腰部约±162°": "Waist about ±162°",
  "0–1.8 m作业区搬运15 kg": "15 kg handling in a 0–1.8 m work zone",
  "厂商列整机协调搬运能力，手指夹力另计。": "The figure describes coordinated whole-robot handling. Fingertip force is a separate metric.",
  "70 kg · 不含灵巧手": "70 kg · excluding hands",
  "臂展177 cm": "Arm span 177 cm",
  "重量及臂展按手册配置列示。": "Mass and span refer to the manual configuration.",
  "带电池站立": "Standing, battery fitted",
  "约15 kg": "About 15 kg",
  "这是站立长、宽、高。承载能力同时受姿态、地面与持续时长影响。": "Standing length, width and height. Carrying capacity also depends on posture, terrain and duration.",
  "约56 kg · 1000 × 470 × 695 mm": "About 56 kg · 1000 × 470 × 695 mm",
  "有效载荷20 kg": "Effective payload 20 kg",
  "85 kg是极限测试。另列的最高4.95 m/s和20 cm台阶分属各自条件，未证实可同时满载达到。": "85 kg is a limit test. The 4.95 m/s top speed and 20 cm step rating have separate conditions; simultaneous full-load operation is unverified.",
  "散热方式或防护": "Cooling or protection",
  "工况或证据范围": "Operating condition or evidence",
  "局部风冷、膝部导热": "Local air cooling and knee heat spreading",
  "持续负载温升待测": "Sustained-load thermal rise unknown",
  "膝部传热结构和腰部风扇分别处理局部热量。缺环境温度与持续负载的同步测量。": "Knee heat spreaders and a waist fan manage local heat. Matched ambient and sustained-load measurements are unavailable.",
  "大腿风扇故障监测": "Thigh fan fault monitoring",
  "整机环境−10至40 ℃": "Robot ambient −10 to 40 °C",
  "温度范围针对整机。风扇风量和关节持续温升待测。": "The temperature range applies to the robot. Fan airflow and sustained joint temperature rise remain unmeasured.",
  "风量、热阻待测": "Airflow and thermal resistance unknown",
  "维护手册支持空气通道的位置。持续搬运时长仍需工况测试。": "The service manual documents the air path. Continuous handling duration needs a task-specific test.",
  "关节热管辅助散热": "Joint heatpipe cooling",
  "持续散热功率待测": "Sustained heat dissipation unknown",
  "四种配置均列热管。温升和热阻需在同环境同负载下测试。": "All four configurations list heatpipes. Temperature rise and thermal resistance require matched ambient and load conditions.",
  "整机额定": "Whole robot",
  "整机防尘防水和环境温度范围可核对；裸关节热阻、可连续散去的功率另查。": "Ingress protection and ambient operating range apply to the complete robot. Bare-joint thermal resistance and continuous heat dissipation remain unknown.",
  "线束或接口": "Harness or connector",
  "电气或机械边界": "Electrical or mechanical limit",
  "中空走线 · XT30": "Hollow joint routing · XT30",
  "弯折寿命待测": "Flex life unknown",
  "允许电流依装机线径、端子及散热条件确定。": "Current capacity depends on installed wire gauge, terminals and cooling.",
  "外设电源口": "External power sockets",
  "这是两路外设电源的工作额定值。内部线束弯折寿命和端子极限须另查。": "These are working ratings for two external supplies. Internal harness flex life and terminal limits need separate data.",
  "机身背部": "Rear panel",
  "网口、USB、充电口": "Ethernet, USB and charging ports",
  "机内线规待核": "Internal wire gauge unknown",
  "供应商客户关系尚未对应到背部端子料号。过流与弯折寿命待测。": "Supplier customer disclosures have not identified the rear terminals. Current capacity and flex life are unknown.",
  "膝部样机": "Knee sample",
  "内走线与接头固定": "Internal routing and connector retention",
  "实物可确认走线。线材订单仍缺对应型号及持续载流条件。": "The sample shows routing. Wire orders have yet to establish the installed model and continuous current rating.",
  "外部扩展口": "External expansion ports",
  "以太网与供电针脚": "Ethernet and power pinout",
  "逐线载流待核": "Per-wire current unknown",
  "接口手册给出针脚。线束原厂、插拔寿命及弯折寿命待核。": "The interface manual gives pin assignments. Harness maker, mating life and flex life remain unknown.",
  "落脚结构": "Foot structure",
  "可核规格": "Documented specification",
  "原厂足端附件": "OEM foot accessory",
  "可快换足端": "Quick-change foot",
  "56 g / 件": "56 g each",
  "重量针对单件附件。抓地系数、耐磨里程及地面条件待测。": "Mass refers to one accessory. Friction, wear distance and surface conditions are unmeasured.",
  "模型可定位四个落脚点": "Four contact points in model",
  "材料与寿命待核": "Material and life unknown",
  "整机越障能力不能直接说明脚垫材料或摩擦性能。": "Whole-robot obstacle clearance does not establish pad material or friction.",
  "足力证据": "Foot-force evidence",
  "量程与精度": "Range and accuracy",
  "原厂配置列足端力传感器": "Foot-force sensor listed by OEM",
  "其他版本应逐配置核对。SDK足力字段无法单独确认同一硬件。": "Other editions require separate configuration checks. An SDK force field alone does not identify the same hardware.",
  "可读取关节力矩": "Joint torque is readable",
  "独立足力器件待核": "Dedicated foot sensor unknown",
  "软件估力与直接测量是两种方法。实际器件、量程和标定尚待机型证据。": "Software estimation and direct force sensing are different mechanisms. Installed sensor, range and calibration remain unidentified.",
  "G1 电池与充电器手册 · 镜像": "G1 battery and charger manual · mirror",
  "产品技术资料": "Product documentation",
  "Go2 电池与充电器手册 · 镜像": "Go2 battery and charger manual · mirror",
  "OmniHand 灵动款参数表 · 镜像": "OmniHand model specifications · mirror",
  "禾赛 JT128 手册 · 量程与视场": "Hesai JT128 manual · range and FoV",
  "速腾聚创 E1R 产品参数": "RoboSense E1R product specifications",
  "E1R 手册 · 量程与照度": "E1R manual · range and illumination",
  "宇树 L2 手册 · 测量条件": "Unitree L2 manual · measurement conditions",
  "移远 EC20-CE Mini PCIe 速率表": "Quectel EC20-CE Mini PCIe data rates",
  "Walker S2 产品手册 · 综合续航": "Walker S2 product manual · mixed-use runtime",
  "Gemini 335 原厂规格 · 深度模式": "Gemini 335 specifications · depth modes",
  "雷达的角速度与加速度": "LiDAR angular velocity and acceleration",
  "厂商列ICM40609，样机的完整后缀待核。": "The LiDAR maker lists ICM40609. The sample's full suffix is unconfirmed.",
  "发射波长": "Emission wavelength",
  "波长描述光源，量程见整颗雷达。": "Wavelength describes the light source. Range belongs to the complete LiDAR.",
  "处理任务": "Processing task",
  "双目视差转深度": "Converts stereo disparity to depth",
  "相机内部计算深度，主机可直接读取深度数据。": "Computes depth inside the camera so the host can read a depth stream.",
  "模组作用": "Module function",
  "左右红外双目成像": "Left and right infrared stereo imaging",
  "为D4提供双目图像；推荐测距属于配套D435i成品。": "Supplies stereo images to the D4. The working range is specified for the assembled D435i.",
  "彩色输出": "Color output",
  "彩色模组记录外观。深度帧率另计。": "Records appearance. Depth frame rate is specified separately.",
  "惯性测量": "Inertial measurement",
  "三轴加速度＋三轴角速度": "Three acceleration and three angular-rate axes",
  "BMI055/BMI085随相机硬件版本，样机实装待确认。": "BMI055/BMI085 depends on camera revision. The sample needs identification.",
  "运行内存": "Working memory",
  "样机内存供程序运行；持久存储见06。": "RAM serves running programs. Persistent storage is listed under 06.",
  "产品页充电器": "Product-page charger",
  "电池手册另列54.6 V / 5.5 A；按对应电池与充电器核对。": "A separate pack manual specifies 54.6 V / 5.5 A. Match the battery and charger versions.",
  "输入": "Input",
  "四麦克风阵列": "Four-microphone array",
  "用于采集环境声音与语音。": "Captures ambient sound and speech.",
  "输出功率": "Output power",
  "用于播放语音与提示音。": "Plays speech and alerts.",
  "在相机内计算深度": "Computes depth inside the camera",
  "推荐距离针对配套Gemini 335整机。": "The recommended distance applies to the assembled Gemini 335.",
  "采样 / 上报": "Sampling / reporting",
  "适用于雷达内置IMU，机器人本体IMU另见09。": "Applies to the LiDAR IMU. The robot body IMU is under 09.",
  "有效点频": "Effective point rate",
  "采样频率128,000点/s，点频描述点云输出。": "128,000 samples/s. Effective point rate describes point-cloud output.",
  "样机运行内存": "Sample RAM",
  "两颗合计8 GB。": "8 GB total across two packages.",
  "通信模组内存": "Modem memory",
  "内存位于蜂窝模组。系统盘见06。": "The memory is inside the cellular modem. System storage is under 06.",
  "标准 / 快充": "Standard / fast charger",
  "两种配套充电器输出电流不同。": "The two chargers have different rated output currents.",
  "标准包铭牌": "Standard pack label",
  "对应标准包；长续航包另有额定值。": "Applies to the standard pack. The long-range pack has its own rating.",
  "性能与工况": "Specifications and conditions",
  "查看能力与依据": "Specifications and evidence",
  "其余工况与说明": "More conditions and notes",
  "规格出处": "Specification sources",
  "机型及配置": "Robot and configuration",
  "此配置的性能仍待核实。": "Performance for this configuration remains unconfirmed.",
  "该型号的能力": "Component specifications",
  "关节总成输出": "Joint assembly output",
  "对照本编号三项指标": "Compare metrics for this part",
  "本机": "This robot",
  "配置与型号": "Configuration and model",
  "配置及条件": "Configuration and conditions",
  "公开参数": "Published specifications",
  "能力未披露": "Performance undisclosed",
  "查看条件及出处": "Conditions and sources",
  "补能方式或充电器": "Replenishment or charger",
  "手册列盲区0.1 m，测距精密度±5 cm（1σ）；条件为10–30 m、50%漫反射靶。": "The manual gives a 0.1 m blind zone and ±5 cm precision (1σ), tested at 10–30 m with a 50% diffuse target.",
  "智元另列最高60 fps，未将其与最高深度分辨率配对。1280×800、2 m处的深度视场为90°×65°（±3°）。": "AGIBOT separately quotes up to 60 fps without pairing it with the maximum depth resolution. At 1280×800 and 2 m, depth FoV is 90°×65° (±3°).",
  "高盛《中国AI机器人指南》（2026年11月26日，第28页）列AGX Orin最高275 TOPS（INT8）；这条二手记录没有给出工业交付件板号和功耗模式。": "Goldman Sachs’ China AI Robotics Guide (26 Nov 2026, p. 28) quotes up to 275 TOPS (INT8) for AGX Orin. That secondary entry gives no board ID or power mode for an industrial unit.",
  "国信证券招股书梳理（2026年8月22日，第9页）另列模组瞬时140 N·m，缺G1膝轴及配置对应。该值仅作口径核对。": "Guosen Securities’ prospectus review (22 Aug 2026, p. 9) quotes 140 N·m instantaneous module torque. It gives no match to a G1 knee axis or edition.",
  "申万宏源（2026年11月25日，第14页）写空载1–2 h；华泰（11月11日，第10页）及光大（12月7日，第24页）写约2–4 h。研报未对应包号；表中按原厂配置分档。": "SWS Research (25 Nov 2026, p. 14) gives 1–2 h unloaded; Huatai (11 Nov, p. 10) and Everbright (7 Dec, p. 24) give about 2–4 h. The reports do not identify pack IDs. The table follows OEM configurations.",
  "瑞银（2026年8月28日，第7页）列身高127 cm；表中站立高度采用宇树当前规格。两个数值的测量姿态未对齐。": "UBS (28 Aug 2026, p. 7) listed a height of 127 cm. The table uses Unitree’s standing spec. The measurement poses have not been reconciled.",
  "华泰（2026年11月11日，第10页）列12 kg极限载荷。额定持续载荷需具体姿态和温升条件。": "Huatai (11 Nov 2026, p. 10) lists a 12 kg limit load. A continuous rating requires posture and thermal conditions.",
  "EDU · 电池维护手册": "EDU · battery maintenance manual",
  "30 Ah 主电池 / 3 Ah 电池": "30 Ah main battery / 3 Ah battery",
  "按手册分开维护": "Separate maintenance instructions",
  "手册分别说明两块电池的维护。工业版可热换双包的容量需独立证据。": "The manual gives separate maintenance instructions for these batteries. Capacity of the industrial hot-swappable packs requires independent evidence.",
  "触摸芯片最高采样率": "Maximum touch sampling rate",
  "AW93208GQNR识别点击、长按和滑动。该频率属于触摸芯片。": "The AW93208GQNR detects taps, holds and swipes. The rate describes touch sensing.",
  "机型与部件证据": "Installation and component evidence",
  "同位置对照，配置见各行。": "Comparison by position. Configurations are identified in each row.",
  "同位置的部件能力": "Compare the parent part",
  "本机实装与该子件的同行型号尚未对应。": "An installed counterpart for this component has yet to be identified on the peer model.",
  "接口频率待核": "Interface rate unverified",
  "编码器角度误差待核": "Encoder angle error unverified",
  "角度精度或分辨率": "Angular accuracy or resolution",
  "状态上报频率": "State report rate",
  "AIR、PRO、X 配 3.5 A 标准充电器，EDU 配 9 A 快充。": "AIR, PRO and X list the 3.5 A charger. EDU lists the 9 A fast charger.",
  "基础版 / EDU 无手配置": "Base / EDU without a hand",
  "整机重量与尺寸": "Body weight and dimensions",
  "自由度或活动范围": "Degrees of freedom or reach",
  "负载及测量部位": "Load and point of application",
  "单臂最大约2 kg，随姿态变化": "Arm max. ~2 kg, posture dependent",
  "单臂最大约3 kg，随姿态变化": "Arm max. ~3 kg, posture dependent",
  "约39 kg": "~39 kg",
  "31主动自由度 · 单臂展558 mm": "31 active DoF · single-arm reach 558 mm",
  "该配置重量待核": "Weight for this configuration unverified",
  "双臂最大15 kg": "Both arms combined: max. 15 kg",
  "手册中体重与臂展均不含灵巧手。双臂协同负载按该手册列值。": "The manual excludes dexterous hands from weight and armspan. The load applies to the two arms together.",
  "台阶高度20 cm": "Step height 20 cm",
  "约15 kg为带电池整机重量，尺寸按站立姿态。厂商分别列载荷及最大值，未给持续时间、速度与测试地面。": "Weight includes the battery. Dimensions are for standing. Unitree lists payload and maximum separately, without duration, speed or surface.",
  "约15 kg · 70 × 31 × 40 cm": "~15 kg · 70 × 31 × 40 cm",
  "小腿关节 −156° 至 −48°": "Shank joint −156° to −48°",
  "约7 kg · 最大约10 kg": "~7 kg · max. ~10 kg",
  "约8 kg · 最大约10 kg": "~8 kg · max. ~10 kg",
  "约8 kg · 最大约12 kg": "~8 kg · max. ~12 kg",
  "标准运控与感知主机": "Standard motion and perception hosts",
  "运控 / 感知": "Motion / perception",
  "运控主机配32 GB，感知主机配64 GB。": "The motion host has 32 GB and the perception host has 64 GB.",
  "导航": "Navigation",
  "此容量对应原厂选配智能控制器内的导航主机。": "This capacity applies to the navigation host in the optional DEEP Robotics controller.",
  "宾大 Pro 样机 · 导航主机": "Penn Pro sample · navigation host",
  "实验室在这台样机上记录了x86导航机和31 GB内存。原厂选配RK3588导航主机另列。": "The lab reports x86 and 31 GB of RAM for navigation on its sample. The factory-option RK3588 host is listed separately.",
  "EDU · 原厂深度相机配置": "EDU · factory depth camera",
  "深度相机，型号待核": "Depth camera, model unverified",
  "距离待型号确认": "Range depends on model identification",
  "官网在 EDU 的附件栏列有深度相机，未注明品牌。D435i 的测距仅适用于有该型号依据的选装件。": "The EDU accessories column lists a depth camera without a brand. The D435i range applies only to the identified accessory.",
  "PRO / X / EDU · 基础算力": "PRO / X / EDU · base compute",
  "八核高性能 CPU": "Eight-core CPU",
  "芯片型号与内存待核": "Chip model and memory unverified",
  "按原厂配置表。单台拆机的芯片和 EDU 扩展算力分别列示。": "From the factory configuration table. The teardown processor and the EDU expansion module have separate records.",
  "原厂表把足端力传感器列入 EDU。测力元件型号、量程及标定方法未披露。": "The factory table lists the foot force sensor for EDU. Its model, range and calibration are undisclosed.",
  "原厂表未列为配备": "Not listed as equipped",
  "标准配置无测量规格": "No measurement specification for this configuration",
  "三个版本的原厂配置栏均为空心圆。SDK 有足力字段，无法据此识别实装传感器。": "The three factory columns show an open circle. An SDK foot-force field alone does not establish that a sensor is installed.",
  "EDU · 原厂配置": "EDU · factory configuration",
  "配备三维雷达，型号待核": "3D LiDAR fitted; model unverified",
  "视场待型号确认": "Field of view depends on model identification",
  "官网确认 EDU 配备三维雷达。基础版拆出的 MID-360 及演出用 JT128 各有独立证据。": "Unitree lists 3D LiDAR for EDU. The base sample MID-360 and performance-unit JT128 have separate evidence.",
  "官网确认 EDU 有深度相机。基础版样机的 D435i 测距范围保留在该型号行。": "Unitree lists a depth camera for EDU. The D435i range belongs to the identified base-model sample.",
  "基础与 EDU · 原厂基础算力": "Base and EDU · factory base compute",
  "原厂表未列内存": "Memory not listed in the factory table",
  "此行指基础计算平台。具体样机识别出的 RK3588 和 EDU 可选 Orin 分列。": "This is the base computing platform. The sampled RK3588 and optional EDU Orin have separate records.",
  "基础与 EDU · 原厂冷却方式": "Base and EDU · factory cooling",
  "局部风冷": "Local air cooling",
  "散热功率待测": "Cooling capacity unmeasured",
  "原厂对两版均列局部风冷。膝部导热结构仍按已拆样机核对。": "Unitree lists local air cooling for both versions. The knee heat path is specific to the teardown evidence.",
  "全系 · 无线局域网": "All editions · wireless LAN",
  "双频，实机吞吐待测": "Dual band; actual throughput unmeasured",
  "宇树列四个版本均支持双频 Wi-Fi 6。拆机识别出的模组型号只归属于该样本。": "Unitree lists dual-band Wi-Fi 6 for all four editions. The identified radio module is scoped to the sampled unit.",
  "PRO / X / EDU · 蜂窝通信": "PRO / X / EDU · cellular",
  "实机网速待测": "Actual network speed unmeasured",
  "原厂列有带 GPS 的 4G 模组。具体供应商与可用网络随批次和销售地区核对。": "The factory table lists a 4G module with GPS. Supplier and network availability depend on the batch and sales region.",
  "选装智能控制器": "Optional smart controller",
  "对外总功率≤600 W": "Total external output ≤600 W",
  "12 V LAN口最高36 W，24 V LAN口最高72 W，独立24 V供电口最高480 W。同时使用受总功率限制。": "The 12 V LAN output is rated up to 36 W, the 24 V LAN output up to 72 W, and the dedicated 24 V output up to 480 W. The aggregate limit also applies.",
  "宾大 Pro 样机 · 感知主机": "Penn Pro sample · perception host",
  "样机内存待核": "Sample RAM unverified",
  "该样机另有独立 x86 导航电脑，两台主机承担不同任务。": "This sample also has a separate x86 navigation host. The two computers serve different roles."
};
for (const [cn,en] of Object.entries(capabilityEnglish)) window.ATLAS_EN[cn] ??= en;

