/* Sources and bilingual editorial copy, scoped to stable navigation IDs and editions. */
const g1ResearchGroups = [
  {
    id: 1,
    targets: ["p18", "body", "joint"],
    scope: "base",
    refs: ["8", "11", "18", "G1"],
    title: ["基础版的 23 个自由度", "Where the base model’s 23 degrees of freedom come from"],
    lines: [
      ["每条腿 6 个独立运动方向：髋 3、膝 1、踝 2。踝的两个驱动模组装在小腿，经连杆带动脚部俯仰和侧倾。", "Each leg has six independent motions: three at the hip, one at the knee and two at the ankle. Two actuators in the lower leg drive ankle pitch and roll through links."],
      ["每臂 5 个，中邮按肩部 3、肘部区域 2 计。两条腿 12＋双臂 10＋腰部 1＝23。拆下的基础版塑胶手指固定。", "Each arm has five. The report groups three at the shoulder and two around the elbow. Both legs contribute 12, both arms 10 and the waist one, for 23 in total. The base sample has fixed plastic fingers."]
    ]
  },
  {
    id: 2,
    targets: ["p18", "body", "joint", "accessories"],
    scope: "edu",
    refs: ["9", "11", "G1"],
    title: ["EDU 从 23 到 43，腕和手指分别怎么算", "How the EDU options can bring the total to 43"],
    lines: [
      ["官网列 EDU 全系列 23–43。中邮进阶套餐把腰从 1 轴增至 3 轴，并给每侧增加 2 个腕轴。按身体含腕、不含手指计算，23＋2＋2×2＝29。", "Unitree lists 23–43 across the EDU range. The advanced package in the report adds two waist axes and two wrist axes per side. Counting the wrists but excluding fingers gives 23 + 2 + 2×2 = 29."],
      ["在这个躯体上装两只各 7 主动轴的 Dex3-1，29＋2×7＝43。这是可复算的选配例。报告把增配腕部计入单臂 7 轴；官网将基础单臂 5 轴与可选腕 2 轴分列。", "Adding two Dex3-1 hands with seven active axes each gives 29 + 2×7 = 43. This is a configuration example. The report’s seven-axis arm includes the wrist; Unitree lists the five-axis arm and two optional wrist axes separately."]
    ]
  },
  {
    id: 3,
    targets: ["p18", "body"],
    scope: "both",
    refs: ["8", "G1"],
    title: ["站立、折叠与重量", "Standing and folded dimensions"],
    lines: [
      ["站立 1320 × 450 × 200 mm，折叠 690 × 450 × 300 mm。含电池的基础版约 35 kg，EDU 约 35 kg 起。官网另列大腿及小腿合长 0.6 m，Arm Span 约 0.45 m。", "Standing: 1320 × 450 × 200 mm. Folded: 690 × 450 × 300 mm. With battery, the base model weighs about 35 kg and EDU starts around 35 kg. Unitree also lists 0.6 m for thigh plus calf and about 0.45 m under “Arm Span”."],
      ["报告另列体积约 0.134 m³，测量定义未给。按上述外接尺寸相乘，站立约 0.1188 m³、折叠约 0.0932 m³；这两项是包围盒计算值。", "The report gives about 0.134 m³ without defining the volume measure. The external dimensions imply bounding boxes of 0.1188 m³ standing and 0.0932 m³ folded."]
    ]
  },
  {
    id: 4,
    targets: ["p18", "joint", "c15-db85oz"],
    scope: "both",
    refs: ["11", "G1"],
    title: ["关节能转多远", "Joint travel"],
    lines: [
      ["原厂规格：膝 0–165°；髋俯仰 ±154°、滚转 −30°至＋170°、偏航 ±158°。腰部 Z 轴 ±155°。这些角度描述单轴行程，运动方向的数量另用自由度表示。", "Manufacturer limits: knee 0–165°; hip pitch ±154°, roll −30° to +170°, yaw ±158°; waist Z ±155°. These angles measure travel around each axis. Degrees of freedom count the independent motions."]
    ]
  },
  {
    id: 5,
    targets: ["p18", "joint"],
    scope: "edu",
    refs: ["9", "G1"],
    title: ["增配腰和腕的角度", "Optional waist and wrist travel"],
    lines: [
      ["按官网多轴 EDU 配置，腰部 X、Y 轴各 ±30°，腕部俯仰和偏航各 ±92.5°。须先确认装有相应关节。", "In the multi-axis EDU configuration, waist X and Y each travel ±30°; wrist pitch and yaw each travel ±92.5°. These values require the corresponding axes."]
    ]
  },
  {
    id: 6,
    targets: ["p18", "p15"],
    scope: "base",
    refs: ["8", "17", "19", "53"],
    title: ["移动速度与演示动作", "Locomotion and demonstrations"],
    lines: [
      ["图1标移动速度 2 m/s；第19页以高于 2 m/s 的跑动说明设计需求。报告举起跃、后空翻为高动态动作，未列最高速度测试的地面、持续时间和软件版本。", "Figure 1 lists a travel speed of 2 m/s. Page 19 discusses running above 2 m/s as a design requirement. Jumps and backflips illustrate dynamic motion; the report gives no top-speed test surface, duration or software version."]
    ]
  },
  {
    id: 7,
    targets: ["p15", "p18"],
    scope: "both",
    refs: ["8", "9", "19", "51", "G1"],
    title: ["膝轴与单臂的测量口径", "Knee output and arm payload"],
    lines: [
      ["基础／EDU 膝关节最大输出分别为 90／120 N·m；单臂最大负载分别约 2／3 kg，随手臂伸展姿态变化。其他轴位、持续扭矩、手端持续载荷须有独立测试。", "Maximum knee output is 90/120 N·m for base/EDU. Maximum single-arm payload is about 2/3 kg and depends on arm extension. Other axes, continuous torque and sustained payload require separate tests."]
    ]
  },
  {
    id: 8,
    targets: ["p13", "accessories"],
    scope: "both",
    refs: ["9", "G1"],
    title: ["报告所列躯体套餐（2026 年 3 月）", "Body packages listed in March 2026"],
    lines: [
      ["拆机基础版为固定手，报告列质保 8 个月。EDU 标准套餐列可二次开发、100 TOPS 扩展、膝关节 120 N·m、单臂约 3 kg、质保 18 个月。进阶在此基础上增加腰、腕自由度。", "The base sample has fixed hands and an eight-month warranty in the report. Its standard EDU package lists secondary development, a 100 TOPS expansion, 120 N·m at the knee, about 3 kg per arm and an 18-month warranty. The advanced body adds waist and wrist axes."],
      ["原厂将 EDU 高算力模组列为可选，实际配置以交付清单为准。报告套餐和拆机识别分别标记。", "Unitree lists high-performance compute as an EDU option. The delivery specification identifies the actual module. Package listings and teardown identifications have different scopes."]
    ]
  },
  {
    id: 9,
    targets: ["p13", "dex3", "accessories"],
    scope: "dex",
    refs: ["9", "10", "G1"],
    title: ["Dex3-1 与触觉配置", "Dex3-1 hand and tactile options"],
    lines: [
      ["单手三指共 7 个主动自由度，拇指 3、食指 2、中指 2。报告将手和 RGB 相机组合列示，相机的安装位置与交付范围另核。", "The thumb has three active axes and each of the two other fingers has two, for seven per hand. The report lists the hand with an RGB camera; its installation and delivery scope require separate evidence."],
      ["旗舰 A/B 以进阶躯体为底，专业 A/B 以标准躯体为底，均配两只 Dex3-1。A 无触觉；B 有触觉，报告列每手 33 个触觉传感器。", "Flagship A/B use the advanced body and Professional A/B the standard body. All four list two Dex3-1 hands. A lacks tactile sensing; B includes it, with 33 tactile sensors per hand as counted in the report."]
    ]
  },
  {
    id: 10,
    targets: ["p13", "c13-1y3x0nj", "accessories"],
    scope: "inspire",
    refs: ["9", "10"],
    title: ["因时五指手：关节、主动轴与指尖载荷", "Inspire hand: joints, active axes and fingertip load"],
    lines: [
      ["报告列每手 12 个关节、6 个主动轴、540 g。多个关节可联动。指尖被动载荷 8 kg，不能据此确定主动抓持重量。确切手号及交付批次待核。", "The report lists 12 joints, six active axes and 540 g per hand. Coupled joints can move together. It lists an 8 kg passive fingertip load; active grasp payload and the delivered part number remain unverified."],
      ["旗舰 C、D 均以进阶躯体配两只因时手。C 无触觉；D 带触觉，报告列每手 17 个触觉传感器。", "Flagship C and D pair the advanced body with two Inspire hands. C lacks tactile sensing; D includes it, with 17 tactile sensors per hand reported."]
    ]
  },
  {
    id: 11,
    targets: ["p13", "revo2", "accessories"],
    scope: "revo",
    refs: ["9", "10"],
    title: ["强脑 Revo 2：报告所列选件", "BrainCo Revo 2 as a listed option"],
    lines: [
      ["单手 11 个关节、6 个主动轴。报告列质量 383 g、最大抓取重量 3 kg、最大抓取力 80 N。各款重量及受力方向、物体形状待核。", "Each hand has 11 joints and six active axes. The report lists 383 g, a maximum grasped mass of 3 kg and a maximum grasp force of 80 N. Variant-specific weight, load direction and test object are unverified."],
      ["旗舰 E 与专业 E 分别配进阶、标准躯体，各用两只无触觉 Revo 2 Basic。图2另有两行同名“专业 F”，分别配进阶、标准躯体，两只触觉手支持压力、摩擦力、方向、接近觉感知。正式套餐名待核。", "Flagship E and Professional E list two non-tactile Revo 2 Basic hands on the advanced and standard bodies respectively. Two rows are both labelled Professional F, one per body, with pressure, friction, direction and proximity sensing. The official package names need confirmation."]
    ]
  },
  {
    id: 12,
    targets: ["p13"],
    scope: "reference",
    refs: ["51"],
    title: ["行业对照：Linker Hand L30", "Industry reference: Linker Hand L30"],
    lines: [
      ["报告举 L30 为高自由度手的例子：电机传动，21 个关节、21 个自由度，自重 1.2 kg，标示最大负载 20 kg。该页未提供这台 G1 装配 L30 的证据。", "The L30 is a motor-driven reference hand with 21 joints, 21 degrees of freedom, a mass of 1.2 kg and a stated maximum load of 20 kg. The report provides no evidence that the sampled G1 carried it."]
    ]
  },
  {
    id: 13,
    targets: ["p01", "mid360"],
    scope: "base",
    refs: ["24", "30", "31", "LIV"],
    title: ["MID-360 的测距与环境条件", "MID-360 ranging and test conditions"],
    lines: [
      ["100 klx 下，反射率 10%／80% 的标称探测距离为 40／70 m。水平 360°，垂直 −7°至＋52°，近盲区约 0.1 m。头部安装示意另标 92.3°，基准未核。装机遮挡另计。", "At 100 klx, specified ranges are 40/70 m for 10%/80% reflectivity. Field of view is 360° horizontally and −7° to +52° vertically. The near blind zone is about 0.1 m. The reference for the 92.3° installation annotation is unclear. Installed occlusion is a separate question."],
      ["25 ℃、80% 反射率下，测距精密度（1σ）在 10 m 处 ≤2 cm、0.2 m 处 ≤3 cm。原厂角精密度 <0.15°，研报图写 0.15°。25 ℃、100 klx 杂散光试验的虚警率 <0.01%。具抗串扰功能。", "At 25°C and 80% reflectivity, range precision (1σ) is ≤2 cm at 10 m and ≤3 cm at 0.2 m. Livox gives angular precision <0.15°; the report prints 0.15°. False alarms from stray light are <0.01% at 25°C and 100 klx. Interference suppression is supported."],
      ["905 nm，激光安全 Class 1（IEC 60825-1:2014）；典型 10 Hz，首回波 200,000 点/s。", "905 nm, Class 1 under IEC 60825-1:2014; typical frame rate 10 Hz and 200,000 first-return points per second."]
    ]
  },
  {
    id: 14,
    targets: ["p01", "mid360"],
    scope: "base",
    refs: ["31", "LIV"],
    title: ["雷达本体的接口、尺寸与供电", "LiDAR interfaces, dimensions and power"],
    lines: [
      ["100BASE-TX 以太网；原厂列 IEEE 1588-2008 PTPv2、GPS，同步图另列 PPS 与 GPS（PPS＋UTC）。单独 PPS 的模式仍需接口文档确认。", "100BASE-TX Ethernet. Livox specifies IEEE 1588-2008 PTPv2 and GPS. The report also lists PPS and GPS (PPS + UTC); standalone PPS mode needs interface documentation."],
      ["65 × 65 × 60 mm，约 265 g，IP67，9–27 V DC。原厂平均功耗 6.5 W，报告列 7 W。工作 −20 至＋55 ℃；储存 −40 至＋65 ℃ 为研报图表口径。", "65 × 65 × 60 mm, about 265 g, IP67, 9–27 V DC. Livox specifies 6.5 W average; the report lists 7 W. Operating range: −20 to +55°C. The report lists storage at −40 to +65°C."]
    ]
  },
  {
    id: 15,
    targets: ["p02", "d435i"],
    scope: "base",
    refs: ["30", "32", "DS_RS", "RSD435"],
    title: ["D435i 的距离、视场和输出模式", "D435i range, field of view and stream modes"],
    lines: [
      ["室内和室外均可使用。推荐 0.3–3 m。研报列最小深度距离 10 cm，原厂列最高分辨率模式约 28 cm；2 m 处深度准确度 <2%。三个指标的条件不同。", "For indoor and outdoor use. Recommended range: 0.3–3 m. The report lists a 10 cm minimum depth; the manufacturer specifies about 28 cm at maximum resolution. Depth accuracy is <2% at 2 m."],
      ["报告列深度输出 1280×720 @30 fps 和 848×480 @90 fps，深度为全局快门。深度视场在报告中为 86°×57°，原厂 HD 模式为 87°×58°。头部图的 42.4°、55.2°属安装示意。", "The report pairs 1280×720 with 30 fps and 848×480 with 90 fps for the global-shutter depth stream. Depth FOV is 86°×57° in the report and 87°×58° in the manufacturer’s HD spec. The head diagram labels 42.4° and 55.2° in the installation drawing."],
      ["彩色通道约 2 MP、卷帘快门，图26标 64°×41°；色彩视场适用模式待核。相机内置六轴 IMU，机身 90×25×25 mm。", "The RGB channel is about 2 MP with a rolling shutter. Figure 26 lists 64°×41°; its mode is unspecified. The camera has a six-axis IMU and measures 90×25×25 mm."]
    ]
  },
  {
    id: 16,
    targets: ["rgb"],
    scope: "base",
    refs: ["32", "DS_RS"],
    title: ["彩色通道", "RGB channel"],
    lines: [
      ["RGB 约 2 MP，卷帘快门；图26列 64°×41°，对应的采集模式待核。深度流的 90 fps 另见 D435i。", "About 2 MP, rolling shutter. Figure 26 lists 64°×41° without a capture mode. See D435i for the 90 fps depth-stream mode."]
    ]
  },
  {
    id: 17,
    targets: ["p03", "c03-rxo8sg"],
    scope: "base",
    refs: ["27"],
    title: ["主控板上可识别的器件", "Identifiable components on the mainboard"],
    lines: [
      ["正文识别 RK3588S，图20箭头简写 RK3588。8 nm、八核 CPU（4×Cortex-A76＋4×Cortex-A55）、Mali-G610 MC4 GPU，NPU 峰值 6 TOPS。程序帧率还取决于模型、精度与功耗。", "The text identifies RK3588S; the callout abbreviates this to RK3588. The 8 nm SoC has four Cortex-A76 and four Cortex-A55 cores, a Mali-G610 MC4 GPU and a 6 TOPS peak NPU. Application frame rate depends on the model, precision and power."]
    ]
  },
  {
    id: 18,
    targets: ["p03", "c03-wpaju"],
    scope: "base",
    refs: ["27"],
    title: ["样机运行内存", "RAM in the sampled unit"],
    lines: [
      ["板上两颗佰维 BMW2CX32H2A-32G-X，每颗 4 GB，共 8 GB。", "Two BIWIN BMW2CX32H2A-32G-X packages provide 4 GB each, or 8 GB in total."]
    ]
  },
  {
    id: 19,
    targets: ["p06", "c06-eemcqp", "c03-1ilo9l1"],
    scope: "base",
    refs: ["27"],
    title: ["主板持久存储", "Mainboard persistent storage"],
    lines: [
      ["样机装一颗江波龙 FORESEE FEMDNN064G-58AAA，64 GB。运行内存另有 8 GB，其余被遮蔽的芯片尚无法据图识别。", "The sample has one 64 GB FORESEE FEMDNN064G-58AAA from Longsys and a separate 8 GB of RAM. The other masked chips cannot be identified from the plate."]
    ]
  },
  {
    id: 20,
    targets: ["p03", "c03-1kfstux"],
    scope: "edu",
    refs: ["9", "28", "NX16", "G1"],
    title: ["特定 EDU 开发主机 PC2", "PC2 in the reported EDU configuration"],
    lines: [
      ["报告列 Jetson Orin NX 开发机 100 TOPS。对应的 NX 16 GB 资料列 Cortex-A78AE、8 核 8 线程、最高 2 GHz、1024 个 CUDA 核心、32 个 Tensor Core；图21另列 L2 2 MB＋L3 4 MB。峰值随模式变化。", "The report describes a 100 TOPS Jetson Orin NX development host. Specifications for the 16 GB variant list eight Cortex-A78AE cores/eight threads up to 2 GHz, 1024 CUDA cores and 32 Tensor Cores. Figure 21 lists 2 MB L2 and 4 MB L3. Peak performance depends on mode."],
      ["图21内存和显存两栏各写 16 G，共享内存按 16 GB 计一次。2 T 为表列主机存储。“英特尔图像处理单元 6.0”与 NVIDIA 型号不符，暂不采为规格。具体交付板型及功耗模式仍待核。", "Figure 21 lists 16 G under both memory and graphics memory; count shared RAM once, as 16 GB. Its 2 T figure describes host storage. The “Intel image processing unit 6.0” field is inconsistent with the NVIDIA module. The installed board and power mode remain unverified."]
    ]
  },
  {
    id: 21,
    targets: ["p04", "p20"],
    scope: "base",
    refs: ["34", "36", "37"],
    title: ["从头部传感器到躯干主板", "From head sensors to the torso"],
    lines: [
      ["报告描述头部 MCU 板和高速差分连接。传感器的数据与关节 CAN 控制流分别传输；D435i 的 USB 和 MID-360 的以太网属于器件对外接口。样机的每段中转、逐口速率与端到端延迟仍待核。", "The report describes a head MCU board and high-speed differential wiring. Sensor data and joint CAN commands use distinct paths. USB on D435i and Ethernet on MID-360 describe the devices’ own ports. Internal bridges, per-port speed and end-to-end latency remain unverified."]
    ]
  },
  {
    id: 22,
    targets: ["p05", "c05-kzi99j"],
    scope: "base",
    refs: ["26", "39"],
    title: ["基础版主板的防护与散热", "Base-model mainboard protection and cooling"],
    lines: [
      ["主板装在背部，外部背壳、缓冲泡沫和内层塑料提供三层防护。基础样机有铝翅片和风扇：翅片导热，风扇主动送风。第39页文字把这套组合称为被动散热。", "The back cover, foam and an inner plastic layer protect the rear-mounted board. On the base sample aluminium fins conduct heat and a fan supplies forced airflow. Page 39 calls the combination passive cooling."]
    ]
  },
  {
    id: 23,
    targets: ["p05", "c05-kzi99j", "c03-1kfstux"],
    scope: "edu",
    refs: ["39"],
    title: ["EDU 主控热控", "EDU mainboard cooling"],
    lines: [
      ["图34在 EDU 主控位置标出 VC 均热板。图33是基础样机，两幅未给同负载下的温升或可持续功耗。", "Figure 34 identifies a vapour chamber on the EDU mainboard. Figure 33 shows the base sample; the pair provides no matched-load temperature rise or sustained-power measurements."]
    ]
  },
  {
    id: 24,
    targets: ["p07", "p08"],
    scope: "base",
    refs: ["17", "34", "53"],
    title: ["感知、决策与关节执行", "Sensing, decisions and joint execution"],
    lines: [
      ["报告以强化学习、世界模型、步态规划和平衡避障为运算用途举例。它描述角度或扭矩命令沿 CAN 高低线下发，驱动器作本地闭环。“毫秒级”是作者描述；样机软件、控制频率及全链路时延未实测。", "The report discusses reinforcement learning, world models, gait planning, balance and obstacle avoidance as compute uses. It describes angle or torque commands over CAN H/L and local closed-loop drive control. “Millisecond-level” is the authors’ description; the sample software, loop rate and end-to-end latency were not measured."]
    ]
  },
  {
    id: 25,
    targets: ["p09"],
    scope: "base",
    refs: ["31", "32"],
    title: ["三个不同的惯性测量位置", "Three distinct IMU locations"],
    lines: [
      ["MID-360 和 D435i 各自测量自身运动。两张型号规格表都不能确定 G1 本体 IMU 的料号或采样率。", "MID-360 and D435i each measure their own motion. Their specifications do not establish the body IMU part number or sample rate."]
    ]
  },
  {
    id: 26,
    targets: ["p10", "c10-129g9kk"],
    scope: "base",
    refs: ["25", "G1"],
    title: ["样机电池包和整机续航", "Sample battery pack and robot runtime"],
    lines: [
      ["13 串、额定 46.8 V、9 Ah，约 2.5 kg。按 46.8 V × 9 Ah 得 421.2 Wh（约 0.42 kWh）。中邮给整机续航约 1–2 h，官网约 2 h，速度、负载和温度未对齐。", "13 series groups, 46.8 V nominal, 9 Ah, about 2.5 kg. Multiplication gives 421.2 Wh (about 0.42 kWh). China Post reports about 1–2 h of robot runtime; Unitree lists about 2 h. Speed, load and temperature were not matched."],
      ["报告配套充电器 54 V/5 A。另一份电池手册列 54.6 V/5.5 A、约 1.5 h 充电，对应各自套件。", "The report lists a 54 V/5 A charger. A separate battery manual lists 54.6 V/5.5 A and about 1.5 h charging time for its kit."]
    ]
  },
  {
    id: 27,
    targets: ["p11"],
    scope: "base",
    refs: ["25"],
    title: ["电芯与整包", "Cells and pack"],
    lines: [
      ["13 串说明串联级数。9 Ah、约 2.5 kg 和续航均按整包或整机记录。单芯料号、容量、并联数、化学体系与供货批次仍待核。", "13S counts series groups. The 9 Ah capacity and approximately 2.5 kg mass describe the pack; runtime describes the robot. Cell part number, capacity, parallel count, chemistry and batch remain unverified."]
    ]
  },
  {
    id: 28,
    targets: ["p12", "p20"],
    scope: "base",
    refs: ["12", "17", "38"],
    title: ["配电、降压与末端缓冲", "Distribution, conversion and local buffering"],
    lines: [
      ["报告在躯干列配电与 DC/DC 转换，在手臂和腿部末端供电线上看到电容缓冲，用于抑制电压尖峰。电容值、耐压、纹波、转换效率与原厂均待核。", "The report lists torso power distribution and DC/DC conversion, with capacitive buffering at the arm and leg ends to suppress voltage spikes. Capacitance, voltage rating, ripple, efficiency and manufacturer are unverified."]
    ]
  },
  {
    id: 29,
    targets: ["p14", "c14-wawk3l", "joint"],
    scope: "base",
    refs: ["20", "22"],
    title: ["小腿驱踝关节的齿数", "Gear tooth counts in the lower-leg ankle drive"],
    lines: [
      ["按太阳轮／行星轮／齿圈，一级 18／14／60，二级 16／20／60。中邮给总减速比约 20.58∶1。若两级均固定齿圈、由太阳轮输入，(1＋60/18) × (1＋60/16) ≈ 20.58。", "Sun/planet/ring tooth counts are 18/14/60 for stage one and 16/20/60 for stage two. China Post gives approximately 20.58:1 overall. Fixed rings and sun inputs would give (1 + 60/18) × (1 + 60/16) ≈ 20.58."],
      ["减速比仅对应这台样机的该关节。回差、效率、额定载荷及其他轴位齿比仍待核。", "The ratio applies to this joint in the sample. Backlash, efficiency, rated load and ratios at other axes remain unverified."]
    ]
  },
  {
    id: 30,
    targets: ["p14", "c14-ak3klw"],
    scope: "base",
    refs: ["23"],
    title: ["输出轴承的刻字与几何尺寸", "Output bearing markings and geometry"],
    lines: [
      ["样机轴承刻有 LYBN、CRBT355A、10E4J3。报告识别为洛阳佰纳，列内径 35 mm、薄壁截面 5 mm；其释义段写 CRB355A，少一个 T。", "The sample is marked LYBN, CRBT355A and 10E4J3. China Post identifies the supplier as Luoyang Baina by the LYBN marking and gives a 35 mm bore and 5 mm thin section. Its explanatory text drops the T in CRBT355A."],
      ["作者将后缀解读为精度 10 级、游隙 4 组、保持架 J3，另称标准保持架；在取得同系列目录前保留为作者释义。", "The authors interpret the suffix as precision grade 10, clearance group 4 and J3 cage, also describing a standard cage. The series catalogue is needed to confirm that reading."]
    ]
  },
  {
    id: 31,
    targets: ["p15", "c15-db85oz", "joint"],
    scope: "base",
    refs: ["19", "20", "21"],
    title: ["电机转速与关节总成", "Motor speed and actuator assembly"],
    lines: [
      ["低惯量高速内转子永磁同步电机含定子绕组、磁钢及转子轮毂。报告称电机本体最高转速在 3,000–5,000 rpm 量级；未给轴位和测试条件。减速后的关节输出转速须另测。", "The low-inertia internal-rotor PMSM comprises a wound stator, permanent magnets and a rotor hub. The report estimates 3,000–5,000 rpm at the motor, without an identified axis or test condition. Joint-output speed is a separate measurement."],
      ["小腿驱踝总成集成电机、减速器、编码器、驱动板。拆下的样本约 Ø60 mm、高 70 mm、重 525 g。膝轴最大扭矩与这个驱踝样本的重量不可配算扭矩密度。", "The lower-leg ankle actuator integrates motor, reducer, encoder and driver. The removed sample is about 60 mm in diameter, 70 mm high and 525 g. Its mass cannot be combined with knee-output torque to calculate torque density."]
    ]
  },
  {
    id: 32,
    targets: ["p16", "p17", "c16-zrvavb", "c17-15hmyob"],
    scope: "base",
    refs: ["20", "24", "43"],
    title: ["位置反馈与本地驱动板", "Position feedback and local drive"],
    lines: [
      ["双编码器提供位置与速度反馈，圆形 PCB 运行电机矢量控制（FOC）。该小关节控制板质量 12.8 g。板上标记被遮蔽；芯片、额定电流、角误差、采样率及闭环带宽待核。", "Dual encoders provide position and speed feedback to a round PCB using field-oriented control. The sampled drive board weighs 12.8 g. Markings are masked; chip identity, rated current, angular error, sample rate and bandwidth remain unverified."]
    ]
  },
  {
    id: 33,
    targets: ["p18", "c18-w5gcma"],
    scope: "base",
    refs: ["18", "44", "45", "49"],
    title: ["承力件与覆盖件", "Load-bearing members and covers"],
    lines: [
      ["四肢承力件多见镂空铝合金，躯干覆盖件包含工程塑料（报告列 ABS/PA）与硅胶。图40指认一根钢制小腿连杆，图41示两路输入驱动踝部俯仰与侧倾。齿轮及法兰也可用钢；不能据覆盖件外观确定全部骨架材料。", "Many limb members are hollowed aluminium alloy. The torso covers use engineering plastics (ABS/PA in the report) and silicone. Figure 40 identifies a steel lower-leg link; figure 41 shows two inputs driving ankle pitch and roll. Gears and flanges may also be steel. Covers do not establish the material of the whole frame."]
    ]
  },
  {
    id: 34,
    targets: ["p19", "c19-wue45l"],
    scope: "base",
    refs: ["3", "40", "41", "50"],
    title: ["膝部导热与腰部风扇", "Knee heat spreader and waist fan"],
    lines: [
      ["图35标铜质导热件／VC，热量传到机身结构。图36将离心风机标在腰部；摘要写髋部。保留图中部位，具体轴位仍待核。图47、48复用此前的局部视角。", "Figure 35 labels a copper spreader/VC coupled to the body structure. Figure 36 places a centrifugal fan at the waist, whereas the summary says hip. Exact axis attribution is unresolved. Figures 47–48 repeat earlier views."]
    ]
  },
  {
    id: 35,
    targets: ["p19", "p17", "p10", "c19-wue45l"],
    scope: "base",
    refs: ["42", "50", "54"],
    title: ["热保护与连续作业时间", "Thermal protection and sustained work"],
    lines: [
      ["报告提到主控/BMS 测温、NTC、过温降额限流及风扇联动。器件位置、触发温度、风扇转速、恢复时间与负载曲线未给。作者讨论的连续工作约 1–2 h 缺少统一热试验，不能代替额定持续时间。", "The report describes host/BMS temperature sensing, NTCs, current derating and fan response. Sensor positions, trip temperatures, fan speed, recovery times and load curves are unspecified. Its 1–2 h discussion lacks a controlled thermal endurance test."]
    ]
  },
  {
    id: 36,
    targets: ["p20", "c20-1xkx1ws", "c08-9frkyf"],
    scope: "base",
    refs: ["3", "35", "36", "37"],
    title: ["路径、端子与线束长度", "Routing, terminals and harness length"],
    lines: [
      ["动力线和信号线穿关节中空轴，四肢逐段串接。XT30 传电，CAN H/L 传控制信号。图30标出电池、下肢电机、调试、头部灯带、麦克风、相机和雷达等连接。报告估全身线束不超过 10 m，测量方法未列。", "Power and signal cables pass through hollow shafts and along each limb. XT30 carries power; CAN H/L carries control. Figure 30 marks battery, leg motors, debug, head light strip, microphone, camera and LiDAR connections. The report estimates no more than 10 m of harness without a measurement method."]
    ]
  },
  {
    id: 37,
    targets: ["camera-audio", "audio"],
    scope: "base",
    refs: ["8", "33"],
    title: ["麦克风排列与语音采集", "Microphone geometry and voice input"],
    lines: [
      ["报告称四枚硅麦近线性排列，间距 20 mm，产品图列降噪、回声消除。收音距离和降噪量未给实测。", "The report describes four silicon microphones in a near-linear array at 20 mm spacing. A product diagram lists noise reduction and echo cancellation. Pickup distance and measured suppression are unavailable."]
    ]
  },
  {
    id: 38,
    targets: ["speaker", "audio"],
    scope: "base",
    refs: ["8", "33"],
    title: ["扬声器功率口径", "Speaker power rating"],
    lines: [
      ["原厂列 5 W；中邮称峰值 5 W，图1标立体声。独立声道数、额定连续功率及声压级未实测。", "Unitree lists 5 W; China Post calls it a 5 W peak and labels stereo in figure 1. Channel count, continuous rated power and sound-pressure level lack measurements."]
    ]
  },
  {
    id: 39,
    targets: ["remote", "accessories"],
    scope: "reference",
    refs: ["29"],
    title: ["报告所列带屏遥控器", "Controller illustrated in the report"],
    lines: [
      ["报告列蓝牙连接、传输距离 100 m 以上、续航约 4.5 h，并描述伸缩夹固定手机后用应用作监控屏。图23显示带屏款；机型、显示方式与承担远距传输的通道须按手柄确认。", "The report lists Bluetooth, transmission beyond 100 m and about 4.5 h battery life, and describes a clamped phone running a monitor app. Figure 23 depicts a display-equipped controller. Controller model, display mode and the long-range transport need verification."]
    ]
  },
  {
    id: 40,
    targets: ["joint", "p14", "p15", "c14-wawk3l", "c15-db85oz"],
    scope: "base",
    refs: ["20", "43"],
    title: ["一个 525 g 小关节的称重明细", "Mass breakdown of one 525 g small joint"],
    lines: [
      ["定子 94.3 g（铜线及包胶），转子 42.9 g（磁钢），两项合计 137.2 g；磁钢座另计 16.9 g（铝及塑料轴承）。", "Stator 94.3 g (copper winding and encapsulation) and rotor 42.9 g (magnets) total 137.2 g. The magnet seat is a separate 16.9 g (aluminium and polymer bearing)."],
      ["一级太阳轮 8.0 g；一级行星轮、保持架及二级太阳轮合计 25.3 g；一级齿圈 24.1 g。原表三项均列钢。", "Stage-one sun 8.0 g; stage-one planets, carrier and stage-two sun together 25.3 g; stage-one ring 24.1 g. All three entries are listed as steel."],
      ["二级行星轮、保持架及交叉滚子轴承合计 74.0 g（保持架铝、其余钢），二级齿圈 23.8 g（钢）。五项传动件合计 155.2 g。", "Stage-two planets, carrier and crossed-roller bearing together weigh 74.0 g (aluminium carrier, other parts steel). The steel stage-two ring is 23.8 g. The five transmission entries total 155.2 g."],
      ["PCB 12.8 g；两只钢小轴承合计 11.0 g；铝外壳 79.3 g；两只铝端盖合计 23.7 g；钢输出法兰 50.8 g；其余 38.1 g。逐项合计 525.0 g。", "PCB 12.8 g; two steel bearings 11.0 g together; aluminium housing 79.3 g; two aluminium end caps 23.7 g together; steel output flange 50.8 g; other parts 38.1 g. All entries sum to 525.0 g."]
    ]
  },
  {
    id: 41,
    targets: ["p18", "joint"],
    scope: "base",
    refs: ["11", "43"],
    title: ["关节总重怎样估出来", "How the joint-mass estimate is calculated"],
    lines: [
      ["作者按 14 个小关节各约 525 g、9 个大关节各约 1,100 g（外径约 60／80 mm）估得 17.25 kg，约为 35 kg 整机的 49%。逐轴称重数据未披露。", "The authors use 14 small joints at about 525 g and nine large joints at about 1,100 g (diameters about 60/80 mm) to estimate 17.25 kg, or about 49% of a 35 kg robot. No individual mass for every axis is supplied."],
      ["报告的换材情景假设壳体、端盖减重 30%，钢法兰改用钛合金减重 35%，小关节可能减少约 48.7 g（约 9%）。这是估算，样机仍按所见材料记录。", "The material-substitution scenario assumes 30% savings for the housing and caps and 35% for a titanium replacement flange: about 48.7 g, or 9%, per small joint. This is a scenario, not the sampled construction."]
    ]
  },
  {
    "id": 42,
    "targets": [
      "p13",
      "c13-1y3x0nj"
    ],
    "scope": "reference",
    "refs": [
      "10",
      "15"
    ],
    "title": [
      "供应证据：公司采购的统计范围",
      "Supply evidence: company-level purchase scope"
    ],
    "lines": [
      [
        "报告转引 2025 年前三季度因时整手采购 1,210 只、约 1,720 万元，占同期宇树灵巧手外购金额约 96%。该统计覆盖公司采购，缺少与本台 G1、具体料号和交付批次的逐单对应。",
        "The report cites 1,210 Inspire hands purchased for approximately RMB 17.2 million in the first nine months of 2025, around 96% of Unitree’s spending on externally purchased dexterous hands during that period. The company-wide figures do not tie individual orders to this G1, a specific SKU or delivery batch."
      ],
      [
        "第15页另提睿尔曼，具体手型和技术参数尚待对应。",
        "Page 15 also names RealMan; its hand SKU and technical specifications remain unconfirmed."
      ]
    ]
  },
  {
    "id": 43,
    "targets": [
      "p14",
      "c14-wawk3l"
    ],
    "scope": "reference",
    "refs": [
      "15",
      "22"
    ],
    "title": [
      "供应证据：样机齿轮的制造商",
      "Supply evidence: manufacturer of the sampled gears"
    ],
    "lines": [
      [
        "报告提及美湖的量产进展。该样机齿轮缺少对应的厂标、料号或采购记录。",
        "The report discusses Meihu’s production progress. A maker’s mark, part number or purchase record linking these gears to the sample is unavailable."
      ]
    ]
  },
  {
    "id": 44,
    "targets": [
      "d430"
    ],
    "scope": "base",
    "refs": [
      "32",
      "DS_RS"
    ],
    "title": [
      "D430 提供双目深度图像",
      "D430 stereo depth imaging"
    ],
    "lines": [
      [
        "D430 的左右红外相机采集双目图像，D4 处理视差并计算深度。图26列出的分辨率、帧率与测距模式按完整 D435i 读取。",
        "The left and right infrared imagers in the D430 capture stereo images. D4 processes disparity to estimate depth. The resolution, frame rate and ranging modes in Figure 26 are reported for the complete D435i."
      ]
    ]
  },
  {
    "id": 45,
    "targets": [
      "imu",
      "c09-1bp7ccy"
    ],
    "scope": "base",
    "refs": [
      "31",
      "32",
      "DS_RS"
    ],
    "title": [
      "相机、雷达和机身各自测什么",
      "Camera, LiDAR and body motion"
    ],
    "lines": [
      [
        "D435i 的六轴 IMU 测量相机运动；MID-360 的 IMU 测量雷达运动。本体 IMU 的原厂、采样率仍待独立证据。",
        "The six-axis IMU in the D435i measures camera motion. The MID-360 IMU measures LiDAR motion. The body IMU manufacturer and sample rate require separate evidence."
      ]
    ]
  }
];

