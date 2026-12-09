// Public source notes for the Unitree G1 and Go2.
(function () {
  'use strict';
  const atlas = window.ATLAS_DATA;

  Object.assign(atlas.sources, {
    "UT_MODE": {
      "title": "宇树问询回复 · 运控、感知和灵巧手分工",
      "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=132",
      "publisher": "宇树科技／上交所",
      "type": "发行人披露",
      "locator": "PDF 第132页",
      "date": "2026-03-20",
      "checked": "2026-12-07"
    },
    "UT_HAND": {
      "title": "宇树问询回复 · 自研手和外购整手",
      "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=134",
      "publisher": "宇树科技／上交所",
      "type": "发行人披露",
      "locator": "PDF 第134页，报告期采购主体",
      "date": "2026-03-20",
      "checked": "2026-12-07"
    },
    "UT_CAM": {
      "title": "宇树问询回复 · 光学相机采购",
      "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=135",
      "publisher": "宇树科技／上交所",
      "type": "发行人披露",
      "locator": "PDF 第135–136页，系列口径和供应商",
      "date": "2026-03-20",
      "checked": "2026-12-07"
    },
    "UT_SMT": {
      "title": "宇树问询回复 · 贴片、线材及加工外协",
      "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=139",
      "publisher": "宇树科技／上交所",
      "type": "发行人披露",
      "locator": "PDF 第139–140页",
      "date": "2026-03-20",
      "checked": "2026-12-07"
    },
    "UT_MAG": {
      "title": "宇树问询回复 · 磁钢、磁环与机械件",
      "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=159",
      "publisher": "宇树科技／上交所",
      "type": "发行人披露",
      "locator": "PDF 第158–159页",
      "date": "2026-03-20",
      "checked": "2026-12-07"
    },
    "UT_CEL": {
      "title": "宇树问询回复 · 电池与电芯供应商",
      "url": "https://static.sse.com.cn/stock/disclosure/announcement/c/202603/002178_20260320_OE27.pdf#page=160",
      "publisher": "宇树科技／上交所",
      "type": "发行人披露",
      "locator": "PDF 第160页，分年度采购表",
      "date": "2026-03-20",
      "checked": "2026-12-07"
    },
    "UT_GSEN": {
      "title": "G1 基础版拆解 · 头部视觉",
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=32",
      "publisher": "中邮证券",
      "type": "公开拆解研究",
      "locator": "PDF 第32页，深度相机",
      "date": "2026-03-30",
      "checked": "2026-12-07"
    },
    "UT_GBRD": {
      "title": "G1 基础版拆解 · 主板照片与料号",
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=27",
      "publisher": "中邮证券",
      "type": "公开拆解研究",
      "locator": "第 27 页正文列料号，图表 20 标示板上位置",
      "date": "2026-03-30",
      "checked": "2026-12-07"
    },
    "UT_GLINK": {
      "title": "G1 拆解 · 关节通信与线束",
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=36",
      "publisher": "中邮证券",
      "type": "公开拆解研究",
      "locator": "PDF 第34–36页，CAN 与 XT30",
      "date": "2026-03-30",
      "checked": "2026-12-07"
    },
    "UT_GHEAT": {
      "title": "G1 拆解 · 主板和关节散热",
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=39",
      "publisher": "中邮证券",
      "type": "公开拆解研究",
      "locator": "PDF 第39–41页，基础版与 EDU 的差异",
      "date": "2026-03-30",
      "checked": "2026-12-07"
    },
    "UT_GDR": {
      "title": "G1 小关节拆解 · 电机驱动板",
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=24",
      "publisher": "中邮证券",
      "type": "公开拆解研究",
      "locator": "PDF 第24页，器件标记",
      "date": "2026-03-30",
      "checked": "2026-12-07"
    },
    "UT_GPK": {
      "title": "G1 拆解 · 电池包及铭牌",
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=25",
      "publisher": "中邮证券",
      "type": "公开拆解研究",
      "locator": "PDF 第25页",
      "date": "2026-03-30",
      "checked": "2026-12-07"
    },
    "UT_GOPT": {
      "title": "G1 EDU 各销售配置 · 因时手",
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=13",
      "publisher": "中邮证券",
      "type": "公开拆解研究",
      "locator": "PDF 第13页，旗舰 C 的手型说明",
      "date": "2026-03-30",
      "checked": "2026-12-07"
    },
    "UT_GSTR": {
      "title": "G1 拆解 · 腿部连杆、骨架与关节",
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=18",
      "publisher": "中邮证券",
      "type": "公开拆解研究",
      "locator": "PDF 第17–21页，腿部传动",
      "date": "2026-03-30",
      "checked": "2026-12-07"
    },
    "UT_RS": {
      "title": "RealSense D400 系列相机硬件手册",
      "url": "https://realsenseai.com/wp-content/uploads/2025/08/Intel-RealSense-D400-Series-Datasheet-August-2025.pdf#page=22",
      "publisher": "RealSense",
      "type": "原厂手册",
      "locator": "表 2-2，D435i 的 D4 处理器及 IMU",
      "date": "2025-08",
      "checked": "2026-12-07"
    },
    "UT_CG": {
      "title": "康耐视收购 RealSense 交割公告",
      "url": "https://www.sec.gov/Archives/edgar/data/851205/000085120526000092/cgnx-20261201.htm",
      "publisher": "Cognex／美国证券交易委员会",
      "type": "上市公司公告",
      "locator": "8-K Item 8.01，2026年12月1日交割",
      "date": "2026-12-02",
      "checked": "2026-12-07"
    },
    "UT_SPIN": {
      "title": "RealSense 从 Intel 分拆",
      "url": "https://www.realsenseai.com/news-insights/news/realsense-completes-spin-out-from-intel-raises-50-million-to-accelerate-ai-powered-vision-for-robotics-and-biometrics/",
      "publisher": "RealSense",
      "type": "原厂公告",
      "locator": "公司沿革，2025年7月",
      "date": "2025-07-11",
      "checked": "2026-12-07"
    },
    "UT_GOACC": {
      "title": "Go2 足端规格及整机附件目录",
      "url": "https://www.unitree.com/go2/foot/",
      "publisher": "宇树科技",
      "type": "原厂附件",
      "locator": "Foot End 和 Go2 Accessories List",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_GBAT": {
      "title": "Go2 电池产品及管理系统",
      "url": "https://www.unitree.com/mobile/go2/battery/",
      "publisher": "宇树科技",
      "type": "原厂规格",
      "locator": "Battery 与 BMS",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_DEX": {
      "title": "Dex3-1 三指手规格",
      "url": "https://www.unitree.com/cn/Dex3-1/",
      "publisher": "宇树科技",
      "type": "原厂规格",
      "locator": "自由度、传动与触觉选项",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_HANDDEV": {
      "title": "宇树遥操作项目的手部设备清单",
      "url": "https://github.com/unitreerobotics/xr_teleoperate/blob/main/Device.md",
      "publisher": "宇树科技",
      "type": "原厂开发资料",
      "locator": "末端设备／Inspire Hand",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_HC": {
      "title": "哈佛 CoNG 的 Go2 EDU Plus 实验配置",
      "url": "https://cong-harvard.github.io/handbook/unidog-nav/hardware/",
      "publisher": "Harvard CoNG",
      "type": "使用方设备清单",
      "locator": "Equipment 和 Connection map",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_GSDK": {
      "title": "G1 官方开发示例 · 读取本体与关节状态",
      "url": "https://github.com/unitreerobotics/unitree_sdk2/blob/main/example/g1/low_level/g1_ankle_swing_example.cpp",
      "publisher": "宇树科技",
      "type": "原厂开发资料",
      "locator": "IMUState、MotorState、LowCmd",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_GOSDK": {
      "title": "Go2 官方 SDK · 底层状态字段",
      "url": "https://github.com/unitreerobotics/unitree_sdk2/blob/main/include/unitree/idl/go2/LowState_.hpp",
      "publisher": "宇树科技",
      "type": "原厂开发资料",
      "locator": "imu_state、motor_state、foot_force",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_QCI": {
      "title": "移远通信 · 电子模组业务及证券代码",
      "url": "https://www.quectel.com.cn/company/investor-relations",
      "publisher": "移远通信",
      "type": "上市公司资料",
      "locator": "公司简介及证券代码",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_QUAL": {
      "title": "高通年度报告 · 主体及证券代码",
      "url": "https://www.sec.gov/Archives/edgar/data/804328/000080432826000128/qcom-20260927.htm",
      "publisher": "Qualcomm／美国证券交易委员会",
      "type": "上市公司资料",
      "locator": "10-K 封面，QCOM",
      "date": "2026年报",
      "checked": "2026-12-07"
    },
    "UT_VANCH": {
      "title": "唯捷创芯 · 证券及公司信息",
      "url": "https://www.sse.com.cn/assortment/stock/list/info/company/index.shtml?COMPANY_CODE=688153",
      "publisher": "上海证券交易所",
      "type": "交易所资料",
      "locator": "唯捷创芯（天津）电子技术股份有限公司",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_BL": {
      "title": "必联（LB-LINK）· 制造商主体",
      "url": "https://www.b-link.net.cn/about/49.html",
      "publisher": "深圳市必联电子有限公司",
      "type": "原厂资料",
      "locator": "公司与联系方式",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_WEI": {
      "title": "威健实业合并财报 · 上海威健的集团归属",
      "url": "https://www.weikeng.com.tw/files/CFS/2025Q4_merger.pdf#page=15",
      "publisher": "威健实业",
      "type": "上市公司披露",
      "locator": "PDF 第15页，合并子公司清单",
      "date": "2025年报",
      "checked": "2026-12-07"
    },
    "UT_WEIT": {
      "title": "威健实业 · 上市公司资料",
      "url": "https://www.twse.com.tw/pdf/ch/3033_ch.pdf#page=1",
      "publisher": "台湾证券交易所",
      "type": "交易所资料",
      "locator": "公司和代码 3033",
      "date": "在线资料",
      "checked": "2026-12-07"
    },
    "UT_AZ": {
      "title": "蔚蓝锂芯 · 向宇树和云深处供应电芯",
      "publisher": "江苏蔚蓝锂芯集团股份有限公司／巨潮资讯",
      "type": "上市公司披露",
      "url": "https://static.cninfo.com.cn/finalpage/2025-03-15/1222812069.PDF#page=3",
      "locator": "PDF 第2–3页，问题1、9",
      "date": "2025-03-14",
      "checked": "2026-12-07"
    },
    "UT_NANYA": {
      "title": "南亚科技 · 公司名称及证券代码",
      "publisher": "南亚科技股份有限公司",
      "type": "上市公司资料",
      "url": "https://www.nanya.com/tw/IR/35/%E5%85%AC%E5%8F%B8%E5%9F%BA%E6%9C%AC%E8%B3%87%E6%96%99",
      "locator": "公司基本资料与台湾证券交易所代码",
      "date": "在线资料",
      "checked": "2026-12-07"
    }
  });

  Object.assign(atlas.records.g1, {
    "10": {
      "summary": "G1 使用宇树快拆 13 串、9 Ah 电池包，宇树组包并开发 BMS。",
      "items": [
        {
          "name": "快拆电池包与 BMS",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "机型披露",
          "detail": "13 串描述串联电压结构，9 Ah 是整包容量。BMS 监测状态并做保护，整包的品牌不能识别电芯原厂。",
          "refs": [
            "G1",
            "UT_GPK",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "电池监控芯片和壳体",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "问询披露宇树做设计装配，G1 电池铭牌未公开板上监控或保护芯片清单。",
          "refs": [
            "UT_GPK",
            "UQ"
          ]
        }
      ],
      "refs": [
        "G1",
        "UT_GPK",
        "UQ",
        "UL"
      ],
      "four": [
        "电池包是可拆换的完整部件，G1 配置表列 13 串和 9 Ah。",
        "内部包括外购电芯、壳体和电池管理系统。电芯看 11，监控芯片原厂待核。",
        "宇树设计并组装电池包，开发 BMS，按需采购结构件。",
        "整包参数可由官网与拆机核对，壳体加工厂及电芯监测芯片缺少可核料号。"
      ],
      "division": "自研主导",
      "boundary": "宇树设计电池组件，自主装配并开发管理系统；电芯和部分结构件外购。"
    },
    "11": {
      "summary": "宇树外购 G1 电芯。蔚蓝锂芯确认向宇树供过电芯，尚未具体到 G1。",
      "items": [
        {
          "name": "G1 电芯原厂",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "整包铭牌和公开拆解均没有给出可验证的电芯制造商和料号。",
          "refs": [
            "G1",
            "UT_GPK",
            "UQ"
          ]
        },
        {
          "name": "机器人用电芯 · 蔚蓝锂芯",
          "company": "江苏蔚蓝锂芯集团股份有限公司",
          "ticker": "深交所 002245",
          "scope": "公司采购",
          "detail": "公司在业绩说明会上确认已向宇树供应电芯，未注明机器人型号、包容量或所用电芯料号。现有资料不能将其与宇树披露的代理商 Q 对应。",
          "refs": [
            "UT_AZ",
            "UT_CEL"
          ]
        },
        {
          "name": "电芯采购 · 供应商 Q",
          "company": "宇树问询回复中未具名的代理商",
          "ticker": "",
          "scope": "公司采购",
          "detail": "2023 年的采购表将 Q 列作锂电池、电芯代理商，既未披露原厂，也未按机器人机型分开。",
          "refs": [
            "UT_CEL"
          ]
        },
        {
          "name": "锂电池采购 · 供应商 O",
          "company": "宇树问询回复中未具名的企业",
          "ticker": "",
          "scope": "公司采购",
          "detail": "2022 年的采购项目只写“锂电池”。该项不足以确定电芯制造商或当前机型的采购渠道。",
          "refs": [
            "UT_CEL"
          ]
        }
      ],
      "refs": [
        "UQ",
        "UT_CEL",
        "G1",
        "UT_GPK",
        "UT_AZ"
      ],
      "four": [
        "电芯是电池包里实际储能的单元，由外部制造商生产。",
        "G1 有 13 串电池。串数和 9 Ah 容量不提供电芯品牌，也不能直接推出电芯总数量。",
        "宇树购入电芯，自行完成电池包设计装配与 BMS。",
        "蔚蓝锂芯已在业绩说明会上确认向宇树供应电芯，机型和料号未披露；宇树的问询另列匿名渠道。"
      ],
      "division": "外购成品",
      "boundary": "本项只看生产电能的电芯，宇树在下一环节组包。"
    },
    "12": {
      "summary": "宇树设计 G1 整机配电模块。具体降压芯片、保护芯片及板厂仍待核。",
      "items": [
        {
          "name": "整机配电和电源管理模块",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "公司披露工序",
          "detail": "拆机可见关节供电接口。宇树问询列出电源管理模块的设计、元件采购和委外贴片流程。",
          "refs": [
            "UQ",
            "UT_GLINK",
            "UL"
          ]
        },
        {
          "name": "芯片和功率管代理",
          "company": "威健国际贸易（上海）有限公司，集团为威健实业股份有限公司",
          "ticker": "母公司 台交所 3033",
          "scope": "公司采购",
          "detail": "公司采购表列威健代理芯片、MOS 管。没有 G1 整机配电板对应的型号或采购单。",
          "refs": [
            "UQB",
            "UT_WEI",
            "UT_WEIT"
          ]
        }
      ],
      "refs": [
        "UQ",
        "UQB",
        "UT_GLINK",
        "UL",
        "UT_WEI",
        "UT_WEIT"
      ],
      "four": [
        "配电板把电池电力分配给计算板、关节和外设。",
        "功率管负责开关，降压与保护器件负责匹配不同电源需求。G1 具体料号未能确认。",
        "宇树负责电源管理模块设计和功能软件，买元件并委托贴片。",
        "威健代理器件的交易能确认到宇树公司层面，不能指定到 G1 配电板。"
      ],
      "division": "自研主导",
      "boundary": "宇树开发配电电路及软件，采购功率器件、外协贴片。"
    },
    "13": {
      "summary": "G1 基础版无主动手。中邮列出的 EDU 手型包括宇树 Dex3-1 三指手、因时五指手和强脑 Revo 2 五指手。",
      "items": [
        {
          "name": "Dex3-1 三指手",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "特定配置",
          "detail": "G1 EDU 可选。拇指 3 个主动自由度，食指和中指各 2 个；是否带多点触觉阵列取决于配置。",
          "refs": [
            "G1",
            "UT_DEX",
            "UT_MODE",
            "UL"
          ]
        },
        {
          "name": "因时五指手",
          "company": "北京因时机器人科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "特定配置",
          "detail": "中邮第 9 页列出旗舰 C、D 均可配两只因时五指手。C 无触觉，D 带触觉。宇树的采购披露未将订单对应到具体批次。",
          "refs": [
            "UT_GOPT",
            "UT_HANDDEV",
            "UT_HAND",
            "CPG1P9",
            "CPG1P10"
          ]
        },
        {
          "name": "外购整手 · 睿尔曼",
          "company": "睿尔曼智能科技（北京）有限公司（采购披露名）",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "2024 年被列入宇树的灵巧手采购表，披露保留当年的签约主体名称，未注明手的料号和所装机型。",
          "refs": [
            "UT_HAND"
          ]
        },
        {
          "name": "外购整手 · 强脑",
          "company": "浙江强脑科技有限公司（采购披露名）",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "出现在 2025 年前三季度的外购灵巧手供应商表，未披露交付对应的具体机器人或手型。",
          "refs": [
            "UT_HAND"
          ]
        }
      ],
      "refs": [
        "G1",
        "UT_MODE",
        "UT_HAND",
        "UT_GOPT",
        "UT_DEX",
        "UL",
        "UT_HANDDEV",
        "CPG1P9",
        "CPG1P10"
      ],
      "four": [
        "G1 基础版无主动手。中邮列出的 EDU 手型包括宇树 Dex3-1 三指手、因时五指手和强脑 Revo 2 五指手。",
        "Dex3-1 有 3 指、7 个主动自由度，可选触觉阵列；宇树自研手部分电机、传动件和传感器可外购。",
        "自研手由宇树设计和组装；选因时手时宇树外购整手并接入腕部。",
        "中邮配置表列有因时和强脑手型。宇树也披露向两家公司采购整手，采购表未将订单对应至单台 G1。睿尔曼目前仅有公司采购证据。"
      ],
      "division": "混合分工",
      "boundary": "同一个手腕可以留空、安装宇树自研手，或安装外购整手。请按具体版本辨认。",
      "variants": [
        {
          "label": "G1 基础版",
          "division": "不适用",
          "boundary": "基础配置不带主动灵巧手。",
          "refs": [
            "G1"
          ]
        },
        {
          "label": "G1 EDU（无手）",
          "division": "不适用",
          "boundary": "未选择主动灵巧手的 EDU 不计本项。",
          "refs": [
            "G1"
          ]
        },
        {
          "label": "G1 EDU（Dex3-1）",
          "division": "自研主导",
          "boundary": "宇树设计和组装三指整手，部分内部零部件外购。",
          "refs": [
            "G1",
            "UT_DEX"
          ]
        },
        {
          "label": "G1 EDU（因时手）",
          "division": "外购成品",
          "boundary": "报告列出的旗舰 C、D 配因时五指手，宇树负责腕部集成。",
          "refs": [
            "UT_GOPT",
            "UT_HAND",
            "CPG1P9"
          ]
        },
        {
          "label": "G1 EDU（强脑 Revo 2）",
          "division": "外购成品",
          "boundary": "中邮第 9 页列有 Revo 2 Basic 及触觉配置，第 10 页展示手型。宇树的强脑采购记录未披露对应的订单和实装批次。",
          "refs": [
            "CPG1P9",
            "CPG1P10",
            "UT_HAND"
          ]
        }
      ]
    },
    "15": {
      "summary": "G1 的关节电机由宇树设计装配。基础版和 EDU 的最大膝关节扭矩分别为 90、120 N·m。",
      "items": [
        {
          "name": "内转子永磁同步电机",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "机型披露",
          "detail": "基础版和 EDU 均采用这类电机。整机的膝关节最大输出因版本而异，电机单独的连续额定扭矩未披露。",
          "refs": [
            "G1",
            "UQ",
            "UT_GSTR",
            "UL"
          ]
        },
        {
          "name": "磁环和磁钢",
          "company": "东莞市聚鑫磁材有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树在 2022 年向东莞聚鑫买过磁钢、磁环。该笔历史采购不能定位到后来量产的 G1，实际定转子与绕组加工厂待核。",
          "refs": [
            "UT_MAG"
          ]
        }
      ],
      "refs": [
        "G1",
        "UQ",
        "UT_GSTR",
        "UL",
        "UT_MAG"
      ],
      "four": [
        "宇树把高速内转子永磁同步电机装进关节，电机旋转后经减速器带动肢体。",
        "转子带磁钢，定子有线圈。能追溯到公司采购的磁材商，但未找到 G1 特定机位的磁钢或绕组厂。",
        "宇树确定电机设计，外购定制零件并自行装配，再集成进关节。",
        "官网的 90／120 N·m 是膝关节最大输出扭矩，不能当成裸电机额定扭矩，也不能套到全身各关节。"
      ],
      "division": "自研主导",
      "boundary": "电机设计和装配由宇树负责，磁钢等零件定制采购。",
      "variants": [
        {
          "label": "G1 基础版",
          "division": "自研主导",
          "boundary": "官网膝关节最大输出 90 N·m。",
          "refs": [
            "G1",
            "UQ"
          ]
        },
        {
          "label": "G1 EDU（无手）",
          "division": "自研主导",
          "boundary": "EDU 官网膝关节最大输出 120 N·m。",
          "refs": [
            "G1",
            "UQ"
          ]
        },
        {
          "label": "G1 EDU（Dex3-1）",
          "division": "自研主导",
          "boundary": "EDU 官网膝关节最大输出 120 N·m。",
          "refs": [
            "G1",
            "UQ"
          ]
        },
        {
          "label": "G1 EDU（因时手）",
          "division": "自研主导",
          "boundary": "EDU 官网膝关节最大输出 120 N·m。",
          "refs": [
            "G1",
            "UQ"
          ]
        }
      ]
    },
    "16": {
      "summary": "G1 官方列双编码器，宇树设计测角模块；读角芯片及对应磁环的原厂待核。",
      "items": [
        {
          "name": "关节双编码器",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "机型披露",
          "detail": "官网确认两个版本均采用双编码器。编码器精度、读角芯片型号和各轴安装位置应按实际关节核实。",
          "refs": [
            "G1",
            "UQ",
            "G1J",
            "UL"
          ]
        },
        {
          "name": "磁环和磁钢",
          "company": "东莞市聚鑫磁材有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "采购表有磁环、磁钢，没有 G1 编码器型号。磁性材料供方和读角芯片原厂是两个不同环节。",
          "refs": [
            "UT_MAG"
          ]
        }
      ],
      "refs": [
        "G1",
        "UQ",
        "G1J",
        "UL",
        "UT_MAG"
      ],
      "four": [
        "编码器持续反馈关节转到哪个角度，供控制器纠正动作。",
        "G1 和 G1 EDU 的配置表都列“双编码器”。读角芯片、磁环和具体两路安装位置没有完整公开零件号。",
        "宇树设计模块和测角软件，采购元件并委托贴片。",
        "双编码器落实到机型，磁材供货只能从历史公司级采购查证。"
      ],
      "division": "自研主导",
      "boundary": "宇树自行设计编码器及功能软件，元件外购，贴片外协。"
    },
    "17": {
      "summary": "宇树设计 G1 驱动板和控制软件，样机板上核心器件标志被遮，芯片原厂待核。",
      "items": [
        {
          "name": "小腿小关节电机驱动板",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "实物可见驱动电子板，板上芯片的供应商和料号缺乏可辨认的标记。",
          "refs": [
            "UT_GDR",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "芯片和功率管代理",
          "company": "威健国际贸易（上海）有限公司，集团为威健实业股份有限公司",
          "ticker": "母公司 台交所 3033",
          "scope": "公司采购",
          "detail": "公司曾经通过这家代理采购芯片和 MOS 管，但 G1 膝部驱动板所用型号未披露。",
          "refs": [
            "UQB",
            "UT_WEI",
            "UT_WEIT"
          ]
        },
        {
          "name": "贴片加工",
          "company": "杭州锐锋电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "曾供应贴片服务，缺对应 G1 关节驱动板的加工记录。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "UT_GDR",
        "UQ",
        "UL",
        "UQB",
        "UT_WEI",
        "UT_WEIT",
        "UT_SMT"
      ],
      "four": [
        "关节驱动器把目标动作换成电机的三相电流，让电机按要求出力。",
        "驱动板需要控制芯片、功率管等。中邮记录核心器件丝印受遮挡，未能核定 MCU、栅极驱动和 MOS 管原厂。",
        "宇树设计板和驱动软件并采购器件，贴片由外部完成。",
        "拆机证明 G1 有这块板。威健的器件代理、杭州锐锋的贴片均只确认到公司采购。"
      ],
      "division": "自研主导",
      "boundary": "整机厂掌握驱动板与驱动软件设计，外购元件、委托贴片。"
    },
    "18": {
      "summary": "宇树设计并装配骨架。G1 小腿可见金属连杆，公开采购表能查到加工商，尚不能逐件对到这台样机。",
      "items": [
        {
          "name": "机身承力件与小腿连杆",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "小腿连杆用于传力，承力结构支撑关节和机身。公开实物与采购资料都未列这台样机各金属件的原厂标识。",
          "refs": [
            "UT_GSTR",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "转轴、连杆与行星架",
          "company": "宁波一创金属科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树直接采购金属结构件；订单汇总到公司，未标单台机型或腿部位置。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "外壳与行星架",
          "company": "浙江天雕精密制造有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "直接供过外壳、行星架，分别起保护和承载传动件的作用，机型或料号未披露。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "金属支架与轴承端力臂",
          "company": "深圳市凯达丰精密五金制品有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "采购项包括承力支架、轴承端力臂。公司披露未将其绑定到某款机器人。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "行星架与壳体",
          "company": "深圳市富顿林电子有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "在 2023 年供过行星架、壳体，具体使用在哪一款机型未公开。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "壳体与护罩",
          "company": "深圳市坪山新区裕进康五金制品厂",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "历史采购披露列出壳体、护罩，未标对应模型或安装位置。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "注塑和机加工",
          "company": "余姚市达铭精密模具科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树购过注塑、机加工服务。不能据此指认样机壳体加工厂。",
          "refs": [
            "UT_SMT"
          ]
        },
        {
          "name": "注塑加工",
          "company": "嘉善县陶庄镇菱兴塑料五金厂",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "列在宇树注塑外协表内，具体外壳订单和机型未披露。",
          "refs": [
            "UT_SMT"
          ]
        },
        {
          "name": "表面处理",
          "company": "杭州锦绍机械科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树采购过金属件表面处理服务，无法定位到某台机器人或某件承力骨架。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "UT_GSTR",
        "UQ",
        "UQM",
        "UL",
        "UT_SMT"
      ],
      "four": [
        "宇树负责整机骨架和肢体结构的设计装配，外部公司提供按图加工的零件。",
        "G1 拆机可见铝合金承力件和小腿连杆。宇树采购过宁波一创的连杆、浙江天雕的外壳和凯达丰的支架。",
        "宇树定形状、尺寸和装配关系，把定制零件装成整机。",
        "拆机能看清结构。八家加工商对应的是宇树公司采购，未能与 G1 具体零件号一一匹配。"
      ],
      "division": "自研主导",
      "boundary": "结构设计、总装由宇树主导，零件按图定制，机加工、注塑及表面处理均可能由外协完成。"
    },
    "19": {
      "summary": "G1 膝关节用铜质均热结构把热导入机身，腰关节另见小型风扇。",
      "items": [
        {
          "name": "膝部均热件和腰部散热风扇",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "膝部铜件将热向周边承力结构摊开，腰部风扇主动排热。主处理器使用的风扇另看 05。",
          "refs": [
            "UT_GHEAT",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "均热板与风扇原厂",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "拆解呈现两种关节的散热结构，均热件和风扇的制造方未予识别。",
          "refs": [
            "UT_GHEAT"
          ]
        }
      ],
      "refs": [
        "UT_GHEAT",
        "UQ",
        "UL"
      ],
      "four": [
        "膝部散热结构带走电机及驱动电路产生的热。",
        "中邮记录膝部用铜质均热件和导热带，腰部另有离心风扇。",
        "宇树设计结构及导热路径、定制散热件并自行装配。",
        "可核实样机采用的散热方式，暂缺材料供应商、散热件料号和关节持续工况的温升曲线。"
      ],
      "division": "自研主导",
      "boundary": "宇树做关节散热设计和装配，按图采购导热件，风扇及均热板厂商待核。"
    },
    "20": {
      "summary": "G1 线束穿过中空关节，拆解能确认 XT30 电源接口。端子原厂和线束厂待核至单机。",
      "items": [
        {
          "name": "机内线束与 XT30 电源接口",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "沿躯干、腿部走线。导线需要在关节弯曲时保持连接，端子料号与耐弯折寿命未查到。",
          "refs": [
            "UT_GLINK",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "定制线材",
          "company": "杭州创奇电子有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树向其采购定制线材，采购表没有列机器人型号、线束料号或内部端子品牌。",
          "refs": [
            "UT_SMT"
          ]
        },
        {
          "name": "贴片加工",
          "company": "杭州锐锋电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "除贴片外，公司也承接宇树线材定制。工厂加工线缆与生产连接器端子是两道不同工序。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "UT_GLINK",
        "UQ",
        "UT_SMT",
        "UL"
      ],
      "four": [
        "线束把电力和信号送到各关节，G1 的线路穿过中空关节。",
        "公开拆解列 XT30 电源接口与 CAN 信号线；仅凭接口名称无法判定这批端子的实际工厂。",
        "宇树设计线束、走线路径和装配，向外采购定制线材与连接件。",
        "杭州创奇和杭州锐锋有公司级线材采购证据，暂缺对应这台 G1 的线束料号。"
      ],
      "division": "自研主导",
      "boundary": "宇树设计线束及布线路径，按要求定制零件并装配。"
    },
    "02": {
      "summary": "基础版拆机看到 RealSense D435i 深度相机，内置 D4 视觉芯片。",
      "items": [
        {
          "name": "D435i 深度相机",
          "company": "RealSense, Inc.，现属康耐视（Cognex Corporation）",
          "ticker": "母公司 NASDAQ: CGNX",
          "scope": "单台样机",
          "detail": "左右红外相机用于测深，彩色相机提供颜色。RealSense 于 2025 年从英特尔分拆，康耐视于 2026 年 12 月 1 日完成收购。",
          "refs": [
            "UT_RS",
            "UT_SPIN",
            "UT_CG",
            "UT_GSEN",
            "G1T"
          ]
        },
        {
          "name": "相机内的视觉芯片 D4",
          "company": "RealSense, Inc.，现属康耐视（Cognex Corporation）",
          "ticker": "母公司 NASDAQ: CGNX",
          "scope": "型号手册",
          "detail": "D4 在相机内部计算深度，减轻整机主处理器的工作。手册也列有 IMU，它只随相机运动。",
          "refs": [
            "UT_RS",
            "UT_CG"
          ]
        },
        {
          "name": "光学相机代理",
          "company": "上海曜励电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树披露它代理国际品牌深度相机，未给出能对应这台 D435i 的订单。",
          "refs": [
            "UT_CAM"
          ]
        },
        {
          "name": "光学相机供货",
          "company": "思翼科技（深圳）有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树列为公司级光学相机供应商，资料未注明所供相机对应哪种机器人。",
          "refs": [
            "UT_CAM"
          ]
        }
      ],
      "refs": [
        "G1",
        "UT_GSEN",
        "UT_CAM",
        "UT_RS",
        "UT_SPIN",
        "UT_CG",
        "G1T"
      ],
      "four": [
        "头部相机由 RealSense 提供，可同步得到彩色画面和正前方的距离图。",
        "D435i 内置 D4 处理左右图像，另有相机自己的惯性传感器。",
        "宇树选择现成相机，负责在机器人上的安装和接入。",
        "中邮识别了基础版实物。产品品牌、当前母公司和卖给宇树的渠道分别有不同证据。"
      ],
      "division": "外购成品",
      "boundary": "这里按已拆出的 G1 基础版深度相机归类。问询期内宇树人形机使用外购光学相机，代理链未匹配至单台。"
    },
    "04": {
      "summary": "计算接口板由宇树设计，板上桥接芯片及贴片厂未落实到 G1。",
      "items": [
        {
          "name": "计算平台接口板",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "公司披露工序",
          "detail": "宇树把接口模块单列在计算平台内。公开的 G1 主板照片不足以反推出桥接芯片品牌。",
          "refs": [
            "UQ",
            "UT_GBRD",
            "UL"
          ]
        },
        {
          "name": "贴片加工",
          "company": "杭州锐锋电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "曾为宇树做贴片。未见能够把 G1 计算接口板指定给它的板号或加工单。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "UQ",
        "UT_GBRD",
        "UL",
        "UT_SMT"
      ],
      "four": [
        "计算接口板把来自相机等外设的数据接到机内电脑。",
        "桥接芯片和接插件承担信号转接，G1 基础样机没有公开可核对的芯片型号。",
        "宇树做电路设计，买元件、委托贴片，再接入整机。",
        "问询明确的是部件分工。G1 主板拆解没有给出每块接口板的板号或制造厂。"
      ],
      "division": "自研主导",
      "boundary": "公司披露接口设计和功能由宇树掌握，元件外购、贴片外协。"
    },
    "05": {
      "summary": "基础版处理器上有铝散热片和风扇，拆解另列 EDU 主板增加均热板。",
      "items": [
        {
          "name": "处理器散热组件",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "散热片扩大换热面积，风扇带走热量。中邮将 EDU 的主板均热板单列，关节散热另见 19。",
          "refs": [
            "UT_GHEAT",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "风扇与均热板制造商",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "公开拆解描述形态和安装位置，零件的铭牌、采购订单均未公开。",
          "refs": [
            "UT_GHEAT"
          ]
        }
      ],
      "refs": [
        "UQ",
        "UT_GHEAT",
        "UL"
      ],
      "four": [
        "宇树把散热结构装在主控板上，帮助处理器持续工作。",
        "基础版样机有铝制散热片和风扇。中邮另列 EDU 主板带均热板。",
        "宇树设计导热路径，按规格向外定制散热件，自行装配。",
        "拆解可区分两种结构，但没有风扇、均热板的供应商标志或持续满载温度曲线。"
      ],
      "division": "自研主导",
      "boundary": "宇树设计计算平台散热、定制零件并装配。各版本的热控配件原厂尚未具名。",
      "variants": [
        {
          "label": "G1 基础版",
          "division": "自研主导",
          "boundary": "基础版拆见铝散热片和风扇。散热件加工厂待核。",
          "refs": [
            "UT_GHEAT",
            "UQ"
          ]
        },
        {
          "label": "G1 EDU（无手）",
          "division": "自研主导",
          "boundary": "中邮另列 EDU 主板增加均热板，未进一步按手型区分散热结构。",
          "refs": [
            "UT_GHEAT",
            "UQ"
          ]
        },
        {
          "label": "G1 EDU（Dex3-1）",
          "division": "自研主导",
          "boundary": "中邮另列 EDU 主板增加均热板，未进一步按手型区分散热结构。",
          "refs": [
            "UT_GHEAT",
            "UQ"
          ]
        },
        {
          "label": "G1 EDU（因时手）",
          "division": "自研主导",
          "boundary": "中邮另列 EDU 主板增加均热板，未进一步按手型区分散热结构。",
          "refs": [
            "UT_GHEAT",
            "UQ"
          ]
        }
      ]
    },
    "06": {
      "summary": "基础版主板焊有江波龙 FORESEE 品牌的 64 GB 闪存。",
      "items": [
        {
          "name": "FORESEE 64 GB 持久存储",
          "company": "深圳市江波龙电子股份有限公司",
          "ticker": "深交所创业板 301308",
          "scope": "单台样机",
          "detail": "中邮第 27 页列明一颗江波龙 FORESEE FEMDNN064G-58AAA，容量 64 GB，用于断电存储。图表 20 标示板上位置。",
          "refs": [
            "UT_GBRD",
            "LSI"
          ]
        },
        {
          "name": "内部 NAND 与交付渠道",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "存储器品牌可读，封装内采用的 NAND 晶圆未拆出，也没有对应到具体订单。",
          "refs": [
            "UT_GBRD",
            "UQ"
          ]
        }
      ],
      "refs": [
        "UT_GBRD",
        "UQ",
        "LSI"
      ],
      "four": [
        "基础版样机的存储器来自江波龙，关机后仍保留系统、地图和日志。",
        "拆解正文列为 FORESEE FEMDNN064G-58AAA，容量 64 GB。",
        "宇树外购存储模块并接入计算平台。",
        "能确认到一台主板上的封装，尚未核实其他批次、内部 NAND 厂和采购渠道。"
      ],
      "division": "外购成品",
      "boundary": "持久存储按外购模组归类。拆机识别到存储器品牌，实际经销商和内部 NAND 晶圆来源待核。"
    },
    "07": {
      "summary": "宇树开发 G1 的平衡和步态控制。公司披露运控采用外购核心板并集成自研系统；G1 的板号、板厂及是否独立设板仍待核。",
      "items": [
        {
          "name": "运动控制系统",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "公司披露工序",
          "detail": "宇树的 G1 开发示例展示姿态和关节状态读数。软件能运行的事实无法确定它运行在哪一块独立板上。",
          "refs": [
            "UT_MODE",
            "UT_GSDK",
            "UL"
          ]
        },
        {
          "name": "核心板供应商 A",
          "company": "宇树问询回复中未具名的企业",
          "ticker": "",
          "scope": "公司采购",
          "detail": "公司买过计算核心板，但采购表把不同用途的板合并披露。",
          "refs": [
            "UQB"
          ]
        },
        {
          "name": "核心板代理",
          "company": "上海曜励电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "采购品类列有核心板，无法用这条记录确定某机型或某块运控板的交付者。",
          "refs": [
            "UQB"
          ]
        }
      ],
      "refs": [
        "UT_MODE",
        "UT_GSDK",
        "UQB",
        "UL"
      ],
      "four": [
        "运控计算模块读取机器人的姿态，再算出每个关节下一步怎么动。",
        "中邮样机背部主板的主处理器列为 RK3588S，独立运控板的料号和板厂仍待核。",
        "宇树开发并集成运动控制系统，决定何时调整膝、髋和踝。",
        "公司采购表能识别匿名 A 和上海曜励这两个核心板渠道，未拆分机型或主计算与运控用途。"
      ],
      "division": "混合分工",
      "boundary": "公司通用工序为外购核心板、集成自研运控软件。G1 使用哪块板及谁供板仍待核。"
    },
    "08": {
      "summary": "G1 拆解列出 CAN 关节通信。接口板由宇树设计，具体总线芯片品牌未披露。",
      "items": [
        {
          "name": "关节 CAN 通信接口",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "CAN 是通信用的总线名称。公开拆解解释线路走向，识别不到收发芯片原厂或版本。",
          "refs": [
            "UT_GLINK",
            "UT_MODE",
            "UL"
          ]
        },
        {
          "name": "贴片加工",
          "company": "杭州锐锋电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "杭州锐锋给宇树做过贴片。现有资料没有把这次加工定位到 G1 运控接口板。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "UT_GLINK",
        "UT_MODE",
        "UL",
        "UT_SMT"
      ],
      "four": [
        "控制接口把躯干发出的动作指令送到关节，再收回位置等信息。",
        "G1 拆解列出 CAN 总线，未读出总线收发器的芯片厂牌。",
        "宇树设计运控接口和软件，外购电子元件，委托工厂贴片。",
        "总线在拆解中可核。某一家贴片厂或芯片厂对应这块板，还没有板号证据。"
      ],
      "division": "自研主导",
      "boundary": "按运控接口设计归类。板上元件外购，贴片外协。"
    },
    "09": {
      "summary": "本体 IMU 模组由宇树设计，内部陀螺仪和加速度计原厂未确认。",
      "items": [
        {
          "name": "本体 IMU 模组",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "公司披露工序",
          "detail": "宇树开发资料可读取本体惯性信息。问询说明了如何制造这类模块，未列 G1 机身内具体芯片。",
          "refs": [
            "UT_MODE",
            "UT_GSDK",
            "UL"
          ]
        },
        {
          "name": "陀螺仪和加速度计芯片",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "深度相机 D435i 的手册仅证明相机含 IMU。核实躯干芯片需本体板上的可读料号。",
          "refs": [
            "UT_MODE",
            "UT_RS",
            "UT_GSDK"
          ]
        }
      ],
      "refs": [
        "UT_MODE",
        "UT_GSDK",
        "UL",
        "UT_RS"
      ],
      "four": [
        "躯干惯性测量单元感知转动和加速度，为判断倾倒提供输入。",
        "本体陀螺仪、加速度计芯片未落实到品牌；D435i 自带另外一套相机用 IMU。",
        "模组电路由宇树设计，惯性元器件外购，贴装交给外协厂。",
        "G1 的开发示例读取本体姿态等数据。软件字段和相机内置 IMU 都不能证明本体芯片型号。"
      ],
      "division": "自研主导",
      "boundary": "宇树设计本体惯性测量模组，采购器件、委外贴片。"
    }
  });

  Object.assign(atlas.records.go2, {
    "10": {
      "summary": "Go2 的电池包和电池管理系统由宇树负责。AIR、PRO、X 列 8 Ah，EDU 列 15 Ah。",
      "items": [
        {
          "name": "可替换电池包与 BMS",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "机型披露",
          "detail": "原厂将 8 Ah 标准包命名为 BT2-05、15 Ah 长续航包命名为 BT2-06，并明确披露 BMS 自行开发。",
          "refs": [
            "GO",
            "UT_GBAT",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "样机标准包 BT2-05",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "8 Ah 标准包铭牌写有额定电压 29.6 V、能量 236.8 Wh，可将样机与标准包对应。",
          "refs": [
            "GOT",
            "UL"
          ]
        },
        {
          "name": "保护芯片和包壳加工厂",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "公开的电池规格、铭牌和采购表未把两种包的监测芯片或壳体指向具名原厂。",
          "refs": [
            "UT_GBAT",
            "UQ"
          ]
        }
      ],
      "refs": [
        "GO",
        "UT_GBAT",
        "UQ",
        "UL",
        "GOT"
      ],
      "four": [
        "宇树提供标准包和长续航包，可从机器狗机身更换。",
        "标准包 8 Ah，长续航包 15 Ah。两种电池包内部的电芯及监控芯片原厂仍待核。",
        "宇树设计和组装电池包，并自行开发记录电量、监控充放电的 BMS。",
        "官网给出分版本的配置。拆机可读出一块标准包 BT2-05 的 29.6 V、236.8 Wh 铭牌。"
      ],
      "division": "自研主导",
      "boundary": "宇树负责电池包及 BMS，电芯和部分结构件外购。",
      "variants": [
        {
          "label": "Go2 AIR",
          "division": "自研主导",
          "boundary": "官网配置为 8 Ah 标准包。",
          "refs": [
            "GO",
            "UT_GBAT"
          ]
        },
        {
          "label": "Go2 PRO",
          "division": "自研主导",
          "boundary": "官网配置为 8 Ah 标准包。",
          "refs": [
            "GO",
            "UT_GBAT"
          ]
        },
        {
          "label": "Go2 X",
          "division": "自研主导",
          "boundary": "官网配置为 8 Ah 标准包。",
          "refs": [
            "GO",
            "UT_GBAT"
          ]
        },
        {
          "label": "Go2 EDU",
          "division": "自研主导",
          "boundary": "官网配置为 15 Ah 长续航包。",
          "refs": [
            "GO",
            "UT_GBAT"
          ]
        }
      ]
    },
    "11": {
      "summary": "Go2 电芯外购。蔚蓝锂芯确认向宇树供货，8 Ah 和 15 Ah 两种包的实际电芯原厂均待核。",
      "items": [
        {
          "name": "Go2 动力电芯原厂",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "标准包铭牌给出电压、容量，不能据此还原原厂和料号。时钟备用电池也不能用作动力电芯供应证据。",
          "refs": [
            "UT_GBAT",
            "GOT",
            "UQ"
          ]
        },
        {
          "name": "机器人用电芯 · 蔚蓝锂芯",
          "company": "江苏蔚蓝锂芯集团股份有限公司",
          "ticker": "深交所 002245",
          "scope": "公司采购",
          "detail": "公司在业绩说明会上确认已向宇树供应电芯，未注明机器人型号、包容量或所用电芯料号。现有资料不能将其与宇树披露的代理商 Q 对应。",
          "refs": [
            "UT_AZ",
            "UT_CEL"
          ]
        },
        {
          "name": "电芯采购 · 供应商 Q",
          "company": "宇树问询回复中未具名的代理商",
          "ticker": "",
          "scope": "公司采购",
          "detail": "2023 年的采购表将 Q 列作锂电池、电芯代理商，既未披露原厂，也未按机器人机型分开。",
          "refs": [
            "UT_CEL"
          ]
        },
        {
          "name": "锂电池采购 · 供应商 O",
          "company": "宇树问询回复中未具名的企业",
          "ticker": "",
          "scope": "公司采购",
          "detail": "2022 年的采购项目只写“锂电池”。该项不足以确定电芯制造商或当前机型的采购渠道。",
          "refs": [
            "UT_CEL"
          ]
        }
      ],
      "refs": [
        "GO",
        "UT_GBAT",
        "UQ",
        "UT_CEL",
        "GOT",
        "UT_AZ"
      ],
      "four": [
        "Go2 标准与长续航电池包均用外购电芯。",
        "两种包的电芯型号和制造厂未公开绑定。充电头网另拆到主板时钟电池，和动力电芯用途不同。",
        "宇树选择电芯、组包装入机身，并开发 BMS。",
        "蔚蓝锂芯已在业绩说明会上确认向宇树供应电芯，机型和料号未披露；宇树的问询另列匿名渠道。"
      ],
      "division": "外购成品",
      "boundary": "电芯外购，宇树负责整包。按一个容量或电池外壳不能识别电芯制造者。"
    },
    "12": {
      "summary": "Go2 整机配电模块由宇树设计。样机核心板上有瑞芯微电源芯片，整机配电芯片仍待核。",
      "items": [
        {
          "name": "整机配电模块",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "公司披露工序",
          "detail": "宇树负责设计和控制软件，板上的具体电源管理芯片和贴片供应商未按机型公布。",
          "refs": [
            "UQ",
            "GOT",
            "UL"
          ]
        },
        {
          "name": "核心板局部供电 RK806-1",
          "company": "瑞芯微电子股份有限公司",
          "ticker": "上交所 603893",
          "scope": "单台样机",
          "detail": "RK806-1 装在计算核心板，提供多路低压电源。不能用它确认整机配电板供应关系。",
          "refs": [
            "GOT",
            "RKI"
          ]
        },
        {
          "name": "芯片和功率管代理",
          "company": "威健国际贸易（上海）有限公司，集团为威健实业股份有限公司",
          "ticker": "母公司 台交所 3033",
          "scope": "公司采购",
          "detail": "威健代理过芯片及功率管，没有证据将订单对应到图中的 Go2 配电模块。",
          "refs": [
            "UQB",
            "UT_WEI",
            "UT_WEIT"
          ]
        }
      ],
      "refs": [
        "UQ",
        "GOT",
        "UQB",
        "UL",
        "RKI",
        "UT_WEI",
        "UT_WEIT"
      ],
      "four": [
        "配电模块分配整机用电，核心板上另有芯片专门给处理器等供电。",
        "样机的核心板电源芯片是瑞芯微 RK806-1。另有降压器件标记经打磨，尚未识别。",
        "宇树做整机电源管理电路和软件，采购元件，贴片外协。",
        "拆机确认 RK806-1 所在位置。威健的公司级采购也无法指明整机配电板的原厂芯片。"
      ],
      "division": "自研主导",
      "boundary": "整机配电板由宇树设计，外购器件、委外贴片。核心板电源管理是局部供电。"
    },
    "13": {
      "summary": "Go2 四个标准配置均无灵巧手。外挂机械臂和夹爪按附件另看。",
      "items": [
        {
          "name": "D1 机械臂与夹爪",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "外接附件",
          "detail": "哈佛团队在一台 EDU Plus 上加装宇树 D1。它是机器狗背部外接的末端工具，不能记成四足机器狗自带灵巧手。",
          "refs": [
            "UT_HC",
            "UT_GOACC",
            "UL"
          ]
        }
      ],
      "refs": [
        "GO",
        "UT_GOACC",
        "UT_HC",
        "UL"
      ],
      "four": [
        "Go2 的标准本体没有主动手，足端结构在 Q01。",
        "外挂机械臂可以带夹爪。例如哈佛实验平台使用宇树 D1 机械臂与夹爪。",
        "宇树给机背附件提供安装接口，具体加装组合由用户或项目选择。",
        "原厂列小型机械臂附件；高校具体记录证明实验配置，不代表 AIR、PRO、X 或 EDU 的标准本体。"
      ],
      "division": "不适用",
      "boundary": "四足本体靠四个足端接地，标准整机没有人形机器人的腕部主动手。",
      "variants": [
        {
          "label": "Go2 AIR",
          "division": "不适用",
          "boundary": "标准四足本体没有腕部主动手。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 PRO",
          "division": "不适用",
          "boundary": "标准四足本体没有腕部主动手。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 X",
          "division": "不适用",
          "boundary": "标准四足本体没有腕部主动手。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 EDU",
          "division": "不适用",
          "boundary": "标准四足本体没有腕部主动手。",
          "refs": [
            "GO"
          ]
        }
      ]
    },
    "15": {
      "summary": "Go2 每条腿三个电驱动关节，全机共 12 个。拆开可见宇树设计装配的无刷电机。",
      "items": [
        {
          "name": "腿部无刷关节电机",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "Simplexity 拆出集成的无刷电机和行星减速机构。裸电机负责旋转，末端输出还取决于减速器。",
          "refs": [
            "GOJ",
            "GO",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "磁环和磁钢",
          "company": "东莞市聚鑫磁材有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树采购过磁钢、磁环，品类与电机相符。但披露年份和零件号不能证明 Go2 这 12 个关节由它供磁材。",
          "refs": [
            "UT_MAG"
          ]
        }
      ],
      "refs": [
        "GOJ",
        "UQ",
        "GO",
        "UL",
        "UT_MAG"
      ],
      "four": [
        "每条腿用三个电机带动不同方向的关节，全身共 12 个。",
        "样机拆出定子、永磁转子与行星减速机构，绕组和磁钢原厂未从机上读出。",
        "宇树设计和装配电机，对外定制部分零件。",
        "电机结构有独立拆机。东莞聚鑫只在历史公司采购表可见，尚不能将它指定成 Go2 电机配套。"
      ],
      "division": "自研主导",
      "boundary": "宇树按自身设计采购定制零件，装配电机并与减速器、编码器和驱动板组成关节。"
    },
    "16": {
      "summary": "Go2 关节样机见磁性绝对编码器，测角板由宇树设计；读角芯片原厂未读出。",
      "items": [
        {
          "name": "电机轴磁性绝对编码器",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "独立拆机观察到磁极环和测角电路。文中对可能采用的芯片原理有推断，实际芯片品牌与制程待核。",
          "refs": [
            "GOJ",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "磁环和磁钢",
          "company": "东莞市聚鑫磁材有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "出现在 2022 年公司采购表的磁材厂。型号、年份和具体 Go2 机位尚未对应。",
          "refs": [
            "UT_MAG"
          ]
        }
      ],
      "refs": [
        "GOJ",
        "UQ",
        "UL",
        "UT_MAG"
      ],
      "four": [
        "磁性编码器感知转轴位置，给关节控制器提供反馈。",
        "样机在电机轴上有磁极环，配合读角电路得到绝对位置。具体磁传感方案及芯片未具名。",
        "宇树设计编码器与软件，采购电子元件并安排贴片。",
        "磁环结构来自 Go2 拆机；有磁材采购记录仍不足以确认每只关节的磁环厂。"
      ],
      "division": "自研主导",
      "boundary": "编码器硬件和功能设计由宇树负责，元器件外购、贴片外协。"
    },
    "17": {
      "summary": "Go2 每个拆见的关节里有本地电机驱动板。宇树设计驱动软硬件，板上功率器件品牌待核。",
      "items": [
        {
          "name": "关节内嵌电机驱动板",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "驱动板装在执行器壳体内，与编码器和绕组相连。FOC 根据转子位置调节电流，让关节按目标出力。",
          "refs": [
            "GOJ",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "芯片和功率管代理",
          "company": "威健国际贸易（上海）有限公司，集团为威健实业股份有限公司",
          "ticker": "母公司 台交所 3033",
          "scope": "公司采购",
          "detail": "曾代理芯片、功率管给宇树，无法据此识别 Go2 关节板的 MOS 管原厂。",
          "refs": [
            "UQB",
            "UT_WEI",
            "UT_WEIT"
          ]
        },
        {
          "name": "贴片加工",
          "company": "杭州锐锋电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "已核实做过贴片服务，具体是否贴装该 Go2 关节板仍待核。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "GOJ",
        "UQ",
        "UL",
        "UQB",
        "UT_WEI",
        "UT_WEIT",
        "UT_SMT"
      ],
      "four": [
        "关节内置驱动板直接连接电机绕组，就近调节电流和转矩。",
        "独立拆解辨认出磁场定向控制（FOC）方案。功率管、控制 MCU 和栅极驱动的原厂没有列出。",
        "宇树掌握驱动硬件和软件，元器件外购、贴片外协。",
        "可核对的是一台 Go2 执行器的布局。公司采购记录缺少特定关节的板号。"
      ],
      "division": "自研主导",
      "boundary": "宇树设计电路和驱动软件，采购器件并委外贴片。"
    },
    "18": {
      "summary": "Go2 拆机见带加强筋的聚合物机身和金属关节壳。宇树做结构设计，具体零件厂仍只能追到公司采购。",
      "items": [
        {
          "name": "机身骨架和关节壳",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "拆机能看到机壳内部加强筋、腿部传动和机加工关节壳。照片未给出各件的加工厂标。",
          "refs": [
            "GOJ",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "转轴、连杆与行星架",
          "company": "宁波一创金属科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树直接采购金属结构件；订单汇总到公司，未标单台机型或腿部位置。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "外壳与行星架",
          "company": "浙江天雕精密制造有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "直接供过外壳、行星架，分别起保护和承载传动件的作用，机型或料号未披露。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "金属支架与轴承端力臂",
          "company": "深圳市凯达丰精密五金制品有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "采购项包括承力支架、轴承端力臂。公司披露未将其绑定到某款机器人。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "行星架与壳体",
          "company": "深圳市富顿林电子有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "在 2023 年供过行星架、壳体，具体使用在哪一款机型未公开。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "壳体与护罩",
          "company": "深圳市坪山新区裕进康五金制品厂",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "历史采购披露列出壳体、护罩，未标对应模型或安装位置。",
          "refs": [
            "UQM"
          ]
        },
        {
          "name": "注塑和机加工",
          "company": "余姚市达铭精密模具科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树购过注塑、机加工服务。不能据此指认样机壳体加工厂。",
          "refs": [
            "UT_SMT"
          ]
        },
        {
          "name": "注塑加工",
          "company": "嘉善县陶庄镇菱兴塑料五金厂",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "列在宇树注塑外协表内，具体外壳订单和机型未披露。",
          "refs": [
            "UT_SMT"
          ]
        },
        {
          "name": "表面处理",
          "company": "杭州锦绍机械科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树采购过金属件表面处理服务，无法定位到某台机器人或某件承力骨架。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "GOJ",
        "UQ",
        "UQM",
        "UL",
        "UT_SMT"
      ],
      "four": [
        "整机厂负责四足本体和各腿的装配关系。",
        "样机的聚合物机身由内部加强筋提高刚度，关节外壳有机加工铝件。",
        "宇树设计结构，按要求定制零件，再自行装配。",
        "直接拆机可确认材料与形态。公司级供应商表分别列了金属件和加工服务，无法逐一锁定到 Go2。"
      ],
      "division": "自研主导",
      "boundary": "宇树设计和装配整机骨架，采购定制机械件和加工服务。"
    },
    "19": {
      "summary": "Go2 四个版本官网都列关节热管辅助散热。宇树设计装配，热管制造商待核。",
      "items": [
        {
          "name": "关节热管",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "机型披露",
          "detail": "持续活动时帮助把关节内热量传到更容易散热的位置。厂家配置表未列每个关节的热管型号，也未给出持续扭矩热测试。",
          "refs": [
            "GO",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "热管加工厂",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "公司问询与 Go2 规格表都没有给出热管原厂或和机型对应的订单。",
          "refs": [
            "UQ",
            "GO"
          ]
        }
      ],
      "refs": [
        "GO",
        "UQ",
        "UL"
      ],
      "four": [
        "热管沿关节传热，帮助电机和电子件释放热量。",
        "四个版本均列关节热管辅助散热，具体管材和热管原厂未披露。",
        "宇树制定散热结构并按图采购零件，自行装配。",
        "官网证实配备热管。核心板上拆出的另一根热管只能作为 05 项的实物证据。"
      ],
      "division": "自研主导",
      "boundary": "关节热控部分由宇树设计、定制零件、自主装配。"
    },
    "20": {
      "summary": "Go2 膝关节内部走线，拆机可见连接器加胶固定。线材外协可查，单机端子厂尚待核。",
      "items": [
        {
          "name": "腿部线束及加固接头",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "厂家给出膝内走线，独立拆解显示端子、线束采用防松固定，但没有公开连接器原厂和零件号。",
          "refs": [
            "GO",
            "GOJ",
            "GOT",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "定制线材",
          "company": "杭州创奇电子有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树向其采购定制线材，采购表没有列机器人型号、线束料号或内部端子品牌。",
          "refs": [
            "UT_SMT"
          ]
        },
        {
          "name": "贴片加工",
          "company": "杭州锐锋电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "除贴片外，公司也承接宇树线材定制。工厂加工线缆与生产连接器端子是两道不同工序。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "GO",
        "GOJ",
        "UQ",
        "UT_SMT",
        "GOT",
        "UL"
      ],
      "four": [
        "线束为四腿送电并传递控制信号，厂家列有膝关节内部走线。",
        "拆机看到连接器以胶固定、导线用绑带或支撑固定，以减少运动时的松脱。",
        "宇树决定走线与固定方式，外部企业加工部分定制线材。",
        "拆机和官网能确认布置，杭州创奇与杭州锐锋的订单只披露到公司，尚未锁定端子原厂。"
      ],
      "division": "自研主导",
      "boundary": "宇树设计线束和连接器布局，采购定制件，进行整机装配。"
    },
    "02": {
      "summary": "所有版本有前置高清广角相机。EDU 另列深度相机，配件目录可查 RealSense D435i。",
      "items": [
        {
          "name": "前置高清广角相机",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "机型披露",
          "detail": "AIR、PRO、X、EDU 均有这个视角。拆机能看到镜头和补光灯，机内相机模组厂未标出。",
          "refs": [
            "GO",
            "GOT",
            "UL"
          ]
        },
        {
          "name": "D435i 深度相机",
          "company": "RealSense, Inc.，现属康耐视（Cognex Corporation）",
          "ticker": "母公司 NASDAQ: CGNX",
          "scope": "特定配置",
          "detail": "原厂附件目录列 D435i。哈佛 CoNG 在自己的 Go2 EDU Plus 上前装 D435i、腕装 D435；腕部相机和配套机械臂属于该实验配置。",
          "refs": [
            "UT_RS",
            "UT_SPIN",
            "UT_CG",
            "UT_GOACC",
            "UT_HC"
          ]
        },
        {
          "name": "光学相机代理",
          "company": "上海曜励电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树外购深度相机的代理商，公开资料没有把该公司与 Go2 的前置广角或某台 EDU 的深度相机对应。",
          "refs": [
            "UT_CAM"
          ]
        },
        {
          "name": "光学相机供货",
          "company": "思翼科技（深圳）有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "公司采购资料列有光学相机，未给出 Go2 上的型号或位置。",
          "refs": [
            "UT_CAM"
          ]
        }
      ],
      "refs": [
        "GO",
        "GOT",
        "UT_GOACC",
        "UT_CAM",
        "UL",
        "UT_RS",
        "UT_SPIN",
        "UT_CG",
        "UT_HC"
      ],
      "four": [
        "Go2 头部的广角相机提供彩色画面，四种版本均配备。EDU 另列深度相机。",
        "宇树的 Go2 附件目录列 RealSense D435i，其 D4 处理器负责计算深度。前置广角相机的感光芯片还未具名。",
        "宇树安装前置相机，也提供外挂设备接口。问询仅给出四足产品线的自研及外购相机情况。",
        "官网能确认附件选择，哈佛实验组也记录在一台 EDU Plus 上安装 D435i。两者均不能证明所有 EDU 用同一颗相机。"
      ],
      "division": "待核",
      "boundary": "广角相机的设计与原厂未公开。D435i 是原厂列出的附件，具体某台 EDU 的原配型号仍需铭牌。",
      "variants": [
        {
          "label": "Go2 AIR",
          "division": "待核",
          "boundary": "有广角相机。官网未列标配深度相机，广角原厂待核。",
          "refs": [
            "GO",
            "UT_GOACC"
          ]
        },
        {
          "label": "Go2 PRO",
          "division": "待核",
          "boundary": "有广角相机。官网未列标配深度相机，广角原厂待核。",
          "refs": [
            "GO",
            "UT_GOACC"
          ]
        },
        {
          "label": "Go2 X",
          "division": "待核",
          "boundary": "有广角相机。官网未列标配深度相机，广角原厂待核。",
          "refs": [
            "GO",
            "UT_GOACC"
          ]
        },
        {
          "label": "Go2 EDU",
          "division": "待核",
          "boundary": "配置表另列深度相机。D435i 是有据可查的附件选项，具体交付型号及前置广角原厂待核。",
          "refs": [
            "GO",
            "UT_GOACC"
          ]
        }
      ]
    },
    "04": {
      "summary": "接口板由宇树设计。Go2 样机上见必联无线模组和移远 4G 模组，移远模组内有高通芯片。",
      "items": [
        {
          "name": "计算接口板",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "公司披露工序",
          "detail": "主板接外部通信设备和机内连接器，拆机未披露整块接口板的贴片厂和各桥接芯片。",
          "refs": [
            "UQ",
            "GOT",
            "UL"
          ]
        },
        {
          "name": "4G 通信模组 EC20CEFILG-MINIPCIE-C",
          "company": "上海移远通信技术股份有限公司",
          "ticker": "上交所 603236",
          "scope": "单台样机",
          "detail": "这块移远 LTE Cat 4 模组让机器狗连接蜂窝网，拆机看到的是模组品牌。实际向宇树交货的经销渠道未披露。",
          "refs": [
            "GOT",
            "UT_QCI"
          ]
        },
        {
          "name": "基带 MDM9607／收发器 WTR2965",
          "company": "Qualcomm Incorporated（高通）",
          "ticker": "NASDAQ: QCOM",
          "scope": "模组内部",
          "detail": "两颗芯片和电源芯片 PMD9607 装在移远模组里面，高通提供通信芯片方案。",
          "refs": [
            "GOT",
            "UT_QUAL"
          ]
        },
        {
          "name": "射频前端 VC7643-16、VC7916-62",
          "company": "唯捷创芯（天津）电子技术股份有限公司",
          "ticker": "上交所科创板 688153",
          "scope": "模组内部",
          "detail": "在同一移远模组里承担射频放大和天线信号切换，证据只到这块模组。",
          "refs": [
            "GOT",
            "UT_VANCH"
          ]
        },
        {
          "name": "通信模组内存 NM1181KSLAXAJ-3B",
          "company": "南亚科技股份有限公司",
          "ticker": "台交所 2408",
          "scope": "模组内部",
          "detail": "移远通信模组里还装有南亚科技的多芯片封装，含 128 MB 闪存和 128 MB 运行内存，供蜂窝通信使用。机身主电脑 64 GB 闪存另见 06。",
          "refs": [
            "GOT",
            "UT_NANYA"
          ]
        },
        {
          "name": "Wi-Fi／蓝牙模组 BL-M8552BU1",
          "company": "深圳市必联电子有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "单台样机",
          "detail": "必联的双频 Wi-Fi 6 与蓝牙 5.2 模组焊在板上，与插接的移远 4G 模组分开识别。",
          "refs": [
            "GOT",
            "UT_BL"
          ]
        },
        {
          "name": "贴片加工",
          "company": "杭州锐锋电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树有向这家工厂采购贴片服务，具体 Go2 接口板的订单未公开。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "GO",
        "UQ",
        "GOT",
        "UL",
        "UT_QCI",
        "UT_QUAL",
        "UT_VANCH",
        "UT_BL",
        "UT_SMT",
        "UT_NANYA"
      ],
      "four": [
        "宇树设计计算接口板，拆机能看到连接器小板，以及 Wi-Fi／蓝牙和移动通信模组。",
        "移远做 4G 模组，高通做基带和收发芯片，唯捷创芯做射频前端。必联另做 Wi-Fi／蓝牙模组。",
        "接口电路由宇树设计，元件外购，贴片外协。外部厂商分别把无线功能做成可集成的模组。",
        "芯片归属来自一台 Go2 的拆机。官网的 4G 配置随版本，拆出的料号不能覆盖每个批次。"
      ],
      "division": "自研主导",
      "boundary": "按计算接口板归类。可辨认的无线模组是板上的外购器件，4G 随版本。",
      "variants": [
        {
          "label": "Go2 AIR",
          "division": "自研主导",
          "boundary": "AIR 官方表未列随附 4G。接口板的电路设计由宇树负责。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 PRO",
          "division": "自研主导",
          "boundary": "PRO 官网页列 4G。移远料号来自一台样机，版本覆盖待核。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 X",
          "division": "自研主导",
          "boundary": "X 官网页列 4G。移远料号来自一台样机，版本覆盖待核。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 EDU",
          "division": "自研主导",
          "boundary": "EDU 官网页列 4G。移远料号来自一台样机，版本覆盖待核。",
          "refs": [
            "GO"
          ]
        }
      ]
    },
    "05": {
      "summary": "Go2 样机用导热垫、散热片、热管和风扇给核心板散热。",
      "items": [
        {
          "name": "核心板热管散热器",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "单台样机",
          "detail": "散热片被螺钉压紧，背面有热管和导热垫。此处给计算芯片散热，腿部的关节热管在 19。",
          "refs": [
            "GOT",
            "UQ",
            "UL"
          ]
        },
        {
          "name": "热管与风扇制造商",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "部件照片和发行人采购披露未把具名加工厂与这台 Go2 的散热器对应。",
          "refs": [
            "GOT",
            "UQ"
          ]
        }
      ],
      "refs": [
        "GOT",
        "UQ",
        "UL"
      ],
      "four": [
        "散热组件安装在机内核心板上方。",
        "导热垫把处理器的热传给散热器，热管散热器配风扇把热排走。",
        "宇树负责热控设计与装配，按图定制相关零件。",
        "实物照片显示热传递路径，读不到热管、导热垫或风扇厂牌。"
      ],
      "division": "自研主导",
      "boundary": "按公司披露由宇树设计并组装热控结构，热管、风扇等加工来源待核。"
    },
    "06": {
      "summary": "Go2 样机的 64 GB eMMC 闪存是佰维，型号 BWCTAKJ11X64G。",
      "items": [
        {
          "name": "64 GB eMMC 闪存",
          "company": "深圳佰维存储科技股份有限公司",
          "ticker": "上交所科创板 688525",
          "scope": "单台样机",
          "detail": "同一块板上另有两颗 4 GB 佰维 LPDDR4X，合计 8 GB 运行内存。64 GB 来自独立的 eMMC 封装。",
          "refs": [
            "GOT",
            "BWI"
          ]
        },
        {
          "name": "晶圆来源与交付渠道",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "充电头网辨认封装丝印，尚无公开采购单把本机存储器对应到特定晶圆厂或分销商。",
          "refs": [
            "GOT",
            "UQ"
          ]
        }
      ],
      "refs": [
        "GOT",
        "UQ",
        "BWI"
      ],
      "four": [
        "样机的长期存储来自佰维，保存系统及运行文件。",
        "型号 BWCTAKJ11X64G，把闪存与控制功能封在一颗 64 GB eMMC 中。",
        "宇树集成外购存储模块。",
        "品牌和容量落实到拆下的 Go2 主板，其他批次的换料情况未知。"
      ],
      "division": "外购成品",
      "boundary": "外购封装存储器。识别了佰维的产品，内部 NAND 晶圆和宇树直接采购渠道尚待核对。"
    },
    "07": {
      "summary": "Go2 的步态控制由宇树开发。宇树披露运控通常采用外购核心板，Go2 用哪块板、谁供板、是否独立设板仍待核。",
      "items": [
        {
          "name": "机器狗运动控制系统",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "公司披露工序",
          "detail": "运控运算协调四腿。官方 SDK 可见本体惯性与电机状态，拆出通用处理器只证明这一颗芯片存在。",
          "refs": [
            "UT_MODE",
            "UT_GOSDK",
            "GOT",
            "UL"
          ]
        },
        {
          "name": "核心板供应商 A",
          "company": "宇树问询回复中未具名的企业",
          "ticker": "",
          "scope": "公司采购",
          "detail": "公司买过计算核心板，但采购表把不同用途的板合并披露。",
          "refs": [
            "UQB"
          ]
        },
        {
          "name": "核心板代理",
          "company": "上海曜励电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "采购品类列有核心板，无法用这条记录确定某机型或某块运控板的交付者。",
          "refs": [
            "UQB"
          ]
        }
      ],
      "refs": [
        "UT_MODE",
        "UT_GOSDK",
        "UQB",
        "GOT",
        "UL"
      ],
      "four": [
        "宇树开发控制步态、身体姿态和关节动作的系统。",
        "Go2 拆机识别过承担通用计算的 RK3588S，资料没有把独立的运控芯片指向同一型号。",
        "宇树开发步态控制，Go2 开发接口提供关节和姿态数据。公司披露的通用做法是采购核心板、集成自己的运控系统。",
        "问询回复说明公司如何做运控。采购表里的匿名供应商 A、上海曜励均未对应到 Go2 运控。确认板厂仍需带机型、板号和用途的实物标记或交付文件。"
      ],
      "division": "混合分工",
      "boundary": "公司通用工序为外购核心板、集成自研运控软件。Go2 是否独立设板、板号及交付方待核。"
    },
    "08": {
      "summary": "宇树设计 Go2 的关节控制接口，模块上的收发芯片和贴片厂待核。",
      "items": [
        {
          "name": "关节控制和反馈接口",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "机型披露",
          "detail": "官方底层状态消息含电机反馈，独立拆解见关节局部控制板，两份资料均未列总线收发芯片型号。",
          "refs": [
            "UT_GOSDK",
            "GOJ",
            "UT_MODE",
            "UL"
          ]
        },
        {
          "name": "贴片加工",
          "company": "杭州锐锋电子科技有限公司",
          "ticker": "独立上市代码未核实",
          "scope": "公司采购",
          "detail": "宇树披露过贴片外协采购，未按机型或运控板分别列示。",
          "refs": [
            "UT_SMT"
          ]
        }
      ],
      "refs": [
        "UT_MODE",
        "UT_GOSDK",
        "GOJ",
        "UL",
        "UT_SMT"
      ],
      "four": [
        "运控接口向四条腿下发关节目标，并把执行器的状态传回来。",
        "公开 SDK 提供电机位置、速度等字段；关节实物可见局部驱动板。实际的内部收发芯片没有具名。",
        "宇树设计接口、采购元件和安排贴片。",
        "外部 SDK 或网络接口只能证明数据如何使用，无法追溯机内收发芯片的买卖双方。"
      ],
      "division": "自研主导",
      "boundary": "运控接口由宇树设计、采购元件，委外贴片。"
    },
    "09": {
      "summary": "Go2 SDK 有本体惯性数据，宇树负责 IMU 模组设计；芯片原厂待核。",
      "items": [
        {
          "name": "本体惯性测量模块",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "机型披露",
          "detail": "控制器读取惯性数据判断机身姿态，开发者可以从整机反馈访问。",
          "refs": [
            "UT_GOSDK",
            "UT_MODE",
            "UL"
          ]
        },
        {
          "name": "本体惯性传感芯片",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "现有 Go2 拆机有多颗器件标志经过打磨，资料没有把特定惯性芯片和 Go2 主 IMU 对应。",
          "refs": [
            "GOT",
            "UT_GOSDK"
          ]
        }
      ],
      "refs": [
        "UT_MODE",
        "UT_GOSDK",
        "UL",
        "GOT"
      ],
      "four": [
        "本体 IMU 给步态控制器提供机器狗翻转、俯仰和加速的信息。",
        "机身加速度计与陀螺仪的原厂和料号尚未公开对应。",
        "宇树在模块级做设计，电子元件采购，贴片外协。",
        "Go2 官方底层接口有 imu_state 字段。接口能确认存在这一类数据，不能识别芯片厂。"
      ],
      "division": "自研主导",
      "boundary": "IMU 模组设计由宇树负责，内部元件和贴片外购。"
    },
    "Q01": {
      "summary": "Go2 四足靠足垫落地。宇树销售可快换足端附件，规格为单件 56 g，足垫生产厂未披露。",
      "items": [
        {
          "name": "可快换足端附件",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "原厂附件",
          "detail": "原厂列单件重量、尺寸和快换设计，便于单独更换与地面接触的易耗部件。",
          "refs": [
            "UT_GOACC",
            "GO",
            "UL"
          ]
        },
        {
          "name": "足垫成型厂与材料供应商",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "官网没有披露成型原厂、材料牌号或采购记录，无法从宇树品牌直接认定足垫自制。",
          "refs": [
            "UT_GOACC"
          ]
        }
      ],
      "refs": [
        "UT_GOACC",
        "GO",
        "UL"
      ],
      "four": [
        "四条腿末端的接地件负责抓地、缓冲和耐磨，损耗后可以更换。",
        "原厂可快换足端附件单件 56 g，约 45 × 39.5 × 48 mm。不同足垫及橡胶配方没有公开对应。",
        "宇树将足端接入机器狗并提供配件；足垫具体由谁设计和成型仍待核。",
        "规格来自原厂附件页，仅适用于该附件。附件页也不能证明所有标准机都装了足端力传感器。"
      ],
      "division": "待核",
      "boundary": "宇树公布足端附件并做整机集成，公开资料未区分足垫材料厂、成型厂和设计方。"
    },
    "Q02": {
      "summary": "Go2 配置表只在 EDU 列出足端力传感器，传感器的设计方、原厂和料号均待核。",
      "items": [
        {
          "name": "EDU 足端力反馈",
          "company": "宇树科技股份有限公司",
          "ticker": "上交所科创板 688836",
          "scope": "特定配置",
          "detail": "厂家配置表列 EDU 配备。控制器可以用着地与受力反馈判断步态，实际传感器原厂和量程仍待核。",
          "refs": [
            "GO",
            "UT_GOSDK",
            "UL"
          ]
        },
        {
          "name": "测力元件和标定方",
          "company": "部件原厂尚待确认",
          "ticker": "",
          "scope": "尚待确认",
          "detail": "原厂附件页描述足端数据，未给出芯片、传感元件供应商、量程或标定报告。",
          "refs": [
            "GO",
            "UT_GOACC"
          ]
        }
      ],
      "refs": [
        "GO",
        "UT_GOACC",
        "UT_GOSDK",
        "UL"
      ],
      "four": [
        "EDU 足端能提供接触受力反馈，帮助判断哪只脚着地。",
        "原厂配置表对 EDU 标记配备，其他三款没有相同标记。具体测力方式、量程和传感器原厂均未公开。",
        "宇树集成足端反馈。现有资料没有说明传感器本身由谁设计、制造及标定。",
        "官网能按版本核实。SDK 里有 foot_force 字段，接口字段不能证明所有零售版本都有同一硬件。"
      ],
      "division": "待核",
      "boundary": "针对有传感器的 EDU 版本。AIR、PRO、X 的配置表未列配备。",
      "variants": [
        {
          "label": "Go2 AIR",
          "division": "不适用",
          "boundary": "AIR 标准配置表未列配备足端力传感器。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 PRO",
          "division": "不适用",
          "boundary": "PRO 标准配置表未列配备足端力传感器。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 X",
          "division": "不适用",
          "boundary": "X 标准配置表未列配备足端力传感器。",
          "refs": [
            "GO"
          ]
        },
        {
          "label": "Go2 EDU",
          "division": "待核",
          "boundary": "EDU 配置表明确配备。测力元件原厂、设计制造与标定分工待核。",
          "refs": [
            "GO"
          ]
        }
      ]
    }
  });
})();
