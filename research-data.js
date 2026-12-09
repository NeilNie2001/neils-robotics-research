/* Bilingual research revisions. Each amendment identifies its existing card by name.
   Keeping routing IDs independent of editorial titles preserves older bookmarks. */
'use strict';
{
  const {records, sources} = window.ATLAS_DATA;
  const en = window.ATLAS_EN;
  Object.assign(sources, {
  "R005": {
    "title": "G1 电池与充电器 V1.0",
    "url": "https://www.ifixit.com/Document/yX5nUZ6bFvsv2nKC/G1-Battery_%26_Charger.pdf",
    "publisher": "宇树科技",
    "type": "研究原始资料",
    "locator": "额定输入、输出及充电时间",
    "checked": "2026-12-08"
  },
  "R011": {
    "title": "D435i 惯导芯片换料通知",
    "url": "https://cdrdv2.intel.com/v1/dl/getContent/802649?fileName=PCN118035-00.pdf",
    "publisher": "英特尔",
    "type": "研究原始资料",
    "locator": "PCN 118035，BMI055／BMI085",
    "checked": "2026-12-08"
  },
  "R106": {
    "title": "X2 传感器数据接口",
    "url": "https://x2-aimdk.agibot.com/zh-cn/latest/Interface/hal/sensor.html",
    "publisher": "智元",
    "type": "研究原始资料",
    "locator": "相机与 IMU 数据话题",
    "checked": "2026-12-08"
  },
  "R118": {
    "title": "FSS-IMU16460-DM 产品手册 V1.5",
    "url": "https://data.forsense-imu.com/ProductFile/link/product/16460-DM/Product%20manual/download.php",
    "publisher": "原极",
    "type": "研究原始资料",
    "locator": "输出频率及第 8 页对接连接器",
    "checked": "2026-12-08"
  },
  "R302": {
    "title": "Go2 开发文档 · 硬件规格",
    "url": "https://support.unitree.com/home/en/developer/about_Go2",
    "publisher": "宇树科技",
    "type": "研究原始资料",
    "locator": "前置相机、图传、质量及配置表",
    "checked": "2026-12-08"
  },
  "R306": {
    "title": "Go2 执行器拆解 · 齿数与磁环",
    "url": "https://www.simplexitypd.com/blog/unitree-go2-motor-teardown/",
    "publisher": "Simplexity",
    "type": "研究原始资料",
    "locator": "齿轮、电磁结构及驱动电路",
    "checked": "2026-12-08"
  },
  "R313": {
    "title": "Go2 SDK · 状态消息定义",
    "url": "https://github.com/unitreerobotics/unitree_sdk2/blob/c55e8558f231b055aacc9237139c589eb9beb961/include/unitree/idl/go2/LowState_.hpp",
    "publisher": "宇树科技",
    "type": "研究原始资料",
    "locator": "LowState，足端力与估计值字段",
    "checked": "2026-12-08"
  },
  "R314": {
    "title": "Go2 SDK · 命令消息定义",
    "url": "https://github.com/unitreerobotics/unitree_sdk2/blob/main/include/unitree/idl/go2/LowCmd_.hpp",
    "publisher": "宇树科技",
    "type": "研究原始资料",
    "locator": "LowCmd 电机命令数组",
    "checked": "2026-12-08"
  },
  "R403": {
    "title": "X30 官方机械模型",
    "url": "https://raw.githubusercontent.com/DeepRoboticsLab/deep_robotics_model/main/X30/urdf/X30.urdf",
    "publisher": "云深处",
    "type": "研究原始资料",
    "locator": "HipX、HipY、Knee、Ankle 及 FOOT",
    "checked": "2026-12-08"
  },
  "DX": {
    "title": "云深处问询 · 雷达采购型号与门槛",
    "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202608/002190_20260807_MP3Z.pdf#page=213",
    "publisher": "云深处",
    "type": "研究原始资料",
    "locator": "PDF 第 213 页起",
    "checked": "2026-12-08"
  },
  "DM": {
    "title": "云深处问询 · 电机组件采购",
    "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202608/002190_20260807_MP3Z.pdf#page=220",
    "publisher": "云深处",
    "type": "研究原始资料",
    "locator": "PDF 第 220 页起",
    "checked": "2026-12-08"
  },
  "DB": {
    "title": "云深处问询 · 电池主要供方与采购额",
    "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202608/002190_20260807_MP3Z.pdf#page=221",
    "publisher": "云深处",
    "type": "研究原始资料",
    "locator": "PDF 第 221 页起",
    "checked": "2026-12-08"
  },
  "DT": {
    "title": "云深处申报稿 · 主要供应商",
    "url": "https://dataclouds.cninfo.com.cn/sjother2/documents/2026/2026-05-18/3ef52e260c1cc31a8c57ab5e0abf2c14.pdf#page=133",
    "publisher": "云深处",
    "type": "研究原始资料",
    "locator": "PDF 第 133 页，全年供应商总额",
    "checked": "2026-12-08"
  },
  "UH": {
    "title": "宇树问询 · 人形整机与灵巧手",
    "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=134",
    "publisher": "宇树科技",
    "type": "研究原始资料",
    "locator": "PDF 第 134 页，2025 年前三季度",
    "checked": "2026-12-08"
  },
  "UF": {
    "title": "宇树招股书 · 全年电气类材料",
    "url": "https://pdf.dfcfw.com/pdf/H2_AN202608131827947910_1.pdf#page=150",
    "publisher": "宇树科技",
    "type": "研究原始资料",
    "locator": "PDF 第 150 页，2025 年供应商 D",
    "checked": "2026-12-08"
  },
  "HK": {
    "title": "江波龙 · H 股上市主体及代码",
    "url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/1029/2026102901956_c.pdf#page=18",
    "publisher": "香港交易所",
    "type": "研究原始资料",
    "locator": "PDF 第 18 页，09976",
    "checked": "2026-12-08"
  },
  "YG": {
    "title": "永贵 · 公司名称与证券简称变更公告",
    "url": "https://static.cninfo.com.cn/finalpage/2026-11-21/1225682712.PDF",
    "publisher": "永贵智能",
    "type": "研究原始资料",
    "locator": "2026 年 11 月 21 日公告",
    "checked": "2026-12-08"
  },
  "NS": {
    "title": "纽氏达特 · 2025 年第三大客户",
    "url": "https://dataclouds.cninfo.com.cn/sjother2/documents/2026/2026-10-23/d992ac3948d2b07d125292d6344858d9.pdf#page=151",
    "publisher": "纽氏达特",
    "type": "研究原始资料",
    "locator": "PDF 第 151 页，主营收入与关联方合并范围",
    "checked": "2026-12-08"
  },
  "LEADQA": {
    "title": "雷赛业绩说明会 · 智元合作及公司交付",
    "url": "https://static.cninfo.com.cn/finalpage/2026-04-28/1225238225.PDF#page=13",
    "publisher": "雷赛智能",
    "type": "研究原始资料",
    "locator": "2026 年 4 月 28 日，第 13、18 页，问 25、38",
    "checked": "2026-12-08"
  },
  "ZCFY": {
    "title": "珠城科技 2025 年报 · 优必选样品验证",
    "url": "https://disc.static.szse.cn/download/disc/disk03/finalpage/2026-03-31/3eea5236-5121-446f-bbc6-8b0cd556c2ad.PDF#page=33",
    "publisher": "珠城科技",
    "type": "研究原始资料",
    "locator": "经营计划，样品订单与验证",
    "checked": "2026-12-08"
  },
  "AMXT": {
    "title": "艾迈斯产品目录 · XT30UPB-F",
    "url": "https://china-amass.com/public/upload/20260207/7fa24f5a6f35ec66c7a115c07a34ab06.pdf#page=10",
    "publisher": "艾迈斯",
    "type": "研究原始资料",
    "locator": "2026 年版，第 10 页",
    "checked": "2026-12-08"
  }
});
  const amendments = [
    ["g1", "01", "", true, "中邮所拆的一台 G1 基础版使用览沃 MID-360。禾赛另披露，2026 年春晚演出的 G1 使用 JT128。", "China Post Securities identified a Livox MID-360 in one base G1. Hesai separately identified its JT128 on G1 robots used in the 2026 Spring Festival Gala.", ["G1T", "HJ"]],
    ["g1", "01", "雷达直供与代理 · 公司采购", false, "2025 年前三季度，宇树向供应商 D 采购 1,983.74 万元。全年披露的 3,003.53 万元涵盖电气类材料；两张表都未给出这台 G1 的雷达进价。", "Unitree purchased RMB 19.8374 million from supplier D in the first nine months of 2025. The full-year figure of RMB 30.0353 million covers electrical materials. Neither table identifies the price paid for this sample’s lidar.", ["UQB", "UF"]],
    ["g1", "01", "JT128 · 春晚演出用机", true, "禾赛点名春晚演出的 G1 使用 JT128。产品页列超半球视场 189°、重量 265 g；J01 手册列激光通道投影 95°（−4.4° 至 +90.5°）、重量低于 250 g。角度定义不同，重量差异尚未对应具体修订。", "Hesai identified the JT128 on the G1 used in the gala. Its product page lists 189° hemispherical coverage and 265 g. Manual J01 gives a 95° channel projection (−4.4° to +90.5°) and under 250 g. The angles use different definitions, and the weights have not been matched to hardware revisions.", ["JTM"]],
    ["g1", "02", "", true, "中邮所拆的一台基础版 G1 使用 RealSense D435i。相机由 D430 双目模组采集深度图像，D4 视觉处理器计算深度。", "A base G1 examined by China Post Securities used a RealSense D435i. Its D430 stereo module captures the image pair and its D4 vision processor computes depth.", ["UT_GSEN", "UT_RS"]],
    ["g1", "02", "D435i 深度相机", false, "D430 的双目基线为 50 mm。手册的 87° × 58° 深度视场对应 HD 16:9、2 m；1280 × 720 下的最小深度为 280 mm。厂商曾将 IMU 从 BMI055 更改为 BMI085，所拆相机的硬件修订仍待识别。", "The D430 has a 50 mm stereo baseline. The manual specifies an 87° × 58° depth field of view at 2 m in HD 16:9 and a 280 mm minimum depth at 1280 × 720. The manufacturer changed the IMU from BMI055 to BMI085; the revision fitted to this camera is unknown.", ["UT_RS", "R011"]],
    ["g1", "03", "RK3588S · 主处理器", false, "RK3588S 的后缀来自拆解第 27 页正文。瑞芯微 RK3588 的产品页仅作系列参考，板上实装识别以这台样机为限。", "The S suffix comes from the text on page 27 of the teardown. Rockchip’s RK3588 page provides family context. The installed part identification applies to this sample.", ["UT_GBRD"]],
    ["g1", "04", "计算平台接口板", false, "拆机另见头部 MCU 板和高速差分线。相机端 USB 3.1 Gen 1 的规范无法确定机身桥接芯片或整板制造商。", "The teardown also shows a head MCU board and a high-speed differential link. The camera’s USB 3.1 Gen 1 interface does not identify the body-side bridge or board manufacturer.", ["G1T", "UQB"]],
    ["g1", "05", "处理器散热组件", false, "主处理器的风扇与散热片用于计算板。腰部风扇和膝部导热件的拆解证据见 19 号。", "The fan and heat sink here cool the processor board. The waist fan and knee heat spreader are documented under part 19.", ["G1T"]],
    ["g1", "06", "FORESEE 64 GB 持久存储", false, "该样本确认到江波龙品牌及封装料号。内部 NAND 原厂、计入宇树哪一批采购，仍缺相应凭证。", "The sample establishes Longsys’s brand and package part number. The NAND manufacturer and the corresponding Unitree purchase lot remain unidentified.", ["UT_GBRD", "HK"]],
    ["g1", "08", "关节 CAN 通信接口", false, "CANH 和 CANL 是同一 CAN 总线的一对差分信号线。中邮观察到同一肢体的关节串接，未测总线波特率和端到端时延。", "CANH and CANL form the differential pair of one CAN bus. The teardown shows daisy-chained joints on a limb and gives no measured bitrate or end-to-end latency.", ["G1T"]],
    ["g1", "10", "快拆电池包与 BMS", false, "V1.0 电池手册列 46.8 V、421.2 Wh，所配充电器为 54.6 V／5.5 A，充满约 1.5 小时。官网另列 54 V／5 A 充电器和约 2 小时续航。", "The V1.0 battery manual gives 46.8 V, 421.2 Wh and about 1.5 hours to charge with its 54.6 V/5.5 A charger. The product page separately lists a 54 V/5 A charger and about two hours of runtime.", ["G1BMAN"]],
    ["g1", "12", "整机配电和电源管理模块", false, "拆机可见肢体末端关节供电线上有分布式电容缓冲。其位置在电池包外，元件厂牌待核。", "The teardown shows distributed buffer capacitors on the power feed to the end joints. These sit outside the battery pack; their manufacturer is unknown.", ["G1T"]],
    ["g1", "13", "因时五指手", false, "宇树披露因时是其外购灵巧手的主要供应商。2025 年前三季度售出的 3,551 台人形机器人中，445 台配外购手，521 台配自研手，2,585 台未配灵巧手。该分母覆盖公司人形整机，各品牌在 G1 上的装配数量未披露。", "Unitree named Inspire as a major external hand supplier. Of 3,551 humanoids sold in the first nine months of 2025, 445 had bought-in hands, 521 had in-house hands and 2,585 had no dexterous hands. The figures cover company-wide humanoid sales. Brand-level G1 fitment counts were not disclosed.", ["UH"]],
    ["g1", "13", "Dex3-1 三指手", false, "Dex3-1 手本体有 7 个主动自由度，腕部可选两轴另计。500 g 抓持指标适用于常温、掌面向下或向左、直径 5 cm 的硬质圆形物体。", "The Dex3-1 hand has seven active degrees of freedom, with two optional wrist axes counted separately. The 500 g grasp specification uses a hard round object 5 cm in diameter at room temperature with the palm facing down or left.", ["UT_DEX"]],
    ["g1", "14", "小腿关节 · 两级行星减速器", false, "中邮按两级太阳轮／行星轮／齿圈齿数 18／14／60 和 16／20／60 给出约 20.58 的总减速比。该小腿关节通过连杆驱动脚踝，同一样本的输出端轴承标为 CRBT355A 10E4J3。", "China Post Securities gives an overall ratio of about 20.58 for two planetary stages, with sun/planet/ring tooth counts of 18/14/60 and 16/20/60. This lower-leg joint drives the ankle through links. Its output bearing is identified as CRBT355A 10E4J3.", ["G1J"]],
    ["g1", "15", "内转子永磁同步电机", false, "官网的基础版 90 N·m、EDU 120 N·m 是膝关节最大输出扭矩。裸电机的持续额定扭矩、峰值持续时间及测点未披露。", "Unitree specifies maximum knee-joint output torque of 90 N·m for the base model and 120 N·m for EDU. Continuous bare-motor torque, peak duration and measurement point are undisclosed.", ["G1"]],
    ["g1", "17", "芯片和功率管代理", true, "宇树通过该代理采购过芯片及 MOS 管。中邮拆到的圆形驱动板位于小腿的小关节，通过连杆驱动脚踝；板上芯片标识被遮蔽，代理商与这块板的关系待核。", "Unitree has sourced chips and MOSFETs through this distributor. The round drive board in the teardown belongs to a small lower-leg joint that drives the ankle through links. The chip markings were obscured and the distributor’s involvement with this board is unverified.", ["UT_GDR", "UQB"]],
    ["g1", "18", "机身承力件与小腿连杆", false, "基础版含电池约 35 kg、23 个自由度；EDU 含电池约 35 kg 起、23–43 个自由度，随腕、手等配置变化。", "The base model weighs about 35 kg with battery and has 23 degrees of freedom. EDU starts at about 35 kg with battery and has 23–43 degrees of freedom depending on its wrists, hands and other options.", ["G1"]],
    ["g1", "19", "膝部均热件和腰部散热风扇", false, "中邮详页将小风扇标在腰部，摘要使用“髋部”一词。现有照片只支持这一处定位。", "The detailed teardown places the small fan at the waist; the report summary calls the area the hip. The photographs support one identified location.", ["UT_GHEAT"]],
    ["g1", "20", "机内线束与 XT30 电源接口", false, "宇树配置表列全关节中空内走线。中邮样机的 XT30 标注能识别接口类型，完整后缀、端子厂和允许电流待核。", "Unitree lists internal cable routing through hollow joints. The sample’s XT30 marking identifies the connector type. Its full suffix, terminal maker and permissible current remain unverified.", ["G1", "G1T"]],
    ["x2", "01", "E1R · 胸前固态雷达", false, "E1R 的 30 m 对应 10% 反射率和 100 klx。厂家另列最远 75 m，未给这个极限值的靶标和照度。", "The E1R’s 30 m figure uses a 10% target in 100 klx. RoboSense separately lists a 75 m maximum without specifying the target or illumination for that figure.", ["E1", "E1MAN"]],
    ["x2", "02", "三种彩色相机 · 前视、交互、后视", true, "旗舰焕新版前视与后视传感器均列 2064 × 1552，最高分别为 40 和 30 fps。SDK 的前视双目及后视输出均为 2048 × 1536、10 Hz。智元注明部分后视相机旋转 90° 安装。", "Both front and rear sensors on the refreshed flagship are listed at 2064 × 1552, with maxima of 40 and 30 fps respectively. The SDK publishes both front stereo and rear images at 2048 × 1536 and 10 Hz. Agibot notes a 90° mounting rotation on some rear cameras.", ["XS", "R106"]],
    ["x2", "03", "PC1 运控 · PC3 交互", false, "PC1 用于运动控制，PC3 用于交互。开发电脑 PC2 的 Orin NX 与其功耗档适用于对应的开发配置。", "PC1 handles motion control and PC3 handles interaction. PC2’s Orin NX and its power profile apply to the corresponding development configuration.", ["XC"]],
    ["x2", "04", "外设接口板 · 三个 USB-C、两个 RJ45", false, "这些是机身可用端口和带宽的规格，手册没有给出承载它们的独立 PCB 板号。", "These specifications describe accessible ports and link bandwidth. The manual gives no separate carrier PCB part number.", ["X2_DEBUG"]],
    ["x2", "05", "计算舱与散热监测", false, "诊断表区分主控风扇异常和 Orin 板风扇停转伴随 CPU 高温。后者属 H6 预留项目；PMU 风扇字段未逐一对应实装风扇。", "The diagnostics distinguish a main-controller fan fault from an Orin fan stall with high CPU temperature. The latter is reserved under H6. The PMU fan fields are not mapped to individual fitted fans.", ["X2_DIAG", "X2_PMU"]],
    ["x2", "06", "运控域控上的 Flash · 与 512 GB 硬盘分开", false, "诊断资料分别列 UDCU、DDCU、SDCU 与 PMU 的 Flash 初始化或回读异常。这些是控制板本地存储，独立于 PC2 的 512 GB。", "The diagnostics list flash initialization or readback faults for UDCU, DDCU, SDCU and PMU. These concern local controller storage, separate from PC2’s 512 GB drive.", ["X2_DIAG"]],
    ["x2", "08", "上肢与下肢域控 · UDCU、DDCU", false, "臂、腿及腰部的关节状态话题为 500 Hz，头部为 333 Hz。话题更新率无法确定内部总线波特率或电流环周期。", "Arm, leg and waist joint-state topics run at 500 Hz; the head topic runs at 333 Hz. Message rates do not establish bus bitrate or current-loop timing.", ["X2_DIAG", "X2_JOINT"]],
    ["x2", "09", "胸、胯两只六轴 IMU · FSS-IMU16460-DM", false, "胸部与胯部各有一只 FSS-IMU16460-DM。机型配置上限 1 kHz，两个话题均以 500 Hz 发布。原极手册的 2 kHz 需要定制协议。", "One FSS-IMU16460-DM is fitted at the chest and one at the hip. The X2 configuration allows up to 1 kHz, while both topics publish at 500 Hz. The IMU maker requires a custom protocol for 2 kHz.", ["XS", "R106", "R118"]],
    ["x2", "10", "可更换电池包 · 容量存在两个公开值", true, "EDU 的 AimDK 参数为约 33 kg、421 Wh；2026 年 10 月产品册列 35 kg、500 Wh。两份资料均列约 2 h，只有 AimDK 注明 0.5 m/s 连续行走。 旗舰焕新版在 AimDK 中为约 39 kg、421 Wh，2026 年 10 月产品册列 39 kg、500 Wh。AimDK 的续航工况为 0.5 m/s 连续行走约 2 h。 电池包号与实际交付批次仍待铭牌或订单确认。", "For EDU, AimDK lists about 33 kg and 421 Wh. The October 2026 brochure lists 35 kg and 500 Wh. Both give about 2 h; only AimDK specifies continuous walking at 0.5 m/s. For the refreshed flagship, AimDK gives about 39 kg and 421 Wh. The October 2026 brochure lists 39 kg and 500 Wh. AimDK specifies about 2 h of continuous walking at 0.5 m/s. Pack part numbers and delivery lots still require a label or order.", ["XT", "X2_BROCHURE"]],
    ["x2", "12", "电源管理单元 · PMU、PDU 和分路监控", false, "外设有 12 V／3 A 与 48 V／5 A 两路输出。PMU 状态按 1 Hz 上报；保护动作时延和对外 5 V 端口均未由该字段确认。", "Expansion power is supplied at 12 V/3 A and 48 V/5 A. The PMU reports status at 1 Hz. This field establishes neither protection response time nor an external 5 V outlet.", ["X2_PMU"]],
    ["x2", "13", "OmniHand 灵动款／灵动触觉款 2025", false, "OmniHand 2025 选件为 10 个主动、16 个总自由度。五指稳定抓握 2 kg 和整手负载 5 kg 是不同测试；具体交付手型以订单为准。", "The 2025 OmniHand option has ten active degrees of freedom and sixteen in total. The 2 kg stable five-finger grasp and 5 kg whole-hand load describe different tests. Each delivered hand configuration requires order-level confirmation.", ["X2_HANDSPEC"]],
    ["x2", "15", "无框力矩电机 · 对智元供货", true, "雷赛披露，2025 年其无框力矩电机产品交付超过 12 万台，取得 20 倍以上增长。同份记录提到智元授予其优秀供应商伙伴称号。对智元的交付量及每台 X2 用量未披露。", "In 2025, Leadshine delivered over 120,000 frameless torque motors across its customers and reported growth of at least twentyfold for that product line. AgiBot recognised Leadshine as a supplier partner. Deliveries to AgiBot and units per X2 were not disclosed.", ["X2_LEAD"]],
    ["x2", "16", "关节双编码器", false, "臂腿腰状态话题以 500 Hz 发布，头部以 333 Hz 发布。双编码器的原始采样频率、分辨率和精度仍待核。", "Arm, leg and waist states publish at 500 Hz and head states at 333 Hz. Raw sampling rates, resolution and accuracy of the dual encoders remain unverified.", ["X2_JOINT"]],
    ["x2", "17", "电机驱动与保护", false, "诊断表区分相电流、母线电压、过温、缺相与堵转。它们有助定位异常；功率芯片厂及单次故障的物理原因需板级证据。", "Diagnostics distinguish phase current, bus voltage, overheating, phase loss and stall. Identifying the power-chip maker or the physical cause of a particular fault requires board-level evidence.", ["X2_DIAG", "X2_JOINT"]],
    ["x2", "18", "机身骨架与外部覆盖件", false, "旗舰焕新版为 1310 × 460 × 210 mm、约 39 kg、31 个主动自由度。单臂 3 kg 限特定姿态且不含末端；全运动空间为 ≤1 kg。EDU 的重量与电量另见 10 号。", "The refreshed flagship measures 1310 × 460 × 210 mm, weighs about 39 kg and has 31 active degrees of freedom. The 3 kg single-arm load excludes the end effector and applies in a specified pose; the full-workspace limit is ≤1 kg. EDU mass and battery figures are listed under part 10.", ["XT", "XJ", "X2_BROCHURE"]],
    ["x2", "19", "大腿电机风扇与关节温度监测", false, "资料列有腿部电机风扇和关节温度异常。可监测的部位不能用来推算每台机器的风扇数量。", "The documentation lists leg motor fan and joint temperature faults. These monitored locations do not establish the number of fans installed on each unit.", ["X2_DIAG"]],
    ["x2", "20", "线束与连接器合作框架 · 永贵", false, "原签约方浙江永贵电器股份有限公司于 2026 年 11 月公告更名为永贵智能技术股份有限公司，深交所代码 300351。与智元的框架协议未披露具体项目或金额。", "The original signatory, Zhejiang Yonggui Electric Equipment, announced its change of legal name to Yonggui Intelligent Technology in November 2026. Its Shenzhen code is 300351. The Agibot framework agreement specifies no project or amount.", ["X2_YONG", "YG"]],
    ["s2", "01", "", true, "工业版头部用双目相机测距。已核工业版资料未确认整机其他位置是否安装独立激光雷达。", "The industrial model uses a stereo camera at the head to estimate depth. The reviewed industrial documentation does not establish whether a separate lidar is fitted elsewhere.", ["SI"]],
    ["s2", "02", "腰前、体后 RGB-D 相机 · 开发手册配置", true, "EDU 腰前、体后的 Gemini 2 L 规格表列深度量程 0.2–10 m，深度视场水平 91°、垂直 66°。英文产品页特性段给高质量输出 0.25–10 m，FAQ 写 0.2–10 m。工业机同位置相机的品牌待核。", "The EDU manual identifies Gemini 2 L cameras at the front waist and rear. Their specified depth range is 0.2–10 m, with a 91° horizontal and 66° vertical depth field of view. Orbbec’s features section gives 0.25–10 m for high-quality output, while its FAQ gives 0.2–10 m. The industrial cameras at those positions remain unidentified.", ["S2_RGBD", "S2_ORBEN"]],
    ["s2", "03", "Jetson Orin · V1.0 与 EDU 文档", true, "工业 V1.0 与 EDU 都列 x86 和 Jetson Orin。两份文件均未给出 Orin 模组料号、内存或功耗档，尚不能计算这台机器的实际推理吞吐量。", "Both the V1.0 industrial manual and the EDU documentation list x86 and Jetson Orin. Neither specifies the Orin module, memory or power profile, so installed inference throughput is unknown.", ["S2_MAN", "SE"]],
    ["s2", "04", "电路板设计与贴片 · 优必选为客户", false, "一博 2025 年 4 月 30 日的记录将优必选列为机器人客户；披露的服务覆盖 PCB 设计、PCBA 打样及中小批制造，未给 Walker S2 接口板的订单。", "On April 30, 2025, Edadoc identified UBTECH as a robotics customer. Its disclosed services include PCB design, PCBA prototyping and small-to-medium production runs; no Walker S2 interface-board order was identified.", ["S2_YB"]],
    ["s2", "06", "机载数据记录 · 开发配置", false, "EDU 探索者的数采文档把采集程序放在 vision 板，说明文件写入、转换和导出流程。所用存储介质、容量与供货方未披露。", "The EDU Explorer collection guide locates the collector on the vision board and documents writing, converting and exporting files. Storage medium, capacity and supplier remain undisclosed.", ["S2_LOG"]],
    ["s2", "07", "运动控制系统 · ROSA v2", false, "优必选在 2025 中报披露 ROSA v2 适配 Walker S2，支持将 S1 作业技能迁移至新本体。资料未给底层实时运控板的型号或控制周期。", "UBTECH’s 2025 interim report describes ROSA v2 integration with Walker S2 and migration of S1 task skills to the new body. The underlying real-time control board and control period remain unidentified.", ["SIR"]],
    ["s2", "10", "双电池切换与自动换电 · 工业版", false, "约 3 分钟指工业机自主换电所需时间。V1.0 手册的综合续航为 2.5 小时；EDU 维护资料分列 30 Ah 与 3 Ah，未将它们对应到工业版的两个热插拔电池。", "About three minutes is the industrial model’s autonomous battery-swap time. The V1.0 manual gives 2.5 hours of mixed-use runtime. EDU service documentation lists 30 Ah and 3 Ah without identifying them as the two industrial hot-swappable packs.", ["SI", "S2_MAN", "S2_SERVICE"]],
    ["s2", "12", "电源板与分路监测", false, "电池状态话题为 1 Hz；SDK 的电源板数据按 4.8 Hz 报告 Orin、x86 和关节分路电流等。上报频率独立于保护响应时间。", "Battery status publishes at 1 Hz. The SDK reports power-board data, including Orin, x86 and joint branch currents, at 4.8 Hz. These rates are separate from protection response times.", ["S2_PWR"]],
    ["s2", "13", "手部总成 · 第三、第四代", false, "SDK §3.1 的三代手整机共有 42 个自由度，其中头 2、双臂 14、腰 2、双手 12、双腿 12。三代与四代手的拇指侧摆分别为 65.34° 和 121°，两个手部接口均注明仅开放位置控制。", "SDK §3.1 counts 42 degrees of freedom with third-generation hands: head 2, arms 14, waist 2, hands 12 and legs 12. Thumb abduction is 65.34° on the third-generation hand and 121° on the fourth. Both interfaces document position control only.", ["SJ", "S2_H4"]],
    ["s2", "14", "精密行星减速器 · 公司采购", true, "纽氏达特 2025 年向优必选及其同一控制下的无锡优奇主要销售精密行星减速器，收入 2,448.23 万元，占主营收入 4.93%，列第三大客户。申报文件未识别 Walker S2 的装机轴位或料号。", "Newstart reported RMB 24.4823 million of 2025 revenue from UBTECH and Wuxi UQI under common control, mainly for precision planetary reducers. Together they were its third-largest customer at 4.93% of core revenue. The filing gives no Walker S2 axis or installed part number.", ["NS"]],
    ["s2", "15", "一体化关节电机 · S2 手册配置", false, "三代手配置的 42 包含双手共 12。手册的膝关节额定／峰值分别为 75／225 N·m；电机绕组自身的扭矩须另核。", "The third-generation-hand configuration includes twelve hand axes in its total of 42. The manual lists 75/225 N·m rated/peak at the knee joint. Bare-motor torque requires separate evidence.", ["SJ"]],
    ["s2", "17", "集成伺服驱动与控制", false, "优必选年报披露多种伺服驱动器研发。SDK 的命令字段可证软件接口；S2 具体关节驱动板、功率器件及贴装厂仍待查。", "UBTECH’s annual report describes research on several servo drives. SDK command fields establish a software interface. The S2’s specific joint drive boards, power devices and board assemblers remain unverified.", ["S2_SERVO"]],
    ["s2", "18", "腰部及整机承力结构", false, "V1.0 手册列身高 176 cm；臂展 177 cm、重量 70 kg 均不含灵巧手。三代手配置的 42 个自由度含双手 12 个。官网双臂搬运 15 kg 为整机作业条件下的指标。", "The V1.0 manual gives a height of 176 cm. Its 177 cm arm span and 70 kg weight both exclude the hands. The 42 degrees of freedom with third-generation hands include twelve hand axes. The 15 kg two-arm carrying figure describes a whole-robot task.", ["S2_MAN", "SJ"]],
    ["s2", "20", "机器人线缆与线束 · 已批量交付优必选", true, "远东 2025 年报披露已向优必选批量交付，未把具体线缆、装机位置或批次对应到 Walker S2。", "Far East’s 2025 annual report discloses batch deliveries to UBTECH without identifying a specific Walker S2 cable, installation position or production lot.", ["S2_FE"]],
    ["s2", "20", "线束和连接器 · 优必选人形机器人样品单", false, "珠城在 2025 年报中将样品订单列为验证阶段。S2 量产配套及装机数量仍待核。", "Zucheng described the sample order as being under validation in its 2025 annual report. Production fitment and installed quantities on the S2 are unverified.", ["S2_ZC"]],
    ["go2", "01", "L2 · 机头激光雷达", false, "L2 手册给常规垂直视场 90°、负角度模式 96°，采样 128,000 点／秒、有效点频 64,000 点／秒。手册关于默认负角度模式的表述有分歧，具体机器须核配置。", "The L2 manual lists a 90° vertical field in normal mode and 96° in negative-angle mode, with 128,000 samples/s and 64,000 effective points/s. Its statements on the default mode differ, so the setting requires unit-specific confirmation.", ["U2", "DS_L2"]],
    ["go2", "02", "前置高清广角相机", true, "AIR、PRO、X、EDU 的前置广角相机提供彩色画面。宇树文档列 1080p 或 720p、15 fps、F2.2、视场 120°；图传输出另列 720p／15 fps。相机模组和 CMOS 厂待核。", "The front camera provides colour images on AIR, PRO, X and EDU. Unitree lists 1080p or 720p at 15 fps, F2.2 and a 120° field of view. The transmitted stream is separately listed at 720p/15 fps. The module and image-sensor suppliers remain unidentified.", ["R302"]],
    ["go2", "03", "RK3588S · 主处理器", false, "充电头网样本的核心板装 RK3588S、两颗各 4 GB 的佰维内存、64 GB 佰维 eMMC 和 RK806-1。拆机未标明是哪一交付版。", "Chongdiantou’s sample board carried an RK3588S, two 4 GB BIWIN memory packages, 64 GB of BIWIN eMMC and an RK806-1. The teardown does not identify the commercial edition.", ["GOT"]],
    ["go2", "04", "计算接口板", false, "拆机可读出 BL-M8552BU1 无线模组和 EC20CEFILG-MINIPCIE-C 蜂窝模组；部分芯片标识被打磨。模组内部器件品牌与宇树实际采购渠道须分别核实。", "The sample reveals BL-M8552BU1 wireless and EC20CEFILG-MINIPCIE-C cellular modules. Some chip markings were ground off. Module component brands and Unitree’s procurement channel require separate evidence.", ["GOT"]],
    ["go2", "05", "核心板热管散热器", false, "Simplexity 的样机可见中央铝制散热片和两只轴流风扇。其他拆解观察到的热管按各自样本归属；散热量与风扇厂牌待核。", "Simplexity’s sample shows a central aluminium heat sink and two axial fans. Heat pipes observed in another teardown belong to that sample. Heat dissipation and fan manufacturer remain unknown.", ["GOJ", "GOT"]],
    ["go2", "06", "64 GB eMMC 闪存", false, "拆机识别出佰维 BWCTAKJ11X64G 64 GB eMMC。板上的 MS621FE 服务于实时时钟，与持久存储容量和动力电池均分开。", "The teardown identifies a BIWIN BWCTAKJ11X64G 64 GB eMMC. The board’s MS621FE backs the real-time clock, separately from storage capacity and the traction battery.", ["GOT"]],
    ["go2", "07", "机器狗运动控制系统", false, "机身为 12 个关节电机。SDK 命令数组预留 20 个槽位，数组长度不能用于统计实装电机。", "There are twelve physical joint motors. The SDK command array reserves twenty slots, so its length cannot be used to count installed motors.", ["GO", "R314"]],
    ["go2", "08", "关节控制和反馈接口", false, "拆解样本每腿三关节串接。总拆解称连接器为 Molex PicoBlade，电机专篇推测为 Pico-Clasp；具体系列仍待标识或配合尺寸确认。", "The three joints in each leg are daisy-chained in the teardown. The general report names Molex PicoBlade; the motor article tentatively suggests Pico-Clasp. Markings or mating dimensions are needed to resolve the series.", ["GOJ", "R306"]],
    ["go2", "10", "可替换电池包与 BMS", false, "整机配置表给 AIR／PRO／X 约 1–2 小时、EDU 约 2–4 小时。2023 电池手册按包号列 BT2-05 为 1–2 小时、BT2-06 为 3–5 小时，未提供可统一换算的工况。", "The robot table gives about 1–2 hours for AIR/PRO/X and 2–4 hours for EDU. The 2023 battery manual lists 1–2 hours for BT2-05 and 3–5 hours for BT2-06 without matched conditions for converting between the figures.", ["GO", "GOBMAN"]],
    ["go2", "11", "Go2 动力电芯原厂", false, "Simplexity 在所拆包中观察到 18650 圆柱锂离子电芯。该样本的电芯厂和电池包号未确定，尚不能把该形态推广到全部 Go2。", "Simplexity observed cylindrical 18650 lithium-ion cells in its sample. The cell maker and pack part number were not identified, so this observation cannot be extended to all Go2 units.", ["GOJ"]],
    ["go2", "12", "核心板局部供电 RK806-1", false, "RK806-1 为所拆核心板供电，拆解资料列 10 路同步降压、9 路 LDO。整机配电板和功率上限仍需独立证据。", "The RK806-1 powers the sample’s core board. The teardown lists ten synchronous buck channels and nine LDOs. The robot’s distribution board and total power limit require separate evidence.", ["GOT"]],
    ["go2", "13", "D1 机械臂与夹爪", false, "标准四足本体没有腕部主动手。哈佛 CoNG 的 EDU Plus 由实验室安装 D1 臂和夹爪；D1 与 D1-550 的能力须按附件型号核对。", "The standard quadruped has no active wrist-mounted hand. Harvard CoNG fitted its EDU Plus with a D1 arm and gripper. D1 and D1-550 specifications apply to the respective accessories.", ["UT_HC"]],
    ["go2", "14", "关节总成 · 行星减速与支撑轴承", false, "总拆解估算约 6:1。电机专篇数得太阳轮 9 齿、行星轮 19 齿，推算内齿圈 47 齿，据此得约 6.22:1。上述估算均限于所拆执行器。", "The general teardown estimates about 6:1. The motor article counts nine sun teeth and nineteen planet teeth, infers a 47-tooth ring and calculates about 6.22:1. Both estimates apply to the examined actuator.", ["GOJ", "R306"]],
    ["go2", "15", "腿部无刷关节电机", false, "PRO／X／EDU 标出的约 45 N·m 是最大关节扭矩。宇树说明各轴上限不同；AIR 对应值及单电机连续扭矩未披露。", "About 45 N·m for PRO/X/EDU denotes the strongest joint. Unitree says joint maxima vary. No corresponding AIR value or bare-motor continuous torque is specified.", ["GO", "R306"]],
    ["go2", "16", "电机轴磁性绝对编码器", true, "拆解者验证后轴磁环为二极径向充磁，按芯片位置推断绝对磁编码。读角芯片已移除，Hall 或 AMR 原理、分辨率和料号均待核。", "The teardown verified a diametrically magnetised two-pole rear ring and inferred absolute magnetic encoding from the IC location. The readout IC had been removed; Hall versus AMR, resolution and part number remain unknown.", ["R306"]],
    ["go2", "17", "关节内嵌电机驱动板", true, "驱动板装在拆解样本的执行器壳体内，与绕组和编码器相连。拆解者据电路布局判断其支持 FOC，未读取控制固件。", "The drive board sits inside the sample actuator and connects to the windings and encoder. The teardown authors infer FOC support from the circuit layout without reading the control firmware.", ["GOJ", "R306"]],
    ["go2", "18", "机身骨架和关节壳", false, "机型配置表把约 15 kg 标为含电池，开发文档另写约 15 kg 不含电池。两份材料的称量对象冲突，裸机质量仍待实测。", "The configuration table describes about 15 kg including the battery. The developer documentation gives about 15 kg without it. The weighing scopes conflict, and bare-unit mass remains to be measured.", ["GO", "R302"]],
    ["go2", "20", "腿部线束及加固接头", false, "Simplexity 样本的腿内柔性线路有弹簧钢支撑和导向槽。另一拆解可见接头打胶及线束胶带固定，尚不足以确定端子系列。", "Simplexity’s sample has spring-steel backing and a guide groove for the leg flex. A separate teardown shows glued connectors and taped wiring, insufficient to identify the terminal series.", ["GOJ", "R306", "GOT"]],
    ["go2", "Q01", "可快换足端附件", false, "45 × 39.5 × 48 mm 和 56 g／件均指可快换足端总成。足垫材料、配方和供货方另待查。", "The 45 × 39.5 × 48 mm dimensions and 56 g mass apply to each complete quick-change foot. Pad material, formulation and supplier remain unverified.", ["UT_GOACC"]],
    ["go2", "Q02", "EDU 足端力反馈", false, "配置表仅 EDU 列有足端力传感器。SDK 同时定义四路 foot_force 和四路 foot_force_est，字段存在本身无法确认其他版本的测力硬件。", "Only EDU lists foot-force sensors in the configuration table. The SDK defines four foot_force and four foot_force_est channels. The fields alone do not establish sensing hardware on other editions.", ["GO", "R313"]],
    ["x30", "01", "雷达采购 · 整机厂披露", true, "云深处问询将 I、J、K 列为主要雷达供方，也披露向其他供方采购。型号表只列达到累计采购金额门槛的四种型号。标准机前后各两颗、宾大 X30 Pro 样机四颗 MID-360，分别由机型文档和实验室记录确认。", "Deep Robotics names I, J and K as major lidar suppliers and reports buying from others. Four models meet the filing’s cumulative purchase threshold. The standard layout of two front and two rear units and the four MID-360s on Penn’s X30 Pro are documented separately by the manufacturer and laboratory.", ["DX"]],
    ["x30", "02", "供应商查证范围", false, "宾大样机的前相机输出 640 × 480 视频流。该尺寸对应实验室配置；标准机头部广角相机的原生分辨率和选配双光云台的规格分别待核。", "Penn records a 640 × 480 front-camera stream on its sample. That is a laboratory output setting. The standard head camera’s native resolution and optional dual-spectrum gimbal specifications require separate evidence.", ["D", "XLab"]],
    ["x30", "03", "RK3588 · 选配导航主机", false, "标准运控、感知主机分别配 4／32 GB、8／64 GB 的内存／eMMC。16／256 GB 属资料所列 X30S Pro 背部选配控制器。宾大 X30 Pro 另配 Firefly 感知板与 x86 导航机。", "Standard motion and perception computers have 4/32 GB and 8/64 GB of RAM/eMMC respectively. The 16/256 GB configuration belongs to the optional back controller documented for X30S Pro. Penn’s X30 Pro uses a Firefly perception board and a separate x86 navigation computer.", ["D", "XCpu", "XLab"]],
    ["x30", "04", "供应商查证范围", false, "本体 A 口供电，B、C 为网络接口。选配控制器另列三个 12 V LAN、两个 24 V LAN 和两个 USB 2.0。端口表未披露桥接芯片。", "Body port A supplies power; B and C are network connections. The optional controller separately lists three 12 V LAN, two 24 V LAN and two USB 2.0 ports. The port table does not identify a bridge chip.", ["XI"]],
    ["x30", "05", "供应商查证范围", false, "运动主机 CPU 的温度和频率按 1 Hz 上报。Firefly 板上提供 12 V 风扇座；宾大样机是否安装风扇、标准机的散热件型号均待确认。", "The motion CPU reports temperature and clock frequency at 1 Hz. The Firefly board provides a 12 V fan header. A fitted fan on the Penn sample and cooling-part numbers on the standard unit remain unverified.", ["XCpu", "XFire"]],
    ["x30", "06", "供应商查证范围", false, "运控、感知、选配导航主机依次列 32、64、256 GB eMMC。Firefly 的可选模块和 M.2／TF 插槽只说明扩展能力，宾大样机实际持久存储容量未给出。", "Motion, perception and optional navigation computers list 32, 64 and 256 GB of eMMC respectively. Firefly’s module options and M.2/TF slots establish expansion capabilities only. Penn gives no fitted persistent-storage capacity.", ["XCpu", "XFire"]],
    ["x30", "07", "RK3588 · 运控处理器", false, "官方运控主机列 RK3588、4 GB LPDDR4x、32 GB eMMC 和 Ubuntu 20.04。宾大仅将其运动主机记为 ARM，实验室辨认出的 Firefly 板用于感知。", "The official motion computer lists RK3588, 4 GB LPDDR4x, 32 GB eMMC and Ubuntu 20.04. Penn identifies its motion computer only as ARM. The lab’s identified Firefly board handles perception.", ["XCpu", "XLab"]],
    ["x30", "08", "供应商查证范围", false, "12 轴的位置、速度、力矩状态按 200 Hz 发布。该数字描述外部数据流，机内总线型号和电流闭环周期仍待核。", "Position, velocity and torque states for twelve axes publish at 200 Hz. This specifies the external stream. The internal bus and current-loop period remain unidentified.", ["XJoint", "XMotion"]],
    ["x30", "09", "供应商查证范围", false, "姿态接口以 200 Hz 发布姿态角（°）、角速度（rad/s）和加速度（m/s²）。本体 IMU 的芯片原生输出率、量程和漂移尚未披露。", "The 200 Hz attitude interface publishes angles in degrees, angular velocity in rad/s and acceleration in m/s². The body IMU’s native output rate, range and drift remain undisclosed.", ["XImu", "XFrame"]],
    ["x30", "10", "电池 · 公司采购口径", true, "云深处问询列东莞云帆、比亚迪、新余赣锋、天津蓝天和广东力科为电池供方。2025 年前三家采购金额分别为 815.36、159.11 和 150.48 万元。公司采购表没有逐包对应 X30，也未识别包内电芯厂。", "Deep Robotics lists Dongguan Yunfan, BYD, Xinyu Ganfeng, Tianjin Lantian and Guangdong Lico as battery suppliers. In 2025, purchases from the first three were RMB 8.1536 million, 1.5911 million and 1.5048 million respectively. The table identifies neither a particular X30 pack nor its cell manufacturer.", ["DB"]],
    ["x30", "10", "供应商查证范围", false, "标准包列 72 V、22.4 Ah（25°C 理想条件）。空载续航 4 小时，20 kg 有效负载约 2.5 小时。电池接口有四个温度字段，字段数量不代表电芯数量。", "The standard pack is listed at 72 V and 22.4 Ah under ideal conditions at 25°C. Runtime is four hours unloaded and about 2.5 hours at a 20 kg payload. The four temperature fields do not give the cell count.", ["D", "XBat"]],
    ["x30", "11", "电芯供货 · 公司采购", false, "10 号列出的五家是公司电池采购对象。现有文件未把任何一家确定为这台 X30 的电芯原厂。", "The five names under part 10 are company-level battery suppliers. The filing does not identify any of them as the cell maker for this X30.", ["DB"]],
    ["x30", "12", "供应商查证范围", false, "选配控制器的 12 V LAN、24 V LAN 和独立 24 V 支路限额分别为 36、72、480 W，对外总限额为 600 W；单口限额不可相加推算并发输出。", "The optional controller limits its 12 V LAN, 24 V LAN and separate 24 V branch to 36, 72 and 480 W respectively. Total external output is capped at 600 W. Individual limits are not additive.", ["XI"]],
    ["x30", "13", "标准机配置", true, "标准本体没有腕部灵巧手。选装智能控制器提供计算与外设接口；宾大 X30 Pro 的设备清单也未列机械臂。客户加装末端须按订单或样机另核。", "The standard body has no wrist-mounted hand. The optional smart controller provides computing and peripheral interfaces. Penn’s X30 Pro equipment list does not identify an arm. Customer add-ons require an order or sample record.", ["D", "XLab"]],
    ["x30", "14", "一体化关节 · 公司技术", false, "官方 URDF 每腿建三个转动关节，Ankle 为固定连接。云深处披露的行星结构、最高 95% 效率和低至 3 角分回差是公司关节产品技术；X30 逐轴出厂值未披露。", "The official URDF models three revolute joints per leg and a fixed ankle connection. Deep Robotics discloses planetary assemblies, efficiency up to 95% and backlash down to three arcminutes across its actuator products. No X30 axis-specific acceptance figures are given.", ["R403", "DJ"]],
    ["x30", "15", "云深处的上游采购线索", true, "云深处 2025 年向陕西玖思和创采购电机组件 1,432.78 万元。同期对该供应商的采购总额为 1,435.99 万元。两个数字均为公司全年采购，具体装到哪款机器、哪一轴未披露。", "Deep Robotics bought RMB 14.3278 million of motor components from Shaanxi Jiusi Hechuang in 2025. Total purchases from this supplier were RMB 14.3599 million for the year. The filings identify neither robot model nor axis.", ["DM", "DT"]],
    ["x30", "15", "供应商查证范围", false, "机身每腿三个驱动电机，共 12 个。URDF 为髋轴和膝轴分别设置 effort 84 和 150，属于模型输入。公司未据此披露实物逐轴额定或峰值扭矩。", "There are three drive motors per leg and twelve in total. URDF effort entries of 84 for the hip axes and 150 for the knee are model inputs. They do not establish rated or peak physical torque by axis.", ["D", "R403"]],
    ["x30", "16", "供应商查证范围", false, "12 轴的位置、角速度和力矩分别以 rad、rad/s 和 N·m 表示，按 200 Hz 发布。编码原理、位数、精度与原始采样率仍待核。", "Twelve-axis position, angular velocity and torque publish at 200 Hz in rad, rad/s and N·m respectively. Encoder principle, resolution, accuracy and native sampling rate remain unverified.", ["XJoint"]],
    ["x30", "17", "供应商查证范围", false, "安全状态数据以 1 Hz 上报 12 路电机温度和 12 路驱动温度。通道数量无法确定驱动板数量或热保护阈值。", "Safety status reports twelve motor temperatures and twelve drive temperatures at 1 Hz. Channel count establishes neither the number of drive boards nor their thermal protection thresholds.", ["XCpu", "XJoint"]],
    ["x30", "18", "供应商查证范围", false, "标准机站立为 1000 × 470 × 695 mm，趴地为 1130 × 470 × 265 mm，约 56 kg，有效负载 20 kg。极限负载、最高速度和台阶能力各有独立工况。", "The standard unit measures 1000 × 470 × 695 mm standing and 1130 × 470 × 265 mm prone. It weighs about 56 kg and has a 20 kg effective payload. Maximum load, speed and step performance have separate test conditions.", ["D"]],
    ["x30", "19", "供应商查证范围", false, "X30 机型额定为 IP67、−20 至 55°C。招股书所述最低 −40°C 属公司通用技术；温度状态上报也不能确定本机的散热功率。", "The X30 model is rated IP67 and −20 to 55°C. The −40°C figure in the filing concerns company-level technology. Temperature telemetry gives no cooling-power rating.", ["D", "DJ"]],
    ["x30", "20", "供应商查证范围", false, "本体手册列两个八针网络接口和两针 72 V 电源口，选配控制器另有十二针线束。引脚表未披露连接器厂牌、额定电流或插拔寿命。", "The body manual shows two eight-pin network ports and a two-pin 72 V power port; the optional controller adds a twelve-pin harness. Pinouts do not identify manufacturer, rated current or mating life.", ["XI"]],
    ["x30", "Q01", "供应商查证范围", false, "URDF 中每个 FOOT 的质量参数为 0.06 kg，碰撞球半径为 0.036 m。两者均为建模输入；实际足垫的质量、尺寸、材料与供货方仍待核。", "Each FOOT link has a model mass of 0.06 kg and a collision-sphere radius of 0.036 m in the URDF. Measured pad mass, dimensions, material and supplier remain unknown.", ["R403"]],
    ["x30", "Q02", "供应商查证范围", false, "公开接口提供 12 轴关节力矩反馈。现有资料未说明足端接触力的生成方法，也未确认独立足底测力元件的装机情况。", "The public interface provides joint-torque feedback for twelve axes. The reviewed documentation does not explain how ground-contact force is obtained or establish whether an independent foot-force sensor is fitted.", ["XJoint"]],
    ["x2", "09", "IMU · 智元另有具名供应商", false, "华依 2025 年 8 月 6 日答复 7 月 9 日的提问。披露对象为智元客户关系，未指明胸部或胯部的两颗原极模组。", "Huayi answered the July 9 question on August 6, 2025. The reply identifies Agibot as a customer without identifying either of the two Forsense modules at the chest and hip.", ["X2_HUAYI", "XS"]],
    ["x2", "02", "头部另件 · AW93208GQNR 触摸芯片", false, "器件手册给电容模拟前端 250 kHz 采样，X2 触摸话题为 100 Hz。两者分别描述芯片电路与整机消息。", "The device specifies 250 kHz sampling in its capacitive analogue front end. The X2 touch topic publishes at 100 Hz. These rates describe the chip circuit and the robot message respectively.", ["XS", "R106", "X2_AWINIC"]],
    ["x2", "10", "BMS · 电池监测和保护", false, "BMS 接口列循环次数、累计充放电量及温度保护等字段。产品页的 ≤1.5 小时充电时间适用于 10% 至 100% SOC，不能直接当作续航。", "BMS telemetry includes cycle count, cumulative charge/discharge and temperature protection. The product page’s charging time of ≤1.5 hours covers 10% to 100% SOC and is separate from runtime.", ["X2_PMU", "XJ"]],
    ["x2", "07", "定制主控板 · 客户群口径", false, "均胜将定制主控板批供和 IMU 送样列作机器人业务进展，未逐一指明哪一家客户获得哪种产品。", "Joyson reports controller-board deliveries and IMU sampling as robotics business milestones without mapping individual products to customers.", ["X2_JOYC", "X2_JOYID"]],
    ["go2", "15", "腿部无刷关节电机", false, "Simplexity 的单个执行器为 36 槽、42 极（21 对极）外转子，测得线电阻约 440 mΩ、线电感约 165 µH，转速常数约 44 rpm/V。样本测量不能替代全身各轴的额定表。", "Simplexity’s single sample had a 36-slot, 42-pole (21-pole-pair) outer rotor. It measured about 440 mΩ line resistance, 165 µH line inductance and a speed constant near 44 rpm/V. These sample measurements are separate from ratings for individual axes.", ["R306"]],
    ["go2", "03", "Orin · EDU 算力扩展", false, "EDU 扩展坞中，Orin Nano 8 GB 的资料上限为 40 TOPS，Orin NX 16 GB 为 100 TOPS。选装件与样机核心板的 RK3588S 分列。", "The EDU expansion options list up to 40 TOPS for Orin Nano 8 GB and 100 TOPS for Orin NX 16 GB. These optional computers are distinct from the sample’s RK3588S core board.", ["GO", "R302"]],
    ["go2", "07", "机器狗运动控制系统", false, "当前开发文档把 X 列为基础开发支持，EDU 列为支持，AIR 与 PRO 未列此项支持。不同资料的 X 与 Max 名称尚未证实可互换。", "The current developer comparison lists basic development support for X and support for EDU; AIR and PRO do not list this capability. Equivalence between X and the separately documented Max designation remains unverified.", ["R302", "GO"]],
    ["g1", "12", "芯片和功率管代理", false, "威健实业 2025 年合并财报第 15 页将上海威健列在 WKI 下，持股 100%。台交所 3033 对应上市集团主体，客户的采购订单仍需独立识别。", "Page 15 of Weikeng’s 2025 consolidated accounts lists Shanghai Weikeng under WKI at 100%. TWSE 3033 identifies the listed group entity. A particular customer order requires separate evidence.", ["UT_WEI", "UT_WEIT"]],
    ["x30", "09", "供应商查证范围", false, "云深处 2025 年主要供应商表列北京北斗星通导航技术股份有限公司，采购 1,048.65 万元、占比 4.18%。表中未披露 X30 本体 IMU 的采购订单。", "Deep Robotics lists Beijing BDStar Navigation as a major supplier in 2025 at RMB 10.4865 million, or 4.18% of purchases. The table does not disclose a purchase order for the X30 body IMU.", ["DT"]],
    ["s2", "14", "关节设计 · 腰部", false, "工业官网列腰部偏航 ±162°；SDK 表列 ±160°、俯仰 −89° 至 +35°。两份资料分别保留，测试条件和取整方式未说明。", "The industrial product page lists waist yaw of ±162°. The SDK table lists ±160° yaw and −89° to +35° pitch. The documents do not specify comparable test or rounding conditions.", ["SI", "SJ"]]
  ];
  for (const [model, part, name, replace, zh, english, references] of amendments) {
    const record = records[model][part];
    const entry = name ? record.items.find(item => item.name === name) : record;
    if (!entry) throw new Error('Missing research entry: ' + model + '/' + part + ' ' + name);
    const field = name ? 'detail' : 'summary';
    const original = entry[field];
    en[zh] = english;
    entry[field] = replace ? zh : original + ' ' + zh;
    if (!replace && en[original]) en[entry[field]] = en[original] + ' ' + english;
    entry.refs = [...new Set([...entry.refs, ...references])];
    record.refs = [...new Set([...record.refs, ...references])];
  }
  for (const row of Object.values(records.g1)) for (const item of row.items) if (item.company === '深圳市江波龙电子股份有限公司') { item.ticker = '深交所创业板 301308 · 港交所 09976'; item.refs = [...new Set([...item.refs, 'HK'])]; }
  records.x2["20"].items[3]["company"] = "永贵智能技术股份有限公司";
  records.x2["04"].items[0]["name"] = "外设接口组 · 三个 USB-C、两个 RJ45";
  records.x2["20"].items[1]["name"] = "胸胯 IMU · 六针对接连接器";
  records.x2["20"].items[1]["detail"] = "原极 V1.5 手册第 8 页列 MOLEX 5013300600 为对接连接器。板载座的完整料号以及 X2 实际线束供应方仍待核。";
  records.x2['20'].items[1].refs.push('R118');
  capabilityParts["09"].models.x2[0].notes = ["胸部及胯部各测三轴角速度、三轴加速度；两个话题均为 500 Hz。原极的六针 5013300600 是对接连接器料号。"];
  capabilityParts['02'].fields[1]='深度距离（按注明口径）';
  capabilityParts["02"].models.s2[1].values = ["Gemini 2 L · RGB-D", "0.2–10 m · 标称量程"];
  capabilityParts["02"].models.s2[1].sources = ["S2_RGBD", "S2_ORBEN"];
  capabilityParts["02"].models.s2[1].notes = ["基线 100 mm，深度视场 91° × 66°。规格表列 0.2–10 m；特性段给高质量输出 0.25–10 m，FAQ 列 0.2–10 m。"];
  capabilityParts["02"].models.x2[1].notes = ["前／后视传感器均列 2064 × 1552，最高分别 40／30 fps；交互相机 2608 × 1960、最高 30 fps。SDK 前视双目及后视话题为 2048 × 1536、10 Hz。部分后视相机旋转 90° 安装。"];
  capabilityParts["01"].models.x2[0].notes = ["垂直视场 90°。厂家列最远 75 m，但未注明该极限值的靶标及照度。测距精密度 ±5 cm（1σ）对应 10–30 m、50% 反射率靶标。"];
  capabilityParts["02"].models.go2[0].notes = ["前置彩色广角支持 1080p 或 720p、15 fps、F2.2、120°；图传规格为 720p／15 fps。模组和 CMOS 厂待核。"];
  capabilityParts["02"].models.go2[0].sources = ["GO", "R302"];
  capabilityParts["02"].models.g1[0].notes = ["HD 16:9、2 m 对应深度视场 87° × 58°；产品页给 2 m 处深度准确度 <2%。1280 × 720 与 90 fps 为不同模式的上限。"];
  capabilityParts["02"].models.go2[2].notes = ["限选配 D435i。HD 16:9、2 m 时深度视场为 87° × 58°；前置彩色广角另列。"];
  capabilityParts["16"].models.go2[0].notes = ["后轴磁环有拆解实物，绝对磁编码为拆解者推断。芯片料号和分辨率分别待核。"];
  capabilityParts["16"].models.go2[0].values = ["磁环可见 · 编码原理待核", "零点误差待核", "接口频率待核"];
  capabilityParts["16"].models.go2[0].sources = ["GOJ", "R306"];
  records.x30['13'].variants.unshift({label:'标准本体',division:'不适用',boundary:records.x30['13'].boundary,refs:['D','XM']});
  capabilityParts["13"].models.x30[0].editions = ["标准本体"];
  capabilityParts['13'].models.x30.push({"config": "选装智能控制器", "editions": ["选装智能控制器"], "values": ["资料未列灵巧手", "—"], "sources": ["D"], "notes": ["此项选装提供计算与外设接口；未列腕部手。"]});
  capabilityParts['13'].models.x30.push({"config": "宾大 X30 Pro 样机", "editions": ["宾大 X30 Pro 样机"], "values": ["资料未列灵巧手", "—"], "sources": ["XLab"], "notes": ["实验室公布的设备清单未列机械臂或灵巧手。"]});
  records.s2['03'].variants.unshift({label:'工业版 V1.0',division:'混合分工',boundary:records.s2['03'].summary,refs:['S2_V1PC']});
  capabilityParts["03"].models.s2[0].config = "EDU";
  capabilityParts["03"].models.s2[0].values[1] = "EDU 模组料号与内存未披露";
  capabilityParts["03"].models.s2[0].editions = ["EDU"];
  capabilityParts["03"].models.s2[0].notes = ["EDU 文档确认 x86 与 Orin；模组料号、内存及功耗档待核。"];
  capabilityParts["03"].models.s2[0].sources = ["SE"];
  capabilityParts['03'].models.s2.unshift({"config": "工业版 V1.0", "editions": ["工业版 V1.0"], "node": "c03-119jyn6", "values": ["x86 + Jetson Orin", "具体模组待核"], "notes": ["V1.0 工业手册只列计算架构，未给具体 Orin 模组与实测算力。"], "sources": ["S2_V1PC"]});
  capabilityParts['10'].models.x2.push({"config": "EDU", "node": "c10-67tg93", "values": ["约 2 h，0.5 m/s 连续行走（AimDK）", "421 Wh（AimDK）／500 Wh（2026.10 产品册）", "直充或换电，充电 ≤1.5 h（AimDK）"], "notes": ["EDU 的 AimDK 参数为约 33 kg、421 Wh；2026 年 10 月产品册列 35 kg、500 Wh。两份资料均列约 2 h，只有 AimDK 注明 0.5 m/s 连续行走。", "AimDK 的 EDU 充电器输出为 54.6 V／10 A；产品册第 26 页未列续航测试速度。"], "sources": ["XT", "X2_BROCHURE"], "editions": ["EDU"]});
  const battery = records.x2['10'];
  const pack=battery.items.find(item=>item.name==='可更换电池包 · 容量存在两个公开值');
  pack.refs=['XT','X2_BROCHURE'];
  pack.contextRefs=['X2_PMU','XJ'];
  pack.editionEvidence=[
    {edition:'EDU',claims:[
      ['AimDK 的 EDU 参数为 421 Wh、约 33 kg，0.5 m/s 连续行走约 2 h。','XT'],
      ['2026 年 10 月产品册 EDU 栏列 500 Wh、35 kg、约 2 h，未注明行走速度。','X2_BROCHURE']]},
    {edition:'旗舰焕新版',claims:[
      ['AimDK 的旗舰焕新版参数为约 421 Wh、39 kg，0.5 m/s 连续行走约 2 h。','XT'],
      ['2026 年 10 月产品册旗舰焕新版栏列 500 Wh、39 kg。','X2_BROCHURE']]}
  ];
  battery.summary = "旗舰焕新版与 EDU 均采用可换电池。两种配置在 AimDK 中均列约 421 Wh，在 2026 年 10 月产品册中均列 500 Wh。";
  battery.four[3] = "两种配置的容量均按各自资料列示。区分交付批次与电池部件号仍需铭牌或订单。";
  battery.variants = [
    {label:'旗舰焕新版', summary:"旗舰焕新版在 AimDK 中为约 39 kg、421 Wh，2026 年 10 月产品册列 39 kg、500 Wh。AimDK 的续航工况为 0.5 m/s 连续行走约 2 h。"},
    {label:'EDU', summary:"EDU 的 AimDK 参数为约 33 kg、421 Wh；2026 年 10 月产品册列 35 kg、500 Wh。两份资料均列约 2 h，只有 AimDK 注明 0.5 m/s 连续行走。"}
  ].map(v => ({...v, division:battery.division, boundary:"电池包号与实际交付批次仍待铭牌或订单确认。", refs:['XT','X2_BROCHURE']}));
  capabilityParts["10"].models.x2[0].editions = ["旗舰焕新版"];
  capabilityParts["18"].models.s2[1].notes = ["身高 176 cm；70 kg 重量和 177 cm 臂展不含灵巧手。双臂任务负载按 V1.0 手册的条件读取。"];
  capabilityParts["02"].models.x2[1].sources = ["XS", "R106"];
  capabilityParts["09"].models.x2[0].sources = ["XS", "R106", "R118"];
  records.x2['09'].items[0].refs = [...new Set([...records.x2['09'].items[0].refs,'R118'])];
  capabilityParts["01"].models.go2[0].notes = ["手册列常规模式 90°、负角度模式 96°；默认模式两处表述有分歧。90% 反射率时 30 m，近盲区 0.05 m；采样 128,000 点／秒，有效 64,000 点／秒。"];
  records.s2['20'].items[1].refs.push('ZCFY'); records.s2['20'].refs.push('ZCFY');
  records.x2['20'].items[0].refs = [...new Set([...records.x2['20'].items[0].refs.filter(id => id !== 'X2_AMASS'), 'AMXT'])]; records.x2['20'].refs.push('AMXT');
  records.x2["20"].four[1] = "原厂手册给出外设电源座型号 XT30UPB-F。原极资料列出 IMU 六针对接连接器，机身线束订单须另核。";
  records.go2["17"].four[1] = "Simplexity 据执行器的驱动板布局推断其支持 FOC。所见芯片和公开资料未确认功率管、控制 MCU 或栅极驱动原厂。";
  records.go2["16"].summary = "Go2 样机的电机后轴可见二极径向充磁磁环。拆解者据此及读角电路的位置推断磁编码方案，芯片和分辨率尚待识别。";
  records.go2["16"].items[0]["name"] = "电机后轴磁环与位置反馈";
  records.go2["16"].four[1] = "后轴磁环已由拆解验证。绝对位置反馈是拆解者结合电路位置的推断，尚无读角芯片料号。";
  capabilityParts["14"].models.go2[0].notes = ["总拆解估算约 6:1。电机专篇实数太阳轮 9 齿和行星轮 19 齿，推得内齿圈 47 齿和总比约 6.22:1。两者都限于拆解样本。"];
  capabilityParts["14"].models.go2[0].sources = ["GOJ", "R306"];
  capabilityParts["Q01"].models.go2[0].notes = ["45 × 39.5 × 48 mm、56 g／件均指快换足端总成，橡胶足垫本身的重量与配方未给出。"];
  capabilityParts["18"].models.go2[0].notes = ["约15 kg为带电池整机重量，尺寸按站立姿态。厂商分别列载荷及最大值，未给持续时间、速度与测试地面。", "配置表列约 15 kg 含电池，开发文档列约 15 kg 不含电池；两者待同条件称重核对。"];
  capabilityParts["18"].models.go2[0].sources = ["GO", "R302"];
  capabilityParts["18"].models.go2[1].notes = ["约15 kg为带电池整机重量，尺寸按站立姿态。厂商分别列载荷及最大值，未给持续时间、速度与测试地面。", "配置表列约 15 kg 含电池，开发文档列约 15 kg 不含电池；两者待同条件称重核对。"];
  capabilityParts["18"].models.go2[1].sources = ["GO", "R302"];
  capabilityParts["18"].models.go2[2].notes = ["约15 kg为带电池整机重量，尺寸按站立姿态。厂商分别列载荷及最大值，未给持续时间、速度与测试地面。", "华泰（2026年11月11日，第10页）列12 kg极限载荷。额定持续载荷需具体姿态和温升条件。", "配置表列约 15 kg 含电池，开发文档列约 15 kg 不含电池；两者待同条件称重核对。"];
  capabilityParts["18"].models.go2[2].sources = ["GO", "R302"];
  Object.assign(depthAdditions.find(n => n.model === "g1" && n.id === "d430"), {"detail": "RealSense D430 的左右红外成像器相距 50 mm，提供双目视差供 D4 计算深度。G1 实装依据限于中邮所拆的一台基础版。", "refs": ["UT_RS", "UT_GSEN"]});
  Object.assign(depthAdditions.find(n => n.model === "g1" && n.id === "imu"), {"detail": "D435i 内置六轴 IMU。厂商换料通知记录 BMI055 转为 BMI085，所拆 G1 相机的硬件修订或芯片丝印尚待核实。", "refs": ["R011", "UT_RS", "UT_GSEN"]});
  Object.assign(depthAdditions.find(n => n.model === "g1" && n.id === "rgb"), {"detail": "D435i 的 RGB 通道使用 OV2740，最高 1920 × 1080、30 fps。RGB 记录颜色，双目深度通道的分辨率、帧率另列。", "refs": ["UT_RS"]});
  capabilityParts["01"].models.g1[1].notes = ["标称量程上限60 m；128通道，典型准确度±3 cm，典型重复性2 cm。", "产品页写超半球189°；手册按激光通道投影写95°（−4.4°至90.5°）。装机遮挡另计。", "10/20 Hz；单/双回波分别为1,152,000/2,304,000点/s。", "产品页列 265 g，J01 手册列 <250 g；对应硬件修订未确认。"];
  capabilityParts["13"].models.s2[0].notes = ["三代手整机的 42 个自由度含双手 12 个。两代手部接口均仅开放位置控制，工业交付手型按批次核对。"];
  capabilityParts["07"].models.x30[0].notes = ["官方运控主机列 4 GB LPDDR4x、32 GB eMMC、Ubuntu 20.04。宾大确认其运控为 ARM；Firefly 板用于感知。"];
  capabilityParts["07"].models.x30[0].sources = ["D", "XLab"];
  records.g1["12"].items[1]["company"] = "威健国际贸易（上海）有限公司 · 威健实业集团";
  records.g1["12"].items[1]["ticker"] = "集团上市主体 · 台交所 3033";
  records.go2["12"].items[2]["company"] = "威健国际贸易（上海）有限公司 · 威健实业集团";
  records.go2["12"].items[2]["ticker"] = "集团上市主体 · 台交所 3033";
  records.g1["17"].items[1]["company"] = "威健国际贸易（上海）有限公司 · 威健实业集团";
  records.g1["17"].items[1]["ticker"] = "集团上市主体 · 台交所 3033";
  records.go2["17"].items[1]["company"] = "威健国际贸易（上海）有限公司 · 威健实业集团";
  records.go2["17"].items[1]["ticker"] = "集团上市主体 · 台交所 3033";
  sources.UT_WEI.checked = '2026-12-08';
  records.x30["11"].summary = "云深处披露电池采购供方，未按 X30 的包号、批次识别包内电芯原厂。单颗电芯的型号和容量仍待核。";
  records.x30['11'].refs.push('DB');
  capabilityParts["15"].models.x2[0].notes = ["低惯量内转子永磁同步电机驱动关节。峰值持续时间、温升及裸电机额定扭矩待核。", "120 N·m 为膝关节输出峰值。雷赛的交付量与增幅均指其无框力矩电机产品线，各客户及每台 X2 的用量未披露。"];
  capabilityParts["15"].models.s2[0].notes = ["手册按轴给值。工业交付批次和裸电机厂商另核。", "膝关节额定／峰值按 SDK 的轴位引用。该整机配置为三代手，42 个自由度含双手共 12 个。"];
  capabilityParts["14"].models.g1[0].notes = ["报告按该样机两级齿数给出减速比。回差、额定载荷和寿命待核。", "中邮小腿小关节的两级总减速比约 20.58。输出端轴承由研报标作 CRBT355A 10E4J3，其他轴位待核。"];
  capabilityParts["03"].models.go2[2].notes.push("Orin Nano 8 GB 上限 40 TOPS；Orin NX 16 GB 上限 100 TOPS，两种开发扩展配置分别核对。");
  capabilityParts["03"].models.go2[2].sources.push("R302");
  capabilityParts["06"].models.go2[0].notes.push("EDU 资料中的 64 GB 仅证容量；佰维厂牌的依据来自已拆的一台机器。");
  capabilityParts["06"].models.go2[0].sources.push("R302");
  capabilityParts["07"].models.go2[0].notes.push("SDK 的 20 个命令槽与机身 12 个实际电机分别计数。");
  capabilityParts["07"].models.go2[0].sources.push("R314");
  capabilityParts["02"].models.x2[0].notes.push("产品资料的 0.26–3 m 和 V1.6 手册的理想 0.3–3 m 按文件分别读取。特定模式的最小可测深度与理想工作距离是不同指标。");
  capabilityParts["02"].models.g1[0].notes.push("D400 手册在 ≤2 m、HD、中央 80% ROI 下分列 Z 准确度 ±2% 和 RMS Error ≤2%。");
  capabilityParts["02"].models.g1[0].sources.push("UT_RS");
  capabilityParts["18"].models.x2[0].notes.push("旗舰焕新版的机身尺寸为 1310 × 460 × 210 mm。重量与电池规格在 EDU 资料中另有版本差异。");
  capabilityParts["18"].models.x2[0].sources.push("X2_BROCHURE");
  capabilityParts["15"].models.x30[0].notes.push("髋轴 effort 84、velocity 17.5；膝轴 effort 150、velocity 16.1。这里保留 URDF 原字段，不用作实物额定扭矩或转速。");
  capabilityParts["15"].models.x30[0].sources.push("R403");
  capabilityChildren.g1.d430.notes.push("D430 的双目基线为 50 mm。");
  capabilityChildren.g1.imu.sources.push('R011');
  Object.assign(sources.X2_LEAD, {title:"雷赛投资者活动记录 · 无框力矩电机与智元", locator:"PDF 第 13 页问 25、第 18 页问 38", date:'2026-04-28',
    url:sources.LEADQA.url, relatedPage:{url:sources.LEADQA.url.replace('#page=13','#page=18'), label:"第 18 页 · 问 38"}});
  records.x30["11"].summary = "蔚蓝锂芯披露向云深处供电芯，未点名 X30。10 号所列电池采购表也未给这台机器的包号或电芯料号。";
  records.g1['01'].items[1].refs = [...new Set([...records.g1['01'].items[1].refs, 'HJ','JT','JTM'])];
  sources.UH.date = '2026-03-20'; sources.UF.date = '2026-08-14'; sources.YG.date = '2026-11-21'; sources.LEADQA.date = '2026-04-28';
  Object.assign(en, {
  "G1 电池与充电器 V1.0": "G1 battery and charger manual V1.0",
  "宇树科技": "Unitree",
  "研究原始资料": "Primary research source",
  "额定输入、输出及充电时间": "Rated input, output and charge time",
  "D435i 惯导芯片换料通知": "D435i IMU change notice",
  "英特尔": "Intel",
  "PCN 118035，BMI055／BMI085": "PCN 118035, BMI055/BMI085",
  "X2 传感器数据接口": "X2 sensor data interfaces",
  "智元": "Agibot",
  "相机与 IMU 数据话题": "Camera and IMU topics",
  "FSS-IMU16460-DM 产品手册 V1.5": "FSS-IMU16460-DM manual V1.5",
  "原极": "Forsense",
  "输出频率及第 8 页对接连接器": "Output rates and mating connector on page 8",
  "Go2 开发文档 · 硬件规格": "Go2 developer documentation · hardware specifications",
  "前置相机、图传、质量及配置表": "Front camera, transmitted stream, mass and editions",
  "Go2 执行器拆解 · 齿数与磁环": "Go2 motor teardown · tooth counts and magnet",
  "齿轮、电磁结构及驱动电路": "Gearing, electromagnetic structure and electronics",
  "Go2 SDK · 状态消息定义": "Go2 SDK · state messages",
  "LowState，足端力与估计值字段": "LowState foot force and estimated force fields",
  "Go2 SDK · 命令消息定义": "Go2 SDK · control commands",
  "LowCmd 电机命令数组": "LowCmd motor command array",
  "X30 官方机械模型": "X30 official mechanical model",
  "云深处": "Deep Robotics",
  "HipX、HipY、Knee、Ankle 及 FOOT": "HipX, HipY, Knee, Ankle and FOOT",
  "云深处问询 · 雷达采购型号与门槛": "Deep Robotics inquiry response · Lidar purchases and reporting threshold",
  "PDF 第 213 页起": "PDF p. 213 onward",
  "云深处问询 · 电机组件采购": "Deep Robotics inquiry response · Motor component purchases",
  "PDF 第 220 页起": "PDF p. 220 onward",
  "云深处问询 · 电池主要供方与采购额": "Deep Robotics inquiry response · Principal battery suppliers and purchases",
  "PDF 第 221 页起": "PDF p. 221 onward",
  "云深处申报稿 · 主要供应商": "Deep Robotics filing · major suppliers",
  "PDF 第 133 页，全年供应商总额": "PDF p. 133, annual supplier totals",
  "宇树问询 · 人形整机与灵巧手": "Unitree inquiry · hands fitted to humanoids",
  "PDF 第 134 页，2025 年前三季度": "PDF p. 134, first nine months of 2025",
  "宇树招股书 · 全年电气类材料": "Unitree prospectus · annual electrical-material purchases",
  "PDF 第 150 页，2025 年供应商 D": "PDF p. 150, supplier D in 2025",
  "江波龙 · H 股上市主体及代码": "Longsys · H-share issuer and stock code",
  "香港交易所": "HKEX",
  "PDF 第 18 页，09976": "PDF p. 18, stock code 09976",
  "永贵 · 公司名称与证券简称变更公告": "Yonggui · corporate and securities name change",
  "永贵智能": "Yonggui",
  "2026 年 11 月 21 日公告": "Announcement of November 21, 2026",
  "纽氏达特 · 2025 年第三大客户": "Newstart · third-largest customer in 2025",
  "纽氏达特": "Newstart",
  "PDF 第 151 页，主营收入与关联方合并范围": "PDF p. 151, core revenue and customer group",
  "雷赛业绩说明会 · 智元合作及公司交付": "Leadshine investor Q&A · Agibot and company deliveries",
  "雷赛智能": "Leadshine",
  "2026 年 4 月 28 日，第 13、18 页，问 25、38": "April 28, 2026, pp. 13 and 18, questions 25 and 38",
  "深交所创业板 301308 · 港交所 09976": "SZSE ChiNext 301308 · HKEX 09976",
  "永贵智能技术股份有限公司": "Yonggui Intelligent Technology Co., Ltd.",
  "外设接口组 · 三个 USB-C、两个 RJ45": "External ports · three USB-C and two RJ45",
  "胸胯 IMU · 六针对接连接器": "Chest and hip IMUs · six-pin mating connector",
  "原极 V1.5 手册第 8 页列 MOLEX 5013300600 为对接连接器。板载座的完整料号以及 X2 实际线束供应方仍待核。": "Page 8 of the Forsense V1.5 manual lists MOLEX 5013300600 as the mating connector. The board-side part number and the supplier of the X2 harness remain unidentified.",
  "胸部及胯部各测三轴角速度、三轴加速度；两个话题均为 500 Hz。原极的六针 5013300600 是对接连接器料号。": "Both chest and hip modules sense three-axis angular velocity and acceleration. Each topic publishes at 500 Hz. Forsense identifies 5013300600 as the six-pin mating connector.",
  "深度距离（按注明口径）": "Depth distance (definition as stated)",
  "0.2–10 m · 标称量程": "0.2–10 m · specified range",
  "基线 100 mm，深度视场 91° × 66°。规格表列 0.2–10 m；特性段给高质量输出 0.25–10 m，FAQ 列 0.2–10 m。": "The baseline is 100 mm and the depth field of view is 91° × 66°. The specification table lists 0.2–10 m. For high-quality output the features section gives 0.25–10 m and the FAQ gives 0.2–10 m.",
  "前／后视传感器均列 2064 × 1552，最高分别 40／30 fps；交互相机 2608 × 1960、最高 30 fps。SDK 前视双目及后视话题为 2048 × 1536、10 Hz。部分后视相机旋转 90° 安装。": "Front/rear sensors list 2064 × 1552 at up to 40/30 fps respectively. The interaction sensor lists 2608 × 1960 at up to 30 fps. Front stereo and rear SDK topics publish 2048 × 1536 at 10 Hz. Some rear cameras are mounted with a 90° rotation.",
  "垂直视场 90°。厂家列最远 75 m，但未注明该极限值的靶标及照度。测距精密度 ±5 cm（1σ）对应 10–30 m、50% 反射率靶标。": "Vertical field of view is 90°. The maker lists a 75 m maximum without target or illumination conditions for that figure. Precision of ±5 cm (1σ) uses a 50% target at 10–30 m.",
  "前置彩色广角支持 1080p 或 720p、15 fps、F2.2、120°；图传规格为 720p／15 fps。模组和 CMOS 厂待核。": "The colour front camera supports 1080p or 720p at 15 fps, F2.2 and 120° FoV. The transmitted stream is listed at 720p/15 fps. Module and CMOS suppliers are unverified.",
  "HD 16:9、2 m 对应深度视场 87° × 58°；产品页给 2 m 处深度准确度 <2%。1280 × 720 与 90 fps 为不同模式的上限。": "The 87° × 58° depth field applies at 2 m in HD 16:9. The product page gives depth accuracy <2% at 2 m. The maxima of 1280 × 720 and 90 fps apply to separate modes.",
  "限选配 D435i。HD 16:9、2 m 时深度视场为 87° × 58°；前置彩色广角另列。": "Optional D435i only. The depth field is 87° × 58° in HD 16:9 at 2 m. The front colour camera is listed separately.",
  "后轴磁环有拆解实物，绝对磁编码为拆解者推断。芯片料号和分辨率分别待核。": "The teardown shows the rear shaft magnet and infers absolute magnetic encoding. Chip identity and resolution are independently unverified.",
  "磁环可见 · 编码原理待核": "Magnet visible · sensing principle unverified",
  "资料未列灵巧手": "No dexterous hand listed",
  "此项选装提供计算与外设接口；未列腕部手。": "This option adds computing and peripheral interfaces; no wrist-mounted hand is listed.",
  "实验室公布的设备清单未列机械臂或灵巧手。": "The published lab equipment list identifies neither an arm nor a dexterous hand.",
  "工业版 V1.0": "Industrial V1.0",
  "EDU 文档确认 x86 与 Orin；模组料号、内存及功耗档待核。": "EDU documentation identifies x86 and Orin. The module part number, memory and power profile are unverified.",
  "具体模组待核": "Module unverified",
  "V1.0 工业手册只列计算架构，未给具体 Orin 模组与实测算力。": "The V1.0 industrial manual specifies the architecture but gives no Orin module number or measured throughput.",
  "工况待核": "Test conditions unverified",
  "AimDK 421 Wh／产品册 500 Wh": "AimDK 421 Wh / brochure 500 Wh",
  "AimDK 同列约 33 kg；2026 年 10 月产品册第 26 页列 35 kg。各自数字按原资料保留。": "AimDK lists about 33 kg. Page 26 of the October 2026 brochure lists 35 kg. Each figure follows its original source.",
  "EDU 的重量及容量按两份资料分别核对。": "EDU weight and capacity follow the two separately identified documents.",
  "身高 176 cm；70 kg 重量和 177 cm 臂展不含灵巧手。双臂任务负载按 V1.0 手册的条件读取。": "Height is 176 cm; the 70 kg mass and 177 cm arm span both exclude dexterous hands. Two-arm task load follows the conditions in V1.0.",
  "两项数值均为单颗规格。样机配备和标准量产配置分别核对。": "Both figures apply to one MID-360. Penn’s X30 Pro sample and the standard production model require separate fitment evidence.",
  "标准相机与可见光/热成像云台用途不同。分辨率、测温范围须匹配云台型号。": "The standard head camera and the optional visible-light/thermal gimbal serve different purposes. Imaging resolution and temperature range depend on the gimbal model.",
  "研究用EDU Plus样机可外挂D1机械臂和夹爪，附件负载另计。": "The research EDU Plus can carry a D1 arm and gripper. Payload is specified separately for the accessory.",
  "反馈类型有实物依据；分辨率和芯片型号仍需标识。": "The feedback hardware is visible; both its resolution and the angle-sensing IC remain to be identified.",
  "按宇树披露的此类部件通用工序归类。宇树采购电芯，供货线索见部件卡；该版本的电芯品牌未确认。": "Unitree discloses cell procurement at company level. See the component cards for supply leads. The cell brand in this edition is unverified.",
  "智元在电源接口中上报多项单体安全状态；其公开整机资料没有把某家电芯企业列为供方。": "Agibot reports several cell safety states through its power interface. Public X2 materials identify no cell supplier.",
  "优必选提供采集、写入、转换和导出功能，硬盘由谁供货尚未披露。": "UBTECH provides data capture, writing, conversion and export. The drive supplier has not been disclosed.",
  "优必选集成电池包并对外提供状态信息，公开材料未交代向谁采购电芯。": "UBTECH integrates the pack and exposes battery status. Its public materials identify no cell supplier.",
  "单颗电芯型号、容量、正极体系、封装形式与串并联数尚无料号证据。": "Cell model, capacity, cathode chemistry, package format and series/parallel arrangement remain unverified.",
  "工业交付尚缺板卡料号及功耗模式，系列峰值不能用于推算实机吞吐量。": "The delivered board and power mode are unknown. A family-level peak cannot establish installed throughput.",
  "云深处提供运动状态接口，未在所核章节说明触地力信号的具体生成方法。": "Deep Robotics exposes motion state. The reviewed sections do not explain how the ground-contact force signal is generated.",
  "散热片、导热材料和风扇的配置及厂商均缺直接证据。": "Direct evidence is missing for both the installed heat sinks, interface materials and fans and their manufacturers.",
  "智元把选配末端接入整机上肢控制，也提供独立控制接口。": "Agibot integrates the optional end effector with upper-body control and provides a separate control interface.",
  "待核": "Unverified",
  "手册列常规模式 90°、负角度模式 96°；默认模式两处表述有分歧。90% 反射率时 30 m，近盲区 0.05 m；采样 128,000 点／秒，有效 64,000 点／秒。": "The manual gives 90° in normal mode and 96° in negative-angle mode, with conflicting statements on the default. Range is 30 m at 90% reflectivity and the near blind zone is 0.05 m. The rates are 128,000 sampled and 64,000 effective points/s.",
  "珠城科技 2025 年报 · 优必选样品验证": "Zucheng 2025 annual report · UBTECH sample validation",
  "珠城科技": "Zucheng",
  "经营计划，样品订单与验证": "Operating plan, sample order and validation",
  "艾迈斯产品目录 · XT30UPB-F": "Amass catalogue · XT30UPB-F",
  "艾迈斯": "Amass",
  "2026 年版，第 10 页": "2026 edition, page 10",
  "原厂手册给出外设电源座型号 XT30UPB-F。原极资料列出 IMU 六针对接连接器，机身线束订单须另核。": "The robot manual identifies the external XT30UPB-F power socket. Forsense specifies a six-pin mating connector for the IMU. The body wiring order remains unverified.",
  "Simplexity 据执行器的驱动板布局推断其支持 FOC。所见芯片和公开资料未确认功率管、控制 MCU 或栅极驱动原厂。": "Simplexity inferred FOC support from the actuator board layout. The available hardware and documentation identify no MOSFET, control MCU or gate driver manufacturer.",
  "Go2 样机的电机后轴可见二极径向充磁磁环。拆解者据此及读角电路的位置推断磁编码方案，芯片和分辨率尚待识别。": "The Go2 sample has a diametrically magnetised two-pole ring on the rear motor shaft. The teardown inferred magnetic encoding from the magnet and readout circuit location. The IC and its resolution remain unidentified.",
  "电机后轴磁环与位置反馈": "Rear shaft magnet and position feedback",
  "后轴磁环已由拆解验证。绝对位置反馈是拆解者结合电路位置的推断，尚无读角芯片料号。": "The teardown verifies the rear shaft magnet. Absolute position feedback is inferred from the circuit location; the readout IC remains unidentified.",
  "总拆解估算约 6:1。电机专篇实数太阳轮 9 齿和行星轮 19 齿，推得内齿圈 47 齿和总比约 6.22:1。两者都限于拆解样本。": "The overview estimates about 6:1. The motor article counts nine sun teeth and nineteen planet teeth, inferring a 47-tooth ring and about 6.22:1 overall. Both apply only to the teardown.",
  "45 × 39.5 × 48 mm、56 g／件均指快换足端总成，橡胶足垫本身的重量与配方未给出。": "The 45 × 39.5 × 48 mm size and 56 g mass describe the complete quick-change foot. Pad-only mass and compound are not given.",
  "配置表列约 15 kg 含电池，开发文档列约 15 kg 不含电池；两者待同条件称重核对。": "The configuration table gives about 15 kg including the battery; the developer document gives about 15 kg excluding it. A matched weighing test is needed.",
  "RealSense D430 的左右红外成像器相距 50 mm，提供双目视差供 D4 计算深度。G1 实装依据限于中邮所拆的一台基础版。": "The D430 infrared imagers have a 50 mm baseline and supply stereo disparity to the D4. G1 fitment evidence applies to one base unit examined by China Post Securities.",
  "D435i 内置六轴 IMU。厂商换料通知记录 BMI055 转为 BMI085，所拆 G1 相机的硬件修订或芯片丝印尚待核实。": "The D435i has a six-axis IMU. A manufacturer change notice records a transition from BMI055 to BMI085. The hardware revision or chip markings in the G1 sample remain unverified.",
  "D435i 的 RGB 通道使用 OV2740，最高 1920 × 1080、30 fps。RGB 记录颜色，双目深度通道的分辨率、帧率另列。": "The D435i RGB channel uses an OV2740 and supports up to 1920 × 1080 at 30 fps. It captures colour; the stereo depth channel has separate resolution and frame-rate specifications.",
  "产品页列 265 g，J01 手册列 <250 g；对应硬件修订未确认。": "The product page lists 265 g and manual J01 gives <250 g; the matching hardware revisions are unverified.",
  "三代手整机的 42 个自由度含双手 12 个。两代手部接口均仅开放位置控制，工业交付手型按批次核对。": "The 42-DoF third-generation-hand configuration includes twelve hand axes. Both hand interfaces expose position control only. Industrial delivery hand types require lot-specific confirmation.",
  "官方运控主机列 4 GB LPDDR4x、32 GB eMMC、Ubuntu 20.04。宾大确认其运控为 ARM；Firefly 板用于感知。": "The official motion computer lists 4 GB LPDDR4x, 32 GB eMMC and Ubuntu 20.04. Penn identifies its motion computer as ARM; its Firefly board handles perception.",
  "威健国际贸易（上海）有限公司 · 威健实业集团": "Weikeng International Trading (Shanghai) · Weikeng group",
  "集团上市主体 · 台交所 3033": "Listed group entity · TWSE 3033",
  "云深处披露电池采购供方，未按 X30 的包号、批次识别包内电芯原厂。单颗电芯的型号和容量仍待核。": "Deep Robotics discloses battery suppliers without identifying the cell maker by X30 pack or lot. Individual cell model and capacity remain unverified.",
  "120 N·m 为膝关节输出峰值。雷赛的交付量与增幅均指其无框力矩电机产品线，各客户及每台 X2 的用量未披露。": "120 N·m is peak knee-joint output. Leadshine’s deliveries and growth refer to its frameless torque motor product line. Customer volumes and content per X2 were not disclosed.",
  "膝关节额定／峰值按 SDK 的轴位引用。该整机配置为三代手，42 个自由度含双手共 12 个。": "Rated/peak torque refers to the knee axis in the SDK. The configuration has third-generation hands, with twelve hand axes included in its 42 degrees of freedom.",
  "中邮小腿小关节的两级总减速比约 20.58。输出端轴承由研报标作 CRBT355A 10E4J3，其他轴位待核。": "The lower-leg sample has a two-stage ratio of about 20.58. The report identifies its output bearing as CRBT355A 10E4J3. Other axes remain unverified.",
  "已识别两项": "two identified items",
  "仅减速器": "reducer only",
  "驱动板": "drive board",
  "整包": "complete pack",
  "整机表两项": "two entries in the robot BOM",
  "Orin Nano 8 GB 上限 40 TOPS；Orin NX 16 GB 上限 100 TOPS，两种开发扩展配置分别核对。": "Orin Nano 8 GB is listed at up to 40 TOPS and Orin NX 16 GB at up to 100 TOPS, for separate development options.",
  "EDU 资料中的 64 GB 仅证容量；佰维厂牌的依据来自已拆的一台机器。": "The EDU documentation establishes 64 GB capacity only. BIWIN is identified from one dismantled unit.",
  "SDK 的 20 个命令槽与机身 12 个实际电机分别计数。": "The SDK has twenty command slots; the robot has twelve physical motors.",
  "产品资料的 0.26–3 m 和 V1.6 手册的理想 0.3–3 m 按文件分别读取。特定模式的最小可测深度与理想工作距离是不同指标。": "The product’s 0.26–3 m range and the V1.6 manual’s ideal 0.3–3 m range follow their respective documents. A mode-specific minimum depth and an ideal working range measure different things.",
  "D400 手册在 ≤2 m、HD、中央 80% ROI 下分列 Z 准确度 ±2% 和 RMS Error ≤2%。": "At ≤2 m in HD over the central 80% ROI, the D400 manual separately lists ±2% Z accuracy and ≤2% RMS error.",
  "旗舰焕新版的机身尺寸为 1310 × 460 × 210 mm。重量与电池规格在 EDU 资料中另有版本差异。": "The refreshed flagship measures 1310 × 460 × 210 mm. EDU documents give different mass and battery figures.",
  "髋轴 effort 84、velocity 17.5；膝轴 effort 150、velocity 16.1。这里保留 URDF 原字段，不用作实物额定扭矩或转速。": "The hip entries have effort 84 and velocity 17.5; the knee entries have effort 150 and velocity 16.1. These URDF values are model inputs, separate from measured torque or speed ratings.",
  "D430 的双目基线为 50 mm。": "The D430 stereo baseline is 50 mm.",
  "2026 年 4 月 28 日，问 25、38 及无框电机业务问答": "April 28, 2026, questions 25 and 38 and frameless motor business discussion",
  "蔚蓝锂芯披露向云深处供电芯，未点名 X30。10 号所列电池采购表也未给这台机器的包号或电芯料号。": "Azure reports supplying cells to Deep Robotics without naming X30. The battery purchase table under part 10 does not identify this robot’s pack or cell part number either."
});
  const orin = records.s2['03'].items.find(item => item.name.includes('Jetson Orin'));
  orin.companyRefs = ['NVI'];
  orin.summaryRefs = ['S2_V1PC', 'SE'];
  orin.workByEdition = [
    {edition:'工业版 V1.0', text:'工业 V1.0 手册列出外部 Orin 平台及优必选的机内系统集成。具体板卡制造商和交付批次待核。', refs:['S2_V1PC']},
    {edition:'EDU', text:'EDU 产品组成表列出 x86 与 Jetson Orin，SDK 将 PC1 和 PC2 的架构分别列为 x86 和 ARM。具体 Orin 模组、板卡制造商和交付批次待核。', refs:['SE','S2_PC']}
  ];
  Object.assign(en, {
    '工业 V1.0 手册列出外部 Orin 平台及优必选的机内系统集成。具体板卡制造商和交付批次待核。':'The industrial V1.0 manual identifies the external Orin platform and system integration by UBTECH. The specific board maker and delivery lots remain unverified.',
    'EDU 产品组成表列出 x86 与 Jetson Orin，SDK 将 PC1 和 PC2 的架构分别列为 x86 和 ARM。具体 Orin 模组、板卡制造商和交付批次待核。':'The EDU hardware table lists x86 and Jetson Orin. The SDK lists PC1 as x86 and PC2 as ARM. The specific Orin module, board maker and delivery lots remain unverified.',
    '所属编号的通用说明':'General evidence for the parent component',
    '所选整机配置':'Selected robot configuration'
  });
  // Retain legacy lookup IDs while all active references use the canonical entries.
  const batteryManual = sources.G1BMAN;
  const catalogueEntry = batteryManual.alternate;
  batteryManual.alternate = batteryManual.url;
  batteryManual.url = 'https://marketing.unitree.com/article/en/G1/Battery_Charger.html';
  batteryManual.title = '宇树 G1 电池与充电器手册';
  batteryManual.relatedPage = {url:catalogueEntry, label:'同题资料 · 下载需登录，修订号待核'};
  en[batteryManual.title] = 'Unitree G1 battery and charger manual';
  en[batteryManual.relatedPage.label] = 'Related catalogue entry · login required for download, revision unconfirmed';
  sources.LEADQA = sources.X2_LEAD;
  sources.R005 = sources.G1BMAN;
  Object.assign(en, {"约 2 h，0.5 m/s 连续行走（AimDK）": "About 2 h of continuous walking at 0.5 m/s (AimDK)", "421 Wh（AimDK）／500 Wh（2026.10 产品册）": "421 Wh (AimDK) / 500 Wh (Oct 2026 brochure)", "直充或换电，充电 ≤1.5 h（AimDK）": "Direct charging or battery swap. Charging takes up to 1.5 h (AimDK).", "EDU 的 AimDK 参数为约 33 kg、421 Wh；2026 年 10 月产品册列 35 kg、500 Wh。两份资料均列约 2 h，只有 AimDK 注明 0.5 m/s 连续行走。": "For EDU, AimDK lists about 33 kg and 421 Wh. The October 2026 brochure lists 35 kg and 500 Wh. Both give about 2 h; only AimDK specifies continuous walking at 0.5 m/s.", "旗舰焕新版在 AimDK 中为约 39 kg、421 Wh，2026 年 10 月产品册列 39 kg、500 Wh。AimDK 的续航工况为 0.5 m/s 连续行走约 2 h。": "For the refreshed flagship, AimDK gives about 39 kg and 421 Wh. The October 2026 brochure lists 39 kg and 500 Wh. AimDK specifies about 2 h of continuous walking at 0.5 m/s.", "旗舰焕新版与 EDU 均采用可换电池。两种配置在 AimDK 中均列约 421 Wh，在 2026 年 10 月产品册中均列 500 Wh。": "The refreshed flagship and EDU both use replaceable packs. For both configurations, AimDK gives about 421 Wh and the October 2026 brochure gives 500 Wh.", "两种配置的容量均按各自资料列示。区分交付批次与电池部件号仍需铭牌或订单。": "Capacities for both configurations follow their respective documents. A label or order is still needed to match packs to delivery lots.", "AimDK 的 EDU 充电器输出为 54.6 V／10 A；产品册第 26 页未列续航测试速度。": "AimDK specifies a 54.6 V / 10 A charger for EDU. Page 26 of the brochure gives no runtime test speed.", "电池包号与实际交付批次仍待铭牌或订单确认。": "Pack part numbers and delivery lots still require a label or order.", "120 N·m 为膝关节输出峰值。雷赛的交付量与增幅均指其无框力矩电机产品线，各客户及每台 X2 的用量未披露。": "120 N·m is peak knee-joint output. Leadshine’s deliveries and growth refer to its frameless torque motor product line. Customer volumes and content per X2 were not disclosed.", "EDU 模组料号与内存未披露": "EDU module part number and RAM undisclosed", "雷赛投资者活动记录 · 无框力矩电机与智元": "Leadshine investor Q&A · frameless motors and AgiBot", "PDF 第 13 页问 25、第 18 页问 38": "PDF p. 13 Q25 and p. 18 Q38", "第 18 页 · 问 38": "Page 18 · Q38", "文献（按主地址归集）": "Documents (by primary address)", "页码或章节入口": "Page or section links", "备用地址": "Alternate addresses"});
}