const G1ResearchSpecs = (() => {
  const dictionary = window.ATLAS_EN;
  const sources = window.ATLAS_DATA.sources;
  const report = 'https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf';
  const base = 'G1 基础版';
  const dex = 'G1 EDU（Dex3-1）';
  const inspire = 'G1 EDU（因时手）';
  const edu = ['G1 EDU（无手）', inspire, dex, "G1 EDU（强脑 Revo 2）"];
  const editions = {base:[base], both:[base,...edu], edu, dex:[dex], inspire:[inspire], revo:["G1 EDU（强脑 Revo 2）"], reference:[]};
  function remember(pair) {
    dictionary[pair[0]] = pair[1];
    return pair[0];
  }
  const extra = [
    ['RSD435','D435i 原厂产品规格','D435i manufacturer specifications','RealSense','https://www.realsenseai.com/products/depth-camera-d435i/'],
    ['NX16','Orin NX 16 GB 原厂架构与性能','Orin NX 16 GB architecture and performance','NVIDIA','https://developer.nvidia.com/blog/boost-edge-ai-performance-with-the-new-nvidia-jetson-orin-nx-16gb/']
  ];
  for (const [id,zh,en,publisher,url] of extra)
    sources[id]={title:remember([zh,en]),publisher,url,type:'产品资料'};
  function sourceId(ref) {
    if (!/^\d+$/.test(ref)) return ref;
    const id='CPG1P'+ref;
    sources[id] ??= {title:remember(['中邮拆解 · 第'+ref+'页','China Post teardown · p. '+ref]),publisher:'中邮证券研究所',
      date:'2026-03-30',locator:'p. '+ref,url:report+'#page='+ref,type:'证券研究报告'};
    return id;
  }
  const sourceIds=new Set();
  for (const g of g1ResearchGroups) {
    remember(g.title);
    g.lines.forEach(remember);
    g.refs=g.refs.map(sourceId);
    g.refs.forEach(id=>sourceIds.add(id));
  }
  function details(m,id,cfg) {
    if(m!=='g1')return '';
    return g1ResearchGroups.filter(g=>g.targets.includes(id)&&(!cfg||editions[g.scope].includes(cfg))).map(g=>
      '<details class="g1-spec-group" data-cap-open="g1-'+g.id+'"><summary>'+esc(g.title[0])+'</summary>'+
      g.lines.map(pair=>'<p>'+esc(pair[0])+'</p>').join('')+'<div class="refs">'+sourceLinks(g.refs)+'</div></details>'
    ).join('');
  }
  const compareGuides={
    '01':['测距按目标反射率和光照比较。雷达本体视场与装机后的无遮挡范围分开读。','Compare range at matched target reflectivity and illumination. Installed coverage also depends on obstructions.'],
    '10':['电池能量用 Wh；续航还取决于负载、速度和温度。整机换电时间单独比较。','Compare pack energy in Wh. Runtime also depends on payload, speed and temperature. Compare swap time separately.'],
    '13':['单手分别比较主动轴数、主动抓持质量（kg）、抓取力（N）与指尖被动载荷（kg）；手臂的负载另见 18。','Compare active axes, grasped mass (kg), grip force (N) and passive fingertip load (kg) separately. See 18 for arm payload.']
  };
  Object.values(compareGuides).forEach(remember);
  const labels=[
    ['自由度计数口径','How degrees of freedom are counted'],['身体（含腕，不含手指）','Body including wrists, excluding fingers'],
    ['含所列手部的合计','Total including listed hands'],['G1 基础版 · 固定手','G1 base · fixed hands'],['G1 EDU · 按配置','G1 EDU · by configuration'],
    ['23 或 29（报告躯体套餐）','23 or 29 (listed body packages)'],['23–43；43 对应 29＋两只七轴手','23–43; 43 = 29 plus two seven-axis hands'],
    ['旗舰焕新版 31 主动轴，手指计入范围待核','Refreshed flagship: 31 active axes; finger scope unverified'],
    ['缺同口径计数','Comparable count unverified'],['看各部位与配置','Body and configuration details'],
    ['基础版 · 23 个自由度 · 单臂最大约 2 kg','Base · 23 DoF · up to about 2 kg per arm'],
    ['此配置缺少独立测量值，相关资料见下。','Separate measurements for this configuration are unavailable. Supporting information follows.'],['证券研究报告','Securities research report'],['中邮证券研究所','China Post Securities Research Institute'],['产品资料','Product documentation']
  ];
  labels.push(['23 或 29（无主动手）','23 or 29 (no active hands)'],
    ['两只七轴手：37 或 43（按躯体推导）','Two seven-axis hands: 37 or 43 (derived by body package)'],
    ['报告旗舰 C／D：29＋2×6＝41（推导）','Report flagship C/D: 29 + 2×6 = 41 (derived)']);
  labels.forEach(remember);
  function comparison(m,p,cfg){
    if(model[m].family!=='human')return '';
    if(compareGuides[p])return '<p class="cap-gap">'+esc(compareGuides[p][0])+'</p>';
    if(p!=='18')return '';
    const records=[];
    if(m!=='g1'||!cfg||cfg===base) records.push([labels[3][0],'23','23']);
    if(m!=='g1'||!cfg||edu.includes(cfg)) {
      let total=labels[6][0];
      if(m==='g1' && cfg){
        if(cfg===edu[0]) total='23 或 29（无主动手）';
        if(cfg===dex) total='两只七轴手：37 或 43（按躯体推导）';
        if(cfg===inspire) total='报告旗舰 C／D：29＋2×6＝41（推导）';
      }
      records.push([labels[4][0],m==='g1'&&cfg===inspire?'29':labels[5][0],total]);
    }
    records.push([model.x2.name+' · '+labels[7][0],labels[8][0],labels[8][0]],[model.s2.name,labels[8][0],labels[8][0]]);
    return '<details class="cap-fit" data-cap-open="dof-comparison"><summary>'+labels[0][0]+'</summary><table class="g1-dof-table"><thead><tr><th>机型及配置</th><th>'+labels[1][0]+'</th><th>'+labels[2][0]+'</th></tr></thead><tbody>'+
      records.map(([name,body,total])=>'<tr><th scope="row">'+esc(name)+'</th><td>'+esc(body)+'</td><td>'+esc(total)+'</td></tr>').join('')+'</tbody></table><div class="refs">'+sourceLinks(['G1','CPG1P9','XT','SI','S2_V1PC'])+'</div></details>';
  }
  return {details,comparison,sourceIds:[...sourceIds]};
})();

