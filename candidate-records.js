const reviewedParts = {
  "x2": {
    "01": {
      "scope": [
        "两款旗舰原装；EDU 标配另列",
        "Both flagships"
      ],
      "claim": [
        "胸前雷达为速腾聚创 E1R，原厂机型手册给出 940 nm、水平 120°、垂直 90°。EDU 出厂表不配雷达，支持后装只代表可扩展。",
        "RoboSense E1R in the chest: 940 nm, with a 120° horizontal and 90° vertical field. The EDU factory list omits lidar; the robot supports retrofits."
      ],
      "gap": [
        "要写某台 EDU 的雷达型号，需要该台加装清单或头胸实物照。",
        "An EDU order or installation photograph is needed to identify its fitted lidar."
      ],
      "refs": [
        "XS",
        "XT"
      ]
    },
    "02": {
      "scope": [
        "两款旗舰；EDU 出厂无相机",
        "Both flagships; factory EDU"
      ],
      "claim": [
        "RGB-D 为奥比中光 Gemini 335。森云前视双目为 SDS23NNS1，交互相机为 SM5M12NJ，后视为 SM3S23NS。深度与彩色的最高分辨率和帧率应分别列示。艾为触摸芯片属于头部交互。",
        "Orbbec Gemini 335 supplies depth. Senyun supplies the SDS23NNS1 front stereo pair, SM5M12NJ interaction camera and SM3S23NS rear camera. Depth and color modes have separate limits. The head touch controller belongs to interaction."
      ],
      "gap": [
        "实际采集模式、传感器硅片及购销渠道还缺板号或成交链。",
        "Sensor dies, the selected capture modes and purchasing channels need board markings or transaction records."
      ],
      "refs": [
        "XS",
        "X2_ORBBEC"
      ]
    },
    "03": {
      "scope": [
        "Ultra、旗舰焕新与 EDU",
        "Ultra, refreshed flagship and EDU"
      ],
      "claim": [
        "两款旗舰均有 PC1、PC2、PC3，PC2 为 Jetson Orin NX 16 GB，手册列 157 TOPS。EDU 原装只有 RK3588 运控机。基础板表同时列 RK3588S 与 RK3588；逐批板卡归属应保留资料版次。",
        "Both flagships have PC1, PC2 and PC3. The PC2 Jetson Orin NX 16 GB is listed at 157 TOPS. EDU ships with an RK3588 motion computer. Board tables list RK3588 and RK3588S; board revisions matter."
      ],
      "gap": [
        "缺焕新版 PC1/PC3 同批实板丝印及板卡代工记录；157 TOPS 也缺整机实测工况。",
        "Batch-specific PC1 and PC3 markings, contract manufacturing records and measured AI throughput remain open."
      ],
      "refs": [
        "XC",
        "XT",
        "X2_BROCHURE"
      ]
    },
    "04": {
      "scope": [
        "各版本外接口",
        "External ports by edition"
      ],
      "claim": [
        "焕新版三个 USB-C，其中两个接 Orin，一个接 RK3588；上一旗舰为两个 A 加两个 C；EDU 只有一个 C。两款旗舰各有两个千兆网口，EDU 一个。",
        "The refreshed flagship has three USB-C ports: two on Orin and one on RK3588. Ultra has two USB-A and two USB-C; EDU has one USB-C. The flagships have two gigabit Ethernet ports each; EDU has one."
      ],
      "gap": [
        "桥片、接口板型号及制造商仍缺正反面照片。",
        "Port-board maker and bridge ICs require photographs of both board faces."
      ],
      "refs": [
        "XT",
        "X2_DEBUG",
        "X2_EXT"
      ]
    },
    "05": {
      "scope": [
        "AimDK 对应电源管理固件；Orin 分路适用装有 Orin 的配置",
        "AimDK power-management firmware"
      ],
      "claim": [
        "可读风扇转速、风扇电压及 PMU 温度，手册列 PMU 状态以 1 Hz 上报。由此能做状态监测；风扇与处理器的一一对应关系待核。",
        "The PMU reports fan speed, fan voltage and PMU temperature at 1 Hz. Orin readings apply only when that computer is fitted. Individual fan-to-processor assignments remain open."
      ],
      "gap": [
        "缺风道图、风扇标签、额定风量和相同负载下的温升曲线。",
        "Airflow path, fan label, rated flow and thermal rise at matched loads."
      ],
      "refs": [
        "X2_PMU",
        "XC"
      ]
    },
    "06": {
      "scope": [
        "Ultra 与焕新版内置 PC2",
        "Flagship PC2"
      ],
      "claim": [
        "开发机列 512 GB 持久存储和 16 GB 运行内存。EDU 无内置 PC2，故此处 512 GB 不适用于 EDU。",
        "The development computer lists 512 GB storage and 16 GB working memory. EDU has no built-in PC2."
      ],
      "gap": [
        "介质型号、接口、颗粒品牌与 PC1 自身存储容量均待板卡资料。",
        "Storage interface, flash maker and the separate capacity of PC1 require board evidence."
      ],
      "refs": [
        "XC"
      ]
    },
    "07": {
      "scope": [
        "Ultra 与焕新版；EDU 仅 PC1",
        "Both flagships; EDU PC1"
      ],
      "claim": [
        "PC1 承担运控，PC3 承担交互，PC2 面向二次开发。EDU 即便外接开发主机，本机原配运控仍按 PC1 记录。",
        "PC1 handles motion, PC3 handles interaction, and PC2 supports development. EDU retains PC1 for motion when an external development host is used."
      ],
      "gap": [
        "旧平台 Xyber 的设计分工与现售三台主机的具体板号需逐代对应。",
        "Board references connecting earlier Xyber hardware to particular production generations."
      ],
      "refs": [
        "XC",
        "XT"
      ]
    },
    "08": {
      "scope": [
        "AimDK 诊断及关节接口适用版本",
        "AimDK joint and diagnostic interfaces"
      ],
      "claim": [
        "诊断文档分列上下肢域控以及 EtherCAT、CAN 链路异常；软件端还能取得关节反馈。把这些写成接口能力，实际逐轴总线拓扑仍留空。",
        "Documentation distinguishes upper- and lower-limb domain controllers, EtherCAT and CAN faults. The API also reports joint feedback. The per-axis wiring topology remains open."
      ],
      "gap": [
        "缺线网图、每段速率、收发器丝印和域控板交付方。",
        "Bus wiring, segment rates, transceiver labels and board suppliers."
      ],
      "refs": [
        "X2_DIAG",
        "X2_JOINT"
      ]
    },
    "09": {
      "scope": [
        "手册所列独立惯导；EDU 需单核",
        "Documented standalone IMUs"
      ],
      "claim": [
        "胸、胯各一只原极 FSS-IMU16460-DM，六轴，最高可配置至 1 kHz。传感器章节另列 EDU 外部感知裁剪，未逐项说明 EDU 的本体运控惯导，避免推定 EDU 的型号或数量。",
        "The chest and pelvis each use a six-axis Forsense FSS-IMU16460-DM configurable up to 1 kHz. EDU sensor omissions do not identify its internal motion IMU."
      ],
      "gap": [
        "缺 EDU 机内惯导清单、量程档位和现用上报频率。",
        "EDU inventory, configured ranges and actual reporting rates."
      ],
      "refs": [
        "XS",
        "R118"
      ]
    },
    "10": {
      "scope": [
        "旗舰焕新版与 EDU；区分资料版本",
        "Refreshed flagship and EDU"
      ],
      "claim": [
        "AimDK 列约 421 Wh、0.5 m/s 连走约 2 h；2026 年 10 月产品册参数表对应两列均为 500 Wh。两组值并列，续航保留各自测试条件。",
        "AimDK gives about 421 Wh and about two hours walking at 0.5 m/s. The October 2026 brochure lists 500 Wh in both columns. The publications do not establish the changeover batch."
      ],
      "gap": [
        "缺批次、包号、铭牌电压与 Ah，暂无法确定升级日期或按版选定容量。",
        "Pack number, voltage, Ah and delivery dates."
      ],
      "refs": [
        "XT",
        "X2_BROCHURE"
      ]
    },
    "11": {
      "scope": [
        "AimDK 电池管理接口",
        "AimDK battery interface"
      ],
      "claim": [
        "固件区分单体过压、欠压和最大压差；厂家字符串指向 BMS。可以确认具备单体状态监控，不能据此点名电芯厂。",
        "Firmware reports cell overvoltage, undervoltage and maximum voltage difference. The manufacturer field identifies the BMS; the cell maker remains open."
      ],
      "gap": [
        "需要电芯丝印、串并联图以及电池包与机型版本的对应表。",
        "Cell markings, series/parallel layout and edition-to-pack mapping."
      ],
      "refs": [
        "X2_PMU"
      ]
    },
    "12": {
      "scope": [
        "两款旗舰及 EDU 接口；监控字段按实际配置",
        "Flagship and EDU power ports"
      ],
      "claim": [
        "外部 12 V/3 A 与 48 V/5 A 为电源输出；PMU 分别上报总线、计算机和头部支路。对外电源额定值与内部功耗分开。",
        "External power outputs are 12 V/3 A and 48 V/5 A. PMU telemetry covers the bus, computers and head branches separately."
      ],
      "gap": [
        "缺 DC/DC 器件、板厂及各口同时满载条件。",
        "DC/DC parts, board supplier and capacity under simultaneous full load."
      ],
      "refs": [
        "X2_EXT",
        "XT",
        "X2_PMU"
      ]
    },
    "13": {
      "scope": [
        "焕新版选配；EDU 按套装填写",
        "Optional end effectors"
      ],
      "claim": [
        "支持 OmniHand 灵动款、灵动触觉款及 OmniPicker。控制接口分别列灵巧手 10 个主动轴、夹爪 1 轴。不同末端会改变整机自由度和抓取能力。",
        "OmniHand, its tactile variant and OmniPicker are supported. The control interface exposes ten active hand axes or one gripper axis. Installed tooling changes grasp capability and total DoF."
      ],
      "gap": [
        "需要订单注明左右手、具体手型和触觉款，手部零件价另核。",
        "Orders identifying side, hand and tactile option; component procurement prices."
      ],
      "refs": [
        "X2_END",
        "X2_HANDSPEC",
        "X2_BROCHURE"
      ]
    },
    "14": {
      "scope": [
        "旗舰焕新版结构；供应线索为集团",
        "Refreshed flagship; group purchasing"
      ],
      "claim": [
        "产品规格披露交叉滚子轴承。纽氏达特招股书列智元采购精密行星减速器；范围止于客户层级。",
        "Product specifications list crossed roller bearings. A gearbox supplier's prospectus identifies AGIBOT as a precision planetary gearbox customer; the X2 delivery chain remains open."
      ],
      "gap": [
        "缺具体轴位、减速比、轴承牌号及 X2 对应出货。",
        "Specific axis, ratio, bearing number and X2 shipment records."
      ],
      "refs": [
        "XJ",
        "GEAR25"
      ]
    },
    "15": {
      "scope": [
        "旗舰焕新版的膝轴",
        "Refreshed flagship knee"
      ],
      "claim": [
        "产品页列低惯量内转子永磁同步电机，膝关节峰值 120 N·m。按关节输出记录，其他轴及持续扭矩单列待核。",
        "AGIBOT lists a low-inertia inner-rotor permanent-magnet synchronous motor and a peak knee-joint output of 120 N·m. Other axes and continuous torque are separate."
      ],
      "gap": [
        "缺裸电机常数、减速比、持续出力曲线及绕组制造商。",
        "Motor constants, reduction ratio, continuous torque curve and winding supplier."
      ],
      "refs": [
        "XJ",
        "XT"
      ]
    },
    "16": {
      "scope": [
        "旗舰焕新版",
        "Refreshed flagship"
      ],
      "claim": [
        "产品页列双编码器；诊断资料区分高低两路角度异常。可说明双反馈结构，现有材料不足以分配每轴芯片用量。",
        "The product page lists dual encoders. Diagnostic codes distinguish the two angle channels. IC count by axis remains open."
      ],
      "gap": [
        "需输入、输出端剖面，码盘、芯片、位数与精度。",
        "Encoder location, discs, ICs, resolution and accuracy."
      ],
      "refs": [
        "XJ",
        "X2_DIAG"
      ]
    },
    "17": {
      "scope": [
        "AimDK 关节驱动与诊断",
        "AimDK drive and diagnostics"
      ],
      "claim": [
        "关节指令与反馈资料支持驱动控制功能，诊断码区分相电流、驱动与控制芯片过温。可以分别解释故障对象。",
        "Joint commands and feedback document drive control. Diagnostics distinguish phase-current faults and overtemperature of drive and control chips."
      ],
      "gap": [
        "需驱动板照片、控制 IC、功率级料号和额定电流。",
        "Board photographs, controller and power-stage part numbers, and rated current."
      ],
      "refs": [
        "X2_DIAG",
        "X2_JOINT"
      ]
    },
    "18": {
      "scope": [
        "Ultra／焕新／EDU",
        "Ultra, refreshed flagship, EDU"
      ],
      "claim": [
        "AimDK 主动自由度依次为 30、31、29，颈部分别为 1、2、0。焕新机身 31 个主动自由度按未计选装手表述。蓝思披露为灵犀系列提供整机制造及核心模组服务。",
        "AimDK lists 30, 31 and 29 active DoF, including one, two and zero neck axes. The refreshed body's 31 exclude optional hands. Lens Technology reports assembly and module services for the Lingxi family."
      ],
      "gap": [
        "缺这一交付批次的胸架、机壳加工商；EDU 重量另见两版文件差异。",
        "Batch-specific chest-frame and shell makers. EDU weight also differs between publications."
      ],
      "refs": [
        "XT",
        "XJ",
        "X2_LENS"
      ]
    },
    "19": {
      "scope": [
        "有相应诊断项的 X2",
        "X2 with the documented diagnostics"
      ],
      "claim": [
        "大腿电机风扇转速异常有专门告警，与计算舱风扇监控分属不同部位。AimDK 的 −10 至 40℃ 是整机环境条件。",
        "A dedicated fault monitors thigh motor fan speed. Compute-compartment fans are separate. The −10 to 40°C specification concerns ambient operating conditions."
      ],
      "gap": [
        "缺各腿风扇规格、驱动温度保护阈值及负载条件。",
        "Leg fan ratings, drive protection thresholds and test load."
      ],
      "refs": [
        "X2_DIAG",
        "XT",
        "X2_PMU"
      ]
    },
    "20": {
      "scope": [
        "焕新版关节；三版本外设口",
        "Refreshed flagship joints; external sockets"
      ],
      "claim": [
        "产品页列关节中空走线。二开接口表把 12 V 和 48 V 两个电源口均列作 XT30UPB-F；可用料号认连接器系列。",
        "Joint wiring passes through the hollow joint. The development interface list identifies both 12 V and 48 V sockets as XT30UPB-F."
      ],
      "gap": [
        "要认定线束成品厂或这批插座的交易方，需线束标签或采购凭证。",
        "Harness labels or purchasing records identifying the supplier of the assembly and the sockets."
      ],
      "refs": [
        "XJ",
        "X2_EXT",
        "AMXT"
      ]
    }
  },
  "go2": {
    "01": {
      "scope": [
        "官网现行 AIR、PRO、X、EDU；外挂另列",
        "Current AIR, PRO, X and EDU; add-ons separate"
      ],
      "claim": [
        "四个版本均列宇树自研 L2，覆盖 360°×96°，最近探测 0.05 m。附件目录另列 MID-360；首轮问询第135页说明部分客户加装外购雷达。",
        "All four editions list the Unitree L2: 360° × 96° coverage and 0.05 m minimum range. The accessory list includes MID-360; Unitree's inquiry response documents purchased add-on lidars for some customers."
      ],
      "gap": [
        "早期批次 L1/L2 替换日期及每台外挂交易凭证待核。",
        "Earlier L1/L2 changeover dates and evidence of individual add-on installations."
      ],
      "refs": [
        "GO",
        "UT_GOACC",
        "U2",
        "C3_LIDAR"
      ]
    },
    "02": {
      "scope": [
        "四版本前置相机；EDU 深度附件",
        "Four front cameras by edition; EDU accessories"
      ],
      "claim": [
        "官网各版列高清广角相机；附件目录点名 D435i 深度相机。EDU 订单、研究用样机要查附件清单再认定具体安装型号。",
        "Each edition lists a wide-angle HD front camera. D435i appears in the accessory catalogue. EDU orders and research machines need installation-specific records."
      ],
      "gap": [
        "前置相机模组厂、CMOS 与 EDU 同批实装记录待核。",
        "Stock camera module maker and CMOS sensor; matching EDU delivery record."
      ],
      "refs": [
        "GO",
        "UT_GOACC",
        "UT_HC"
      ]
    },
    "03": {
      "scope": [
        "充电头网拆解样机；EDU 扩展另列",
        "Teardown sample; EDU compute options separate"
      ],
      "claim": [
        "核心板为瑞芯微 RK3588S，两颗佰维 BWMZCX32H2A-32G-X 各 4 GB，合计 8 GB。板上持久存储另见 06。扩展机 AI 算力单列。",
        "The core board carries an RK3588S and two 4 GB BIWIN BWMZCX32H2A-32G-X packages, 8 GB in total. Persistent storage is under 06; optional AI computing is separate."
      ],
      "gap": [
        "原文未给足以外推全部机型的批次表；板厂和核心板采购渠道待核。",
        "Sample revision, board maker and direct procurement channel."
      ],
      "refs": [
        "GOT",
        "GO"
      ]
    },
    "04": {
      "scope": [
        "充电头网实拆的无线及蜂窝配置",
        "Teardown sample with Wi-Fi and cellular"
      ],
      "claim": [
        "必联 BL-M8552BU1 负责无线局域网及蓝牙，移远 EC20CEFILG-MINIPCIE-C 内含高通 MDM9607。分别挂在 Wi-Fi 与 4G 模组下。",
        "LB-LINK BL-M8552BU1 provides WLAN and Bluetooth. The Quectel EC20CEFILG-MINIPCIE-C contains Qualcomm's MDM9607. The chips belong under their respective modules."
      ],
      "gap": [
        "查各版何时有蜂窝模组、物联网卡及底板供方；芯片能力与实际图传速率分开。",
        "Cellular availability by batch, carrier SIM, baseboard supplier and measured link rate."
      ],
      "refs": [
        "GOT",
        "GO"
      ]
    },
    "05": {
      "scope": [
        "拆解样机计算舱",
        "Compute bay of the teardown sample"
      ],
      "claim": [
        "拆机显示核心板的热管散热器、导热垫及风扇。对象是计算板，关节热管归 19，不能作为两个位置共用同一件的证明。",
        "The board has a heat-pipe cooler, thermal pad and fan. Joint heat pipes appear under 19. These are distinct cooling paths."
      ],
      "gap": [
        "缺风扇标称流量、热源热阻、转速策略和供应商。",
        "Fan flow, thermal resistance, speed control and supplier."
      ],
      "refs": [
        "GOT",
        "GOJ"
      ]
    },
    "06": {
      "scope": [
        "同一拆解样机核心板",
        "Same sample core board"
      ],
      "claim": [
        "识别到佰维 BWCTAKJ11X64G，64 GB eMMC。它与 03 的 8 GB 运行内存承担不同功能，也不是 G1 的江波龙闪存。",
        "BIWIN BWCTAKJ11X64G is a 64 GB eMMC. Working DRAM is under 03. The G1 sample used a different flash supplier."
      ],
      "gap": [
        "缺其他版本及批次同位置丝印、耐久指标与实测吞吐。",
        "Same-position markings on other editions, endurance and measured throughput."
      ],
      "refs": [
        "GOT"
      ]
    },
    "07": {
      "scope": [
        "Go2 系列研发口径；EDU 二开",
        "Go2 development disclosure; EDU development"
      ],
      "claim": [
        "宇树披露以外购核心板集成自研运控系统。Go2 实拆确认有核心板，资料未把特定芯片与每条步态控制任务逐一绑定。",
        "Unitree buys core boards and integrates its own motion-control system. The sample contains a core board; chip-level allocation of individual gait tasks is not disclosed."
      ],
      "gap": [
        "缺本机控制任务分配图、运控板物料号与采购方。另见 P08 第132页。",
        "Control-task mapping, board part number and contracting entity."
      ],
      "refs": [
        "GOT",
        "UQ",
        "GO"
      ]
    },
    "08": {
      "scope": [
        "对外开放的开发接口；拆机见关节板",
        "SDK interface and sample drive board"
      ],
      "claim": [
        "SDK 区分下发电机命令及读取低层状态。命令、位置、速度与力矩相关字段可描述软件接口；电机内部总线、驱动环路另核。",
        "The SDK distinguishes motor commands from low-level state. Position, velocity and torque fields document the interface. Internal motor bus and control loop remain open."
      ],
      "gap": [
        "缺机内通信介质、收发器型号及各版本权限清单。",
        "Internal physical bus, transceivers and access rights by edition."
      ],
      "refs": [
        "R314",
        "UT_GOSDK",
        "R306"
      ]
    },
    "09": {
      "scope": [
        "SDK 对应的 Go2 开发机",
        "Go2 with documented SDK"
      ],
      "claim": [
        "低层状态结构含机体 IMU 状态。可按姿态、角速度及加速度解释读数；公司 IMU 研发分工需引用问询，芯片供应商尚缺实物。",
        "Low-level state includes body IMU readings for orientation, angular rate and acceleration. Company-level design disclosures do not identify the silicon in this unit."
      ],
      "gap": [
        "需要同机 IMU 丝印、轴向、量程、器件采样及滤波设置。",
        "Device markings, axes, range, sampling and filter settings."
      ],
      "refs": [
        "UT_GOSDK",
        "UQ"
      ]
    },
    "10": {
      "scope": [
        "AIR／PRO／X 标配与 EDU 长续航包",
        "Standard packs on AIR, PRO and X; long-life EDU"
      ],
      "claim": [
        "官网配置表前三款 8 Ah、EDU 15 Ah。电池手册分别列 29.6 V×8 Ah＝236.8 Wh、28.8 V×15 Ah＝432 Wh。官网把约 2–4 h 标为长续航包测试。 标准包 BT2-05 的替换价为 500 美元，长续航包 BT2-06 为 700 美元。报价记录为 2026-12-06，属于整包零售。",
        "The first three editions list 8 Ah; EDU lists 15 Ah. Pack ratings give 29.6 V × 8 Ah = 236.8 Wh and 28.8 V × 15 Ah = 432 Wh. About 2–4 h refers to the long-life pack. BT2-05 and BT2-06 retail replacements were listed at USD 500 and 700 on 6 Dec 2026."
      ],
      "gap": [
        "缺同负载同速度的两包对照。P03 第104页及 P22 第14页的空载时长另列，不能混算。",
        "Matched-load, matched-speed pack tests; the filing and broker's no-load figures use different conditions."
      ],
      "refs": [
        "GO",
        "GOBMAN",
        "UT_GBAT",
        "C3_PACK"
      ]
    },
    "11": {
      "scope": [
        "两种容量的电池包",
        "Both battery capacities"
      ],
      "claim": [
        "蔚蓝锂芯披露给宇树供货，发行人也披露电芯采购；两种电池包的实装单体仍需分别确认。按包确认能量后，单体价格不可再叠加。",
        "Azure reports supplying Unitree, and Unitree discloses cell purchasing. The cells fitted to each pack still require identification. The cells are included in the complete pack."
      ],
      "gap": [
        "需两种包分别拆解或取得电芯认证型号与出货批次。",
        "Independent pack teardowns or certified cell model and delivery batch."
      ],
      "refs": [
        "XCELL",
        "UT_CEL",
        "GOBMAN"
      ]
    },
    "12": {
      "scope": [
        "充电头网样机的核心板；整机系统另列",
        "Teardown core board; main distribution separate"
      ],
      "claim": [
        "核心板电源管理 IC 为瑞芯微 RK806-1。同一拆解有打磨丝印的电源器件，仅可证其位置。整机配电板供方另核。",
        "The core-board PMIC is Rockchip RK806-1. Other power components have obscured markings. The main distribution board supplier remains open."
      ],
      "gap": [
        "缺 PDU 线路图、保护器件和各电源支路持续电流。",
        "PDU schematic, protection parts and branch current ratings."
      ],
      "refs": [
        "GOT",
        "UQ"
      ]
    },
    "13": {
      "scope": [
        "四足标准配置；背载附件单列",
        "Standard quadruped; payload attachments separate"
      ],
      "claim": [
        "标准本体由四腿着地，无标配灵巧手。研究团队后加的机械臂、夹爪及其末端能力随具体附件列示。",
        "Stock Go2 stands on four feet and has no dexterous hand. Arms and grippers on research platforms belong to the fitted attachment."
      ],
      "gap": [
        "如需呈现某只机械臂，需具体装机、末端重量及安装后载荷条件。",
        "Installed arm identity, tool weight and payload after installation."
      ],
      "refs": [
        "GO",
        "UT_HC",
        "UT_GOACC"
      ]
    },
    "14": {
      "scope": [
        "Simplexity 拆开的单个执行器",
        "One actuator opened by Simplexity"
      ],
      "claim": [
        "太阳轮 9 齿、行星轮各 19 齿，作者推导内齿圈 47 齿，计算减速比 1＋47/9≈6.22。滚动轴承见拆解。区分实数齿与推导值。",
        "Nine sun teeth and 19 per planet were counted. The author inferred 47 ring teeth and a ratio of 1 + 47/9 ≈ 6.22. Rolling bearings are visible."
      ],
      "gap": [
        "需要对应轴位和料号才能推广；齿轮、轴承原厂与价均待核。",
        "Axis and part number, original gear and bearing vendors, and procurement prices."
      ],
      "refs": [
        "R306",
        "GOJ"
      ]
    },
    "15": {
      "scope": [
        "四版标准腿；电磁结构来自拆件",
        "Standard legs; sample electromagnetic design"
      ],
      "claim": [
        "官网每台列 12 个关节电机。Simplexity 样件为外转子、36 槽 42 极。官网部分配置列约 45 N·m 最大关节扭矩，属于关节输出。",
        "All editions list twelve joint motors. One opened sample has an outer rotor, 36 slots and 42 poles. The roughly 45 N·m maximum on specified editions is joint output."
      ],
      "gap": [
        "其他轴绕组是否相同、持续裸轴转矩及绕线供应商待核。",
        "Winding consistency across axes, continuous shaft torque and winding supplier."
      ],
      "refs": [
        "GO",
        "R306"
      ]
    },
    "16": {
      "scope": [
        "Simplexity 单个关节",
        "One actuator opened by Simplexity"
      ],
      "claim": [
        "拆解者对后轴径向充磁磁环做磁性检查，并结合正对磁环的 IC 判断绝对磁编码反馈。可写出识别方法与安装位置。",
        "A magnetic inspection identified a radially magnetized ring at the rear shaft. Together with the opposing IC this supports absolute magnetic position feedback."
      ],
      "gap": [
        "缺 IC 丝印、位数、零位标定及轴端绝对精度。",
        "IC marking, resolution, zero calibration and absolute accuracy."
      ],
      "refs": [
        "R306"
      ]
    },
    "17": {
      "scope": [
        "Simplexity 样件及发行人研发分工",
        "Actuator sample and issuer disclosure"
      ],
      "claim": [
        "本地驱动板可见六颗功率 MOSFET，排列符合三相桥，功率管上方有导热垫。软件与硬件设计按问询分工列示。",
        "Six power MOSFETs on the local drive board are arranged as a three-phase bridge. A thermal pad covers the power devices. The inquiry response addresses design responsibilities."
      ],
      "gap": [
        "缺功率管和栅极驱动料号、允许电流与贴片厂。",
        "MOSFET and gate-driver part numbers, allowable current and board assembly provider."
      ],
      "refs": [
        "R306",
        "UQ"
      ]
    },
    "18": {
      "scope": [
        "四版机身；拆件实物另注",
        "Four body configurations"
      ],
      "claim": [
        "配置表列铝合金与高强度工程塑料，同一拆解说明塑料机身加强结构和金属关节。不同材料对应不同部件。",
        "Specifications list aluminium alloy and high-strength engineering plastics. The teardown shows a reinforced plastic body and metallic joint components."
      ],
      "gap": [
        "缺材料牌号、结构件重量、注塑及机加工的逐件交付凭证。",
        "Material grades, part masses and delivery records for moulded or machined pieces."
      ],
      "refs": [
        "GO",
        "GOJ"
      ]
    },
    "19": {
      "scope": [
        "AIR／PRO／X／EDU",
        "AIR, PRO, X and EDU"
      ],
      "claim": [
        "四列均配置关节热管辅助散热。执行器拆解另见驱动板到后壳的导热垫，这是驱动功率级的局部路径。",
        "All four configurations list heat-assisted joint cooling with heat pipes. The opened drive board also uses a pad to conduct heat to its rear case."
      ],
      "gap": [
        "缺关节热管厂、介质、传热能力和持续运动的降额曲线。",
        "Heat-pipe maker, working fluid, capacity and derating during sustained movement."
      ],
      "refs": [
        "GO",
        "R306"
      ]
    },
    "20": {
      "scope": [
        "四款膝部；拆件属于单机",
        "Four editions; one teardown"
      ],
      "claim": [
        "官网列膝关节内部走线，实拆见机身与腿部信号、电源接插件并有局部打胶。按编号 20 管理线束实物。",
        "The specifications list internal knee wiring. The sample shows power and signal connectors between legs and body, with adhesive reinforcement at some connectors."
      ],
      "gap": [
        "缺端子品牌、线规、弯折寿命及可识别的同批线束标签。",
        "Terminal brands, wire gauges, bend life and labelled same-batch harnesses."
      ],
      "refs": [
        "GO",
        "GOT"
      ]
    },
    "Q01": {
      "scope": [
        "标准足端；56 g 对应官方售后件",
        "Standard feet and official spare"
      ],
      "claim": [
        "宇树公布快换足端附件，列重 56 g。四足一机四个着地点，官网单件重量不代表四脚合计或单件采购成本。",
        "Unitree lists a quick-change foot at 56 g per spare. Four ground contact points per robot are distinct from the quoted weight of one foot."
      ],
      "gap": [
        "缺不同硬度／批次、橡胶配方、量产供方与出厂 BOM 单价。",
        "Compound, hardness by batch, supplier and factory unit cost."
      ],
      "refs": [
        "UT_GOACC",
        "GO"
      ]
    },
    "Q02": {
      "scope": [
        "EDU 表列；AIR／PRO／X 分开",
        "EDU; AIR, PRO and X listed separately"
      ],
      "claim": [
        "官网足端力传感器一行仅 EDU 列为实心标记。SDK 的足端力与估计力有独立字段，数据结构本身无法证明前三版实装测力器。",
        "Only EDU is marked as fitted in the official foot-force sensor row. The SDK supplies separate measured- and estimated-force fields; interface availability alone cannot establish sensor installation."
      ],
      "gap": [
        "需 EDU 脚底拆机、传感原理、量程、标定及供应商。",
        "EDU foot teardown, sensing principle, range, calibration and supplier."
      ],
      "refs": [
        "GO",
        "UT_GOSDK"
      ]
    }
  },
  "s2": {
    "01": {
      "scope": [
        "工业版头部；整机其他部位待核",
        "Industrial head; other positions unresolved"
      ],
      "claim": [
        "工业产品页明确头部以被动双 RGB 生成深度图。公开页面只确认这种头部方案，未给出足以判定全机有无独立雷达的物料清单。",
        "The industrial head uses passive RGB stereo depth. Available sources do not establish whether the robot carries a separate lidar elsewhere."
      ],
      "gap": [
        "缺工业交付清单、全身传感器布置和雷达铭牌；本项留待核。",
        "A delivery BOM, sensor layout and lidar label would resolve this."
      ],
      "refs": [
        "SI",
        "SE"
      ]
    },
    "02": {
      "scope": [
        "工业版头部；开发配置腰前、体后",
        "Industrial head and development-unit waist and rear"
      ],
      "claim": [
        "工业版头部双 RGB。英文 SDK 第 5.3 节分别点名体后与腰前的 Orbbec Gemini 2 L，第 5.4 节另述鱼眼和双目。可据此写开发样机的型号，工业量产机仍须按批核实。",
        "The industrial head uses two RGB cameras. SDK section 5.3 identifies Orbbec Gemini 2 L at the front waist and rear on the development configuration. Industrial batches require separate identification."
      ],
      "gap": [
        "缺工业整机腰部相机铭牌；Gemini 2 L 原厂参数不能说明其他镜头的性能。",
        "A labelled industrial camera is needed. Gemini specifications apply to its own module."
      ],
      "refs": [
        "SI",
        "S4_SDK30",
        "S2_RGBD"
      ]
    },
    "03": {
      "scope": [
        "EDU／V1.0；卖方所引工业样机另列",
        "EDU and V1.0 documentation"
      ],
      "claim": [
        "教育硬件表与 V1.0 手册都列 x86 搭配 Jetson Orin。各交付批次的 Orin 型号、功耗模式和实际算力待核。",
        "The EDU specification and V1.0 manual list x86 and Jetson Orin. The Orin model, power mode and installed computing throughput remain unverified by batch."
      ],
      "gap": [
        "需分别取得工业与 EDU 的模组条码、内存档和功耗模式。",
        "Seek separate industrial and EDU module labels, memory options and power settings."
      ],
      "refs": [
        "SE",
        "S2_V1PC"
      ]
    },
    "04": {
      "scope": [
        "EDU 开发配置；工业外观按位置图",
        "Development Ethernet and industrial external ports"
      ],
      "claim": [
        "EDU 快速指南确认以太网接入，可分别连接 x86 的 PC1 与 ARM 的 PC2。工业背部端口按原厂部位图识别；接口外观不足以认定桥接芯片或接口板厂。",
        "The EDU guide connects Ethernet to x86 PC1 and ARM PC2. The industrial diagram locates external ports; connectors alone cannot identify a bridge IC or board vendor."
      ],
      "gap": [
        "分别查工业、EDU 接口表及带型号板照，再列端口速率和制造商。",
        "Port speed and board manufacturer require edition-specific tables and board markings."
      ],
      "refs": [
        "S2_PC",
        "S2_MAP"
      ]
    },
    "05": {
      "scope": [
        "V1.0 手册所述机体",
        "Body covered by V1.0"
      ],
      "claim": [
        "维护章节要求检查通风孔和风扇；它证明机身有主动通风维护项。计算板独立散热器类型、热管和专属风扇暂留空。",
        "The maintenance chapter calls for inspection of vents and fans. The processor-specific cooler, pipes and fan remain unidentified."
      ],
      "gap": [
        "缺机舱拆照、风扇标签、计算板热路径和稳态温升。",
        "Seek internal images, fan labels, thermal paths and steady-state temperature rise."
      ],
      "refs": [
        "S2_MAN"
      ]
    },
    "06": {
      "scope": [
        "开发配置",
        "Development configuration"
      ],
      "claim": [
        "SDK 提供数据采集与状态记录；EDU 规格给出计算平台。本轮未取得能锁定持久介质容量、型号与制造商的装机资料，视觉主机写盘路径保留为待核线索。",
        "The SDK supports data capture and logging. The storage medium, capacity, manufacturer and exact write path remain unverified."
      ],
      "gap": [
        "需可重现的采集路径、机载盘型号、容量和存储介质，不能用 Jetson 模块可配容量代替。",
        "Obtain a reproducible path and onboard drive identification."
      ],
      "refs": [
        "SE",
        "S4_SDK21"
      ]
    },
    "07": {
      "scope": [
        "工业产品与开发配置分别记录",
        "Industrial platform and development setup"
      ],
      "claim": [
        "工业产品页介绍优必选的控制与协作技术；开发 SDK 指定运动控制板运行电机控制及订阅程序，与 PC1 的 x86 架构可交叉对照。ROSA 版本及 S1 技能兼容性另查公司中报。",
        "UBTECH describes industrial control and collaboration. The SDK places motor control and subscriptions on the motion board. PC1 uses x86. ROSA versions and S1 skill compatibility are discussed in the interim report."
      ],
      "gap": [
        "缺该板 CPU 料号、板卡设计及装配方；不把 Orin 直接归为步态控制器。",
        "The board CPU, designer and assembler remain unidentified."
      ],
      "refs": [
        "S4_SDK21",
        "S2_PC",
        "S2_INTERIM"
      ]
    },
    "08": {
      "scope": [
        "开发机 SDK",
        "Development SDK"
      ],
      "claim": [
        "电机接口能读当前位置并下发目标位置；SDK 给出关节名称及状态字段。由软件可以确认指令边界，机内总线与收发 IC 仍待实物。",
        "The motor API reads joint position and sets position targets. It documents joint names and state fields. Internal buses and transceivers remain unidentified."
      ],
      "gap": [
        "缺电气拓扑、板间总线、伺服内环频率。",
        "Seek electrical topology, board-level bus and servo-loop rate."
      ],
      "refs": [
        "S4_SDK25",
        "S2_MOVE"
      ]
    },
    "09": {
      "scope": [
        "EDU／SDK 对应配置",
        "EDU and SDK configuration"
      ],
      "claim": [
        "配置表列 IMU；开发文档给出 Orin 侧的加速度、角速度及四元数。读取端是主机，不能据此确定 IMU 的物理安装板或芯片原厂。",
        "EDU lists an IMU. The SDK exposes acceleration, angular velocity and quaternions on the Orin side. The host does not identify the sensor board or IC."
      ],
      "gap": [
        "补传感器料号、坐标安装图、采样率和量程。",
        "Seek part number, mounting axes, sensor rate and ranges."
      ],
      "refs": [
        "SE",
        "S4_SDK28"
      ]
    },
    "10": {
      "scope": [
        "工业双包；EDU 单列",
        "Industrial dual pack and EDU"
      ],
      "claim": [
        "工业机可在两包供电与单包工作间切换，厂家给出约 3 分钟自主换电。EDU 表列 48 V、综合续航 2.5 h；维护章节的 30 Ah 主电池与 3 Ah 电池不可直接解释为工业双包规格。",
        "The industrial robot can operate on one of its two packs and changes batteries in about three minutes. EDU lists 48 V and 2.5 h. The 30 Ah main and 3 Ah service figures require separate treatment."
      ],
      "gap": [
        "工业双包各自容量、换电工况、包厂与 BMS 厂仍待查。",
        "Industrial pack capacities, test conditions, pack maker and BMS maker remain unconfirmed."
      ],
      "refs": [
        "SI",
        "SE",
        "S2_SERVICE"
      ]
    },
    "11": {
      "scope": [
        "EDU；工业电芯另核",
        "EDU; industrial cells unresolved"
      ],
      "claim": [
        "EDU 手册描述 48 V 锂电系统，并列出 54 V、8 A 充电规格。这是整套电源的数据，不能倒推出单体化学体系、形状或串并数。",
        "EDU lists a 48 V lithium battery system and 54 V, 8 A charging. Cell chemistry, shape and series/parallel layout remain unknown."
      ],
      "gap": [
        "需要电池铭牌、认证清单或拆机确认电芯厂及料号。",
        "Identify the cells through a pack label, certification records or teardown."
      ],
      "refs": [
        "SE",
        "S2_SERVICE"
      ]
    },
    "12": {
      "scope": [
        "EDU 开发机；工业换电功能另列",
        "EDU power board and industrial swap system"
      ],
      "claim": [
        "电源板接口上报 Orin、x86、腿部与腰部分路电流，并有 MOS 温度字段。4.8 Hz 为状态上报频率。工业换电架构已有厂方说明。",
        "The development interface reports Orin, x86, leg and waist branch currents and MOS temperature. The 4.8 Hz figure is a reporting frequency. The manufacturer separately documents industrial battery swapping."
      ],
      "gap": [
        "缺 PDU 电路、MOS 实物丝印及板厂；接口频率不能填成电路开关频率。",
        "Seek the PDU schematic, power-device labels and board supplier."
      ],
      "refs": [
        "S2_PWR",
        "SI"
      ]
    },
    "13": {
      "scope": [
        "EDU 开发文档的三代与四代手",
        "Third- and fourth-generation development hands"
      ],
      "claim": [
        "手册分列三代、四代。以普通四指指腹为例，表列转角分别约 89°、98°。工业交付页若未注明手代，只展示其实际有证据的末端能力。",
        "The manual distinguishes two hand generations. For the ordinary four fingertips the listed angles are about 89° and 98° respectively. Industrial hand generations require order-specific records."
      ],
      "gap": [
        "需每批整机选装表、左右手号及触觉配置；与后续五代产品分列。",
        "Seek selected hand generation, side-specific part numbers and tactile options by delivery."
      ],
      "refs": [
        "SJ",
        "S2_H3",
        "S2_H4"
      ]
    },
    "14": {
      "scope": [
        "集团采购；S2 逐轴待证",
        "Group purchases; S2 axes unresolved"
      ],
      "claim": [
        "纽氏达特招股书列优必选客户组采购精密行星减速器，并说明统计合并关联客户。该表可用于集团采购栏，不能锁定 S2 膝、髋或其他轴。",
        "Newstart lists UBTECH and affiliates as precision planetary reducer customers. This establishes group procurement only; individual knee and hip axes remain unassigned."
      ],
      "gap": [
        "需要对应 S2 轴号的齿轮箱与轴承铭牌、交付单及减速比。",
        "Seek axis labels, delivery lists, gearbox and bearing markings and ratios."
      ],
      "refs": [
        "GEAR25",
        "SJ"
      ]
    },
    "15": {
      "scope": [
        "EDU 轴表；集团供方；工业另核",
        "EDU axis table; group suppliers"
      ],
      "claim": [
        "开发手册列左右膝驱动额定 75 N·m、峰值 225 N·m；步科披露向优必选人形产品批量供货。具体 S2 轴位的电机供货关系待核。",
        "The development manual lists each knee drive at 75 N·m rated and 225 N·m peak. Kinco disclosed shipments for UBTECH humanoid products. The supplier of a particular S2 axis remains unverified."
      ],
      "gap": [
        "其他资料所引最大力矩还需对应轴位、版本和测试条件；步科供货仍缺本机批次与轴号。",
        "Determine the axis, version and test conditions for other reported torque maxima and match deliveries to axes."
      ],
      "refs": [
        "SJ",
        "KIN"
      ]
    },
    "16": {
      "scope": [
        "开发机 SDK",
        "Development SDK"
      ],
      "claim": [
        "电机接口提供关节位置读数。该数值可描述控制反馈，尚不足以识别编码器类型、分辨率或品牌。",
        "Joint position is readable through the motor API. Encoder type, resolution and brand remain unconfirmed."
      ],
      "gap": [
        "需输入侧与输出侧的传感器安装照、料号、单圈精度。",
        "Seek input and output shaft sensor markings and single-turn accuracy."
      ],
      "refs": [
        "S4_SDK25",
        "S2_MOVE"
      ]
    },
    "17": {
      "scope": [
        "开发配置；执行器研发按公司口径",
        "Development configuration; group actuator engineering"
      ],
      "claim": [
        "SDK 确认存在一体化关节及控制接口，集团长期研发伺服执行器。对 S2 各轴驱动板只保留功能说明。",
        "The SDK documents integrated joints and their control interface. UBTECH also reports servo development. The drive board for each S2 axis is only functionally identified."
      ],
      "gap": [
        "补驱动板版本、功率管与驱动 IC，并核谁设计和贴片。",
        "Seek drive revisions, switching devices, control ICs, designer and assembler."
      ],
      "refs": [
        "SJ",
        "S2_MOVE",
        "S2_SERVO"
      ]
    },
    "18": {
      "scope": [
        "EDU 机体与工业搬运场景",
        "EDU frame and industrial lifting task"
      ],
      "claim": [
        "EDU 硬件表列不含灵巧手的重量 70 kg；工业页给出双臂在 0–1.8 m 范围内搬运 15 kg。作为结构规模和任务能力分开列示。",
        "EDU weighs 70 kg excluding dexterous hands. The industrial page specifies two-arm handling of 15 kg over a 0–1.8 m working height."
      ],
      "gap": [
        "载荷中心、速度和持续时间未给；骨架材料与加工厂待核。",
        "Load centre, speed, duration, material and frame processor remain unconfirmed."
      ],
      "refs": [
        "SE",
        "SI"
      ]
    },
    "19": {
      "scope": [
        "V1.0 机体",
        "V1.0 body"
      ],
      "claim": [
        "维护手册要求保持风孔畅通并检查风扇。电源板热状态属于电子侧监测，应与机体风道分开。",
        "Maintenance instructions require clear vents and fan inspection. Power-board thermal telemetry describes a separate electronic measurement."
      ],
      "gap": [
        "缺风道布局、风扇型号、工作环境及温升降额测试。",
        "Seek duct layout, fan models, ambient conditions and temperature derating tests."
      ],
      "refs": [
        "S2_MAN",
        "S2_PWR"
      ]
    },
    "20": {
      "scope": [
        "工业机外观；采购证据为集团",
        "Industrial ports and group-level purchases"
      ],
      "claim": [
        "远东年度披露向优必选批量交付，珠城披露取得人形机器人样品订单；订单阶段不同。现有证据尚不能点名 S2 某段线束的生产厂。",
        "Far East reports batch deliveries to UBTECH. Zucheng reports humanoid sample orders. Neither identifies a particular S2 cable assembly."
      ],
      "gap": [
        "需连接两端、线号、部件图、批次及供应商出货对应关系。",
        "Seek connector endpoints, harness drawings, delivery batch and matched shipments."
      ],
      "refs": [
        "S2_FE",
        "S2_ZC",
        "S2_MAP"
      ]
    }
  },
  "x30": {
    "01": {
      "scope": [
        "官方标准本体；宾大 X30 Pro 单台",
        "Standard body and one Penn Pro"
      ],
      "claim": [
        "头尾各两颗固态雷达。宾大实验室明确其 Pro 样机四颗为览沃 MID-360；可写成单台配置。公司披露的雷达采购均价及匿名型号不证明标准机也安装同一料号。",
        "The standard body has two solid-state lidars at each end. Penn identifies four Livox MID-360 units on its Pro. Company-level prices and anonymous models do not identify the stock part."
      ],
      "gap": [
        "缺标准本体四个位置的铭牌、采买批次及单机议价。",
        "Seek labels at all four positions, purchase lot and negotiated price."
      ],
      "refs": [
        "D",
        "DL",
        "XLab",
        "DX"
      ]
    },
    "02": {
      "scope": [
        "标准头部广角；双光云台选配；实验机另列",
        "Standard wide-angle camera, optional gimbal and lab unit"
      ],
      "claim": [
        "厂方列头部一台广角相机；双光云台独立选配。宾大样机公开的视频流为 640×480，这个值属于数据输出。",
        "The stock head has a wide-angle camera. A dual-sensor gimbal is optional. Penn reports a 640 × 480 stream on its own robot."
      ],
      "gap": [
        "缺标准机原生像素、传感器和模组厂，选装云台的热成像参数另核。",
        "Native resolution, sensor and module supplier remain unknown. Verify optional thermal specifications separately."
      ],
      "refs": [
        "D",
        "XLab"
      ]
    },
    "03": {
      "scope": [
        "标准本体、选装控制器、宾大 Pro",
        "Stock body, optional controller and Penn Pro"
      ],
      "claim": [
        "官方列运控与感知两台 RK3588，选装控制器再加一台 RK3588。宾大 Pro 实机的感知板为 Firefly AIO-3588Q，而导航主机是 x86-64；两者并列写。",
        "The standard control and perception computers use RK3588. The optional controller adds another RK3588. Penn reports Firefly AIO-3588Q perception and x86-64 navigation on its Pro."
      ],
      "gap": [
        "缺系统装箱清单、PCB 版次以及实验机导航主机的采购／改装经过。",
        "Obtain packing list, PCB revision and the lab unit’s navigation integration history."
      ],
      "refs": [
        "D",
        "XLab",
        "XFire"
      ]
    },
    "04": {
      "scope": [
        "标准本体与智能控制器",
        "Body and intelligent controller"
      ],
      "claim": [
        "本体有两组外接网口；控制器另有带不同输出电压的 LAN 口以及两个 USB 2.0。按本体和外挂两张清单核接口。",
        "The body has two external Ethernet ports. The controller provides separately powered LAN ports and two USB 2.0 ports."
      ],
      "gap": [
        "需接口板丝印、PHY 和交换芯片及网络实测吞吐。",
        "Seek board markings, PHY, switch IC and measured throughput."
      ],
      "refs": [
        "XI"
      ]
    },
    "05": {
      "scope": [
        "带计算单元监测接口的本体",
        "Body with computing telemetry"
      ],
      "claim": [
        "厂方接口可读 CPU 温度和频率；它确认热状态可观察。Firefly 开发板规格只适用于对应板卡。",
        "The interface provides CPU temperatures and frequencies. Firefly specifications apply to the identified board only."
      ],
      "gap": [
        "缺机内散热器照片、风扇与热管规格，以及密封壳内测试。",
        "Cooling hardware, fans, pipes and sealed-enclosure testing remain undocumented."
      ],
      "refs": [
        "XCpu",
        "D",
        "XLab"
      ]
    },
    "06": {
      "scope": [
        "本体运控／感知／选装导航",
        "Motion, perception and optional navigation"
      ],
      "claim": [
        "官方表列运控为 32 GB eMMC、感知 64 GB、选装导航 256 GB，运行内存分别为 4、8、16 GB。该表的 256 GB 不外推到宾大 x86 导航机。",
        "The manual lists 32, 64 and 256 GB of storage and 4, 8 and 16 GB of RAM for motion, perception and optional navigation respectively. Penn's x86 computer is documented separately."
      ],
      "gap": [
        "缺颗粒丝印、板号、I/O 性能及实机 eMMC 供方。",
        "Seek package markings, board numbers, I/O benchmarks and the eMMC supplier."
      ],
      "refs": [
        "D",
        "XLab"
      ]
    },
    "07": {
      "scope": [
        "本体运控主机",
        "Body motion computer"
      ],
      "claim": [
        "运控机 RK3588、4 GB LPDDR4x、32 GB eMMC。感知板与导航板分别承担其他任务；宾大将其机器的步态和平衡功能归到运控主机。",
        "The motion controller has RK3588, 4 GB LPDDR4x and 32 GB eMMC. Perception and navigation have separate roles. Penn associates gait and balance with its motion computer."
      ],
      "gap": [
        "缺运控载板设计及生产方；感知板 Firefly 归属不可跨用。",
        "The control-board designer and manufacturer remain unidentified."
      ],
      "refs": [
        "D",
        "XLab",
        "XMotion"
      ]
    },
    "08": {
      "scope": [
        "官方运动协议；X30",
        "X30 motion protocol"
      ],
      "claim": [
        "运动指令经 UDP 送往运控主机。反馈接口可读关节状态；对外数据链可确认，内部关节总线结构仍待证。",
        "UDP commands target the motion computer and the state interface reports joint data. Internal joint bus details remain unconfirmed."
      ],
      "gap": [
        "需总线布局、控制周期、收发器和隔离芯片的实物证据。",
        "Seek wiring topology, control period, transceivers and isolation ICs."
      ],
      "refs": [
        "XMotion",
        "XJoint"
      ]
    },
    "09": {
      "scope": [
        "官方本体惯导接口",
        "Body IMU interface"
      ],
      "claim": [
        "UDP 状态给出欧拉角（度）、角速度（rad/s）与加速度（m/s²），协议表列上报 200 Hz。原生惯导采样率须另证。",
        "UDP reports Euler angles in degrees, angular velocity in rad/s and acceleration in m/s² at 200 Hz. The native sensor sample rate remains unconfirmed."
      ],
      "gap": [
        "缺 IMU 品牌型号、量程、噪声及校准条件。",
        "Seek IMU model, ranges, noise and calibration conditions."
      ],
      "refs": [
        "XImu",
        "XFrame"
      ]
    },
    "10": {
      "scope": [
        "本体电池，官方理想参数",
        "Body battery under stated ideal conditions"
      ],
      "claim": [
        "电池额定 72 V，25℃ 测得 22.4 Ah，按额定量相乘约 1.61 kWh。手册列空载 4 h、有效载荷续航 2.5 h、有效负载 20 kg。公司另披露多家包厂及不同能量等级。",
        "The pack is rated at 72 V and 22.4 Ah at 25°C, implying about 1.61 kWh nominally. The manual lists 4 h unloaded and 2.5 h at effective load, with a 20 kg effective payload. Group disclosures cover multiple pack suppliers and energy classes."
      ],
      "gap": [
        "缺具体电池包铭牌、BMS 制造方、续航测试速度／路面及本机采购价。",
        "Seek pack label, BMS maker, speed, terrain and purchase price."
      ],
      "refs": [
        "D",
        "XBat",
        "DB"
      ]
    },
    "11": {
      "scope": [
        "公司供货线索；X30 电池待拆",
        "Corporate supply evidence; stock pack unopened"
      ],
      "claim": [
        "蔚蓝锂芯公开提及向云深处供应电芯；问询另列电池成品供应商。两条交易处于不同层级，尚无法接到 X30 包内某款电芯。",
        "Azure reports supplying cells to DEEP Robotics, while company filings separately list finished-pack suppliers. The cell model inside an X30 pack remains unidentified."
      ],
      "gap": [
        "要锁定串并结构、单体化学体系及厂名，需包内照片、认证或带包号出货记录。",
        "Seek pack teardown, certification or shipment matched to a pack part number."
      ],
      "refs": [
        "XCELL",
        "DB",
        "D"
      ]
    },
    "12": {
      "scope": [
        "标准本体及选装控制器",
        "Standard body and optional controller"
      ],
      "claim": [
        "外接供电口为 72 V，官方限制总输出 600 W。选装控制器另列 12 V LAN 类口最高 36 W、24 V LAN 类口最高 72 W、单独 24 V 电源最高 480 W。总功率仍受共同限制。",
        "External 72 V power is subject to a 600 W total limit. Controller outputs include 12 V powered LAN up to 36 W, 24 V powered LAN up to 72 W and a dedicated 24 V output up to 480 W. The shared limit still applies."
      ],
      "gap": [
        "缺 DC/DC 芯片、过流设置、降额条件和板厂。",
        "Seek DC/DC ICs, overcurrent and derating settings and the board supplier."
      ],
      "refs": [
        "XI",
        "D"
      ]
    },
    "13": {
      "scope": [
        "标准本体；任务附件另列",
        "Stock body and mission attachments"
      ],
      "claim": [
        "厂方结构为四条腿、每腿三台电机，附加任务设备以选配说明为准。标准本体的灵巧手项目记为不适用。",
        "The stock robot has four legs with three motors per leg. A dexterous hand is inapplicable to this standard body. Mission attachments require separate identification."
      ],
      "gap": [
        "有装机械臂的任务机须取得臂型、夹爪及装机记录后另建配置。",
        "An arm-equipped build requires arm and gripper model numbers and installation evidence."
      ],
      "refs": [
        "D",
        "XM"
      ]
    },
    "14": {
      "scope": [
        "官方标准本体；公司技术另列",
        "Stock body and group joint technology"
      ],
      "claim": [
        "公开机械结构能确定每腿三个驱动关节。公司招股书披露集成电机、减速器、驱动器及编码器的关节技术。各轴具体减速器尚不能点名。",
        "Each leg has three driven joints. Company filings describe joints integrating motor, reducer, driver and encoder. Axis-specific reducer models remain unconfirmed."
      ],
      "gap": [
        "需要样机齿轮组及轴承照片、级数、减速比和制造者。",
        "Seek gear and bearing images, stages, ratios and manufacturers."
      ],
      "refs": [
        "D",
        "DJ",
        "R403"
      ]
    },
    "15": {
      "scope": [
        "标准本体",
        "Standard body"
      ],
      "claim": [
        "四腿共 12 台关节电机。公司采购披露涉及电机组件，不能据集团供方名单确定某台样机的电机品牌或各轴出力。",
        "Four legs contain twelve joint motors. Group disclosures on motor components do not identify the manufacturer or output of any installed axis."
      ],
      "gap": [
        "需关节铭牌、裸电机与减速后输出曲线、额定条件和轴位。",
        "Seek joint labels, motor and geared-output curves, axes and rating conditions."
      ],
      "refs": [
        "D",
        "DJ",
        "DM"
      ]
    },
    "16": {
      "scope": [
        "标准本体关节遥测",
        "Body joint telemetry"
      ],
      "claim": [
        "12 轴位置与速度状态可以读取，分别以 rad 与 rad/s 表示。遥测变量说明反馈可用，未给编码器元件或分辨率。",
        "Twelve axes report position in rad and velocity in rad/s. The protocol confirms feedback but does not identify the encoder or its resolution."
      ],
      "gap": [
        "索取输入／输出轴编码器图纸或可辨器件实拍。",
        "Seek input and output encoder drawings or identifiable hardware."
      ],
      "refs": [
        "XJoint",
        "DJ"
      ]
    },
    "17": {
      "scope": [
        "标准本体关节遥测；集团采购项另列",
        "Standard joint telemetry and company procurement"
      ],
      "claim": [
        "关节温度消息包含 12 路电机温度与 12 路驱动器温度，手册列此消息 1 Hz。公司级驱动器均价涵盖多款进口和国产产品，不能据此计算本机十二块驱动板成本。",
        "Joint temperature messages contain twelve motor and twelve driver temperatures at 1 Hz. Average group driver prices span imported and domestic products and cannot price a particular robot's boards."
      ],
      "gap": [
        "需关节总成是否含驱动器、驱动板料号和实际制造方。",
        "Seek drive-board number and assembler, and whether the drive comes with the joint."
      ],
      "refs": [
        "XJoint",
        "DX",
        "DJ"
      ]
    },
    "18": {
      "scope": [
        "标准机站姿",
        "Standard standing body"
      ],
      "claim": [
        "原厂站立长×宽×高为 1000×470×695 mm、整机 56 kg；问询竞品表采用不同轴序，展示时以原厂明示顺序为准。官方机械模型可定位各腿连杆。",
        "The manufacturer gives standing length, width and height as 1000 × 470 × 695 mm and mass as 56 kg. The mechanical model locates the links."
      ],
      "gap": [
        "需材料牌号、各件重量、代工厂及具体工序；模型参数不代替称重。",
        "Seek material grades, part weights, contract manufacturers and processing steps."
      ],
      "refs": [
        "D",
        "XM",
        "R403"
      ]
    },
    "19": {
      "scope": [
        "标准机环境条件",
        "Standard operating environment"
      ],
      "claim": [
        "厂方列 IP67 和 −20 至 55℃ 工作环境。关节内部温度是另一类数据，不能用环境范围替代温升或散热器倍率。",
        "The body is rated IP67 with an operating range of −20 to 55°C. Internal joint temperature is a separate measurement."
      ],
      "gap": [
        "缺密封机身导热路径、风冷／被动散热证据与持续负载热测试。",
        "Seek heat paths, active or passive cooling evidence and sustained-load tests."
      ],
      "refs": [
        "D",
        "XJoint"
      ]
    },
    "20": {
      "scope": [
        "本体外接线束与控制器分别记录",
        "Body harness and separate controller"
      ],
      "claim": [
        "接口手册逐口给出触点、线色及信号。本体两组网口与控制器的供电网口分开，针脚定义可证明接口功能。",
        "The interface manual lists pins, colours and signals by port. The two body Ethernet connectors are distinct from the controller's powered Ethernet ports."
      ],
      "gap": [
        "待查端子与线束型号、内部布线、装配商及现场版本。",
        "Seek terminal and harness part numbers, internal routing, assembler and revision."
      ],
      "refs": [
        "XI"
      ]
    },
    "Q01": {
      "scope": [
        "标准机四足；URDF 用作定位",
        "Four stock feet and URDF"
      ],
      "claim": [
        "厂方机械模型包含每条腿的足端连接，可用于标注前后左右。模型是几何与仿真依据，脚垫实物的材料和寿命仍待核。",
        "The manufacturer's model locates each foot connection and its orientation. Footpad material and service life require physical evidence."
      ],
      "gap": [
        "缺可更换料号、橡胶硬度、供应商与实物照。",
        "Seek replaceable part number, hardness, manufacturer and a photograph."
      ],
      "refs": [
        "XM",
        "R403",
        "D"
      ]
    },
    "Q02": {
      "scope": [
        "标准本体",
        "Standard body"
      ],
      "claim": [
        "关节接口反馈力矩，单位 N·m；这个量与足底正压力的测量位置和单位均不同。当前公开材料无法确认标准 X30 是否配独立足底测力器。",
        "Joint telemetry reports torque in N·m. A separate foot-pressure measurement has a different location and unit. Independent sole force sensing remains unconfirmed."
      ],
      "gap": [
        "需足底 BOM、拆机、传感器类型及对应 N 单位的原始通道。",
        "Seek a foot BOM, sensor teardown and a raw force channel in newtons."
      ],
      "refs": [
        "XJoint",
        "XM",
        "D"
      ]
    }
  }
};
const candidateSources = {
  "C3_PACK": [
    "宇树官方替换电池价格",
    "Unitree replacement battery price",
    "https://shop.unitree.com/apps/geo/products/go2-battery",
    "BT2-05、BT2-06；2026-12-06",
    "BT2-05 and BT2-06; 6 Dec 2026"
  ],
  "C3_PRICE": [
    "宇树问询 · 竞品上市与起价",
    "Unitree response · Launch and pricing comparison",
    "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=13",
    "PDF 第 13 页",
    "PDF p. 13"
  ],
  "C3_LIDAR": [
    "宇树问询 · 雷达研发与外购选配",
    "Unitree response · Lidar development and optional purchased units",
    "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=135",
    "PDF 第 135 页",
    "PDF p. 135"
  ],
  "C3_GM": [
    "宇树问询 · Go2 型号毛利率，见表注 2",
    "Unitree response · Go2 model gross margin, table note 2",
    "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=180",
    "PDF 第 180 页",
    "PDF p. 180"
  ],
  "C3_MAT": [
    "宇树问询 · Go2 成本要素",
    "Unitree response · Go2 cost composition",
    "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=189",
    "PDF 第 189 页",
    "PDF p. 189"
  ],
  "C3_SERIES": [
    "宇树问询 · Go 系列财务数据",
    "Unitree response · Go series financial data",
    "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=195",
    "PDF 第 195 页",
    "PDF p. 195"
  ],
  "C3_AWARD": [
    "安徽省科技馆采购公告",
    "Anhui Science Museum award",
    "https://www.ccgp.gov.cn/cggg/dfgg/zbgg/202512/t20251211_25909667.htm",
    "第四节 · 灵犀 X2 旗舰版",
    "Section 4 · Lingxi X2 flagship"
  ],
  "S4_SDK21": [
    "Walker S2 二次开发手册 · 第 21 页",
    "Walker S2 SDK · p. 21",
    "https://a.storyblok.com/f/298593/x/1329253096/ubtech-walker-s2-sdk-secondary-development-document-external.pdf#page=21",
    "英文开发手册，PDF 第 21 页",
    "English SDK, PDF p. 21",
    "优必选（镜像）",
    "UBTECH (mirror)"
  ],
  "S4_SDK25": [
    "Walker S2 二次开发手册 · 第 25 页",
    "Walker S2 SDK · p. 25",
    "https://a.storyblok.com/f/298593/x/1329253096/ubtech-walker-s2-sdk-secondary-development-document-external.pdf#page=25",
    "英文开发手册，PDF 第 25 页",
    "English SDK, PDF p. 25",
    "优必选（镜像）",
    "UBTECH (mirror)"
  ],
  "S4_SDK28": [
    "Walker S2 二次开发手册 · 第 28 页",
    "Walker S2 SDK · p. 28",
    "https://a.storyblok.com/f/298593/x/1329253096/ubtech-walker-s2-sdk-secondary-development-document-external.pdf#page=28",
    "英文开发手册，PDF 第 28 页",
    "English SDK, PDF p. 28",
    "优必选（镜像）",
    "UBTECH (mirror)"
  ],
  "S4_SDK30": [
    "Walker S2 二次开发手册 · 第 30 页",
    "Walker S2 SDK · p. 30",
    "https://a.storyblok.com/f/298593/x/1329253096/ubtech-walker-s2-sdk-secondary-development-document-external.pdf#page=30",
    "英文开发手册，PDF 第 30 页",
    "English SDK, PDF p. 30",
    "优必选（镜像）",
    "UBTECH (mirror)"
  ],
  "S4_AWARD": [
    "东莞职业技术学院实训室中标明细",
    "Dongguan Polytechnic training-lab award",
    "https://www.dgpt.edu.cn/info/1054/16292.htm",
    "2026-04-17 · 四、品目 1-3",
    "17 Apr 2026 · section IV, item 1-3",
    "东莞职业技术学院",
    "Dongguan Polytechnic"
  ],
  "X4_PRICE": [
    "宇树问询 · X30 历史起价",
    "Unitree inquiry response · historical X30 starting price",
    "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=14",
    "PDF 第 14 页 · 竞品表",
    "PDF p. 14 · peer comparison",
    "宇树科技",
    "Unitree Robotics"
  ],
  "X4_TENDER": [
    "杭州铁塔巡林配置采购限价",
    "Hangzhou patrol tender ceiling",
    "https://ebid.chinatowercom.cn/zgtt/gggs/003001/20260316/563bf400-f47d-4893-969c-aedaf2fd71f9.html",
    "第 1.6 项 · 不含税限价",
    "Section 1.6 · pre-tax ceiling",
    "中国铁塔",
    "China Tower"
  ],
  "X4_FIN": [
    "云深处招股书 · 绝影 X 系列财务",
    "DEEP Robotics prospectus · Jueying X series",
    "https://dataclouds.cninfo.com.cn/sjother2/documents/2026/2026-05-18/3ef52e260c1cc31a8c57ab5e0abf2c14.pdf#page=190",
    "印刷页 1-1-189 至 190",
    "Printed pp. 1-1-189 to 190",
    "云深处",
    "DEEP Robotics"
  ],
  "X4_CONTRACT": [
    "河南采购合同及附件 · X30 名称待核",
    "Henan procurement contract and annex · model discrepancy",
    "https://pysjkq.zfcg.henan.gov.cn/cmsweb35rc67w/henan/rootfiles/2026/12/01/512b31b507d049d8bb45c69eb43b6b9a.pdf#page=4",
    "合同第 4 页、附件 1 第 11 项",
    "Contract p. 4 and annex 1, item 11",
    "河南省政府采购网",
    "Henan government procurement portal"
  ]
};
