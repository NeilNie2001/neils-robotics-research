/* Image records refer to a specific product. Node bindings preserve the configuration of each robot. */
const ComponentMedia = (() => {
  const material = {
    biwinBoard:{"file": "g1-biwin-board-reference", "name": "G1 · BIWIN", "type": "G1 主板实拍", "credit": "Víctor Mayoral-Vilches · Fig. 2.6", "source": "https://arxiv.org/html/2509.14096v1/imgs/unitree_g1_6.png", "terms": "CC0 1.0", "license": "https://creativecommons.org/publicdomain/zero/1.0/"},
    revo:{"file": "revo2-box-reference", "name": "BrainCo Revo 2", "type": "基础版开箱实拍", "credit": "BrainCo · PDF p. 14 · Fig. 9", "source": "https://brainco-common-public.oss-cn-hangzhou.aliyuncs.com/web-config/docs-sdk/Revo-2-%E7%81%B5%E5%B7%A7%E6%89%8B%E4%BA%A7%E5%93%81%E6%89%8B%E5%86%8C-V2.1.pdf#page=14", "terms": ""},
    inspire:{"file": "inspire-rh56-product-reference", "name": "Inspire RH56DFX", "type": "宇树适配文档产品图", "credit": "Unitree Robotics · RH56DFX", "source": "https://github.com/unitreerobotics/DFX_inspire_service/blob/master/doc/img/RH56.png", "terms": ""},
    mid: {file:'mid360-reference', name:'Livox MID-360', type:'同型号实物照片', credit:'Liu, Wang & Wang (2025), Fig. 2', source:'https://doi.org/10.3390/app15074036', terms:'CC BY 4.0', license:'https://creativecommons.org/licenses/by/4.0/', edit:'去除桌面背景'},
    rk: {file:'rk3588-reference', name:'Rockchip RK3588', type:'同型号芯片照片', credit:'Popolon / Wikimedia Commons', source:'https://commons.wikimedia.org/wiki/File:Rockchip_RK3588.jpeg', terms:'CC0', license:'https://creativecommons.org/publicdomain/zero/1.0/'},
    l2: {file:'unitree-l2-reference', name:'Unitree L2', type:'原厂产品图', credit:'© 2024 Unitree Robotics', source:'https://github.com/unitreerobotics/unilidar_sdk2/blob/0e3c51f512e6b8ff60b8c32f160b412cb48445c2/docs/lidar.png', terms:'BSD 3-Clause'},
    e1: {file:'e1r-reference', name:'RoboSense E1R', type:'原厂外形图', credit:'RoboSense · E1R §2.1', source:'https://github.com/RoboSense-Robotics/product-manual/blob/b656ce0ba71237ff08b645ca2dd4f0c9e8c6872c/docs/assets/e1r-en/2.1.jpg', terms:'Apache-2.0',edit:'局部裁切'},
    gem335: {file:'gemini-335-reference',name:'Gemini 335',type:'原厂三维模型绘制',credit:'Orbbec · Gemini 335 / 336',source:'https://github.com/orbbec/OrbbecSDK_ROS2/tree/ffba347cadc96d0457a91af59fc06cdf86052728/orbbec_description/meshes/gemini335_336',terms:'Apache-2.0'},
    gem2l: {file:'gemini-2l-reference',name:'Gemini 2 L',type:'原厂三维模型绘制',credit:'Orbbec · Gemini 2 L',source:'https://github.com/orbbec/OrbbecSDK_ROS2/tree/ffba347cadc96d0457a91af59fc06cdf86052728/orbbec_description/meshes/gemini2l',terms:'Apache-2.0'}
  };
  Object.assign(material, {
  "g1-mainboard": {
    "file": "ref-g1-mainboard-reference",
    "name": "G1 · Fig. 20",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=27"
  },
  "g1-gear": {
    "file": "ref-g1-gear-reference",
    "name": "G1 · Fig. 15",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=22"
  },
  "g1-bearing": {
    "file": "ref-g1-bearing-reference",
    "name": "G1 · Fig. 16",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=23"
  },
  "g1-motor": {
    "file": "ref-g1-motor-reference",
    "name": "G1 · Fig. 14",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=21"
  },
  "g1-driver": {
    "file": "ref-g1-driver-reference",
    "name": "G1 · Fig. 17",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=24"
  },
  "g1-pack": {
    "file": "ref-g1-pack-reference",
    "name": "G1 · Fig. 18",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=25"
  },
  "g1-cooling": {
    "file": "ref-g1-cooling-reference",
    "name": "G1 · Fig. 33",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=39"
  },
  "g1-knee-heat": {
    "file": "ref-g1-knee-heat-reference",
    "name": "G1 · Fig. 35",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=40"
  },
  "g1-can": {
    "file": "ref-g1-can-reference",
    "name": "G1 · Fig. 30",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=36"
  },
  "g1-links": {
    "file": "ref-g1-links-reference",
    "name": "G1 · Fig. 10–11",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=18"
  },
  "g1-encoder": {
    "file": "ref-g1-encoder-reference",
    "name": "G1 · Fig. 13",
    "type": "样机拆解原图",
    "credit": "中邮证券研究所",
    "source": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=20"
  },
  "jt128": {
    "file": "ref-jt128-reference",
    "name": "Hesai JT128",
    "type": "原厂产品图",
    "credit": "Hesai",
    "source": "https://www.hesaitech.com/wp-content/uploads/2024/11/JT128-EN-参数-1.png"
  },
  "dex3": {
    "file": "ref-dex3-reference",
    "name": "Unitree Dex3-1",
    "type": "原厂产品图",
    "credit": "Unitree",
    "source": "https://www.unitree.com/cn/Dex3-1/"
  },
  "d430": {
    "file": "ref-d430-reference",
    "name": "RealSense D430",
    "type": "原厂产品图",
    "credit": "RealSense",
    "source": "https://www.realsenseai.com/products/modules-processors/"
  },
  "d4": {
    "file": "ref-d4-reference",
    "name": "RealSense D4",
    "type": "原厂器件图",
    "credit": "RealSense · Fig. 3-1",
    "source": "https://realsenseai.com/wp-content/uploads/2025/08/Intel-RealSense-D400-Series-Datasheet-August-2025.pdf#page=31"
  },
  "go-camera": {
    "file": "ref-go-camera-reference",
    "name": "Go2 · camera",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-cpu": {
    "file": "ref-go-cpu-reference",
    "name": "RK3588S",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-ram": {
    "file": "ref-go-ram-reference",
    "name": "BIWIN BWMZCX32H2A-32G-X",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-flash": {
    "file": "ref-go-flash-reference",
    "name": "BIWIN BWCTAKJ11X64G",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-pmic": {
    "file": "ref-go-pmic-reference",
    "name": "RK806-1",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-wifi": {
    "file": "ref-go-wifi-reference",
    "name": "BL-M8552BU1",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-cellular": {
    "file": "ref-go-cellular-reference",
    "name": "EC20CEFILG-MINIPCIE-C",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-mcp": {
    "file": "ref-go-mcp-reference",
    "name": "NM1181KSLAXAJ-3B",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-heatpipe": {
    "file": "ref-go-heatpipe-reference",
    "name": "Go2 · heat pipe",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-cable": {
    "file": "ref-go-cable-reference",
    "name": "Go2 · leg harness",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-pack": {
    "file": "ref-go-pack-reference",
    "name": "BT2-05",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-modem": {
    "file": "ref-go-modem-reference",
    "name": "MDM9607 / WTR2965",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "go-rf": {
    "file": "ref-go-rf-reference",
    "name": "VC7643-16 / VC7916-62",
    "type": "样机拆解原图",
    "credit": "充电头网",
    "source": "https://www.chongdiantou.com/archives/1744627229335.html"
  },
  "orin-nx": {
    "file": "ref-orin-nx-reference",
    "name": "Jetson Orin NX 16 GB",
    "type": "同型号产品图",
    "credit": "Firefly",
    "source": "https://download.t-firefly.com/Spec/CoreBorads/Jetson-Orin-NX_Specification_EN.pdf#page=1"
  },
  "imu-fss": {
    "file": "ref-imu-fss-reference",
    "name": "FSS-IMU16460-DM",
    "type": "原厂产品图",
    "credit": "Forsense",
    "source": "https://www.forsense.cn/16460-DM.html"
  },
  "x2-fov": {
    "file": "ref-x2-fov-reference",
    "name": "AGIBOT X2",
    "type": "原厂位置图",
    "credit": "AGIBOT",
    "source": "https://x2-aimdk.agibot.com/zh-cn/latest/about_agibot_X2/sensor_fov.html"
  },
  "omni": {
    "file": "ref-omni-reference",
    "name": "OmniHand 2025",
    "type": "系列产品图",
    "credit": "HRS",
    "source": "https://hrsrobot.co.uk/products/agibot-omnihand-2025"
  },
  "xt30": {
    "file": "ref-xt30-reference",
    "name": "XT30UPB-F30.G.Y",
    "type": "系列产品图",
    "credit": "LCSC",
    "source": "https://www.lcsc.com/product-detail/Lithium-Ion-Model-Connectors_Changzhou-Amass-Elec-XT30UPB-F_C108769.html"
  },
  "s2-head": {
    "file": "ref-s2-head-reference",
    "name": "Walker S2",
    "type": "原厂位置图",
    "credit": "UBTECH",
    "source": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png"
  },
  "s2-back": {
    "file": "ref-s2-back-reference",
    "name": "Walker S2",
    "type": "原厂位置图",
    "credit": "UBTECH",
    "source": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png"
  },
  "firefly": {
    "file": "ref-firefly-reference",
    "name": "AIO-3588Q",
    "type": "系列产品图",
    "credit": "Firefly",
    "source": "https://download.t-firefly.com/Spec/Mainboards/AIO-3588Q_AIO-3588JQ_AIO-3588MQ_Specification_CN.pdf#page=1"
  },
  "d1-arm": {
    "file": "ref-d1-arm-reference",
    "name": "Unitree D1",
    "type": "原厂产品图",
    "credit": "Unitree · p. 7",
    "source": "https://store.todsystem.com/wp-content/uploads/2024/10/brochure-unitree-go2-en.pdf#page=7"
  },
  "go-gears": {
    "file": "ref-go-gears-reference",
    "name": "Unitree Go2",
    "type": "样机拆解原图",
    "credit": "Simplexity Product Development",
    "source": "https://www.simplexitypd.com/blog/unitree-go2-motor-teardown/"
  },
  "go-motor": {
    "file": "ref-go-motor-reference",
    "name": "Unitree Go2",
    "type": "样机拆解原图",
    "credit": "Simplexity Product Development",
    "source": "https://www.simplexitypd.com/blog/unitree-go2-quadruped-robot-dog-teardown/"
  },
  "go-board": {
    "file": "ref-go-board-reference",
    "name": "Unitree Go2",
    "type": "样机拆解原图",
    "credit": "Simplexity Product Development",
    "source": "https://www.simplexitypd.com/blog/unitree-go2-motor-teardown/"
  },
  "go-sockets": {
    "file": "ref-go-sockets-reference",
    "name": "Unitree Go2",
    "type": "样机拆解原图",
    "credit": "Simplexity Product Development",
    "source": "https://www.simplexitypd.com/blog/unitree-go2-motor-teardown/"
  },
  "go-leg": {
    "file": "ref-go-leg-reference",
    "name": "Unitree Go2",
    "type": "样机拆解原图",
    "credit": "Simplexity Product Development",
    "source": "https://www.simplexitypd.com/blog/unitree-go2-quadruped-robot-dog-teardown/"
  },
  "go-expansion": {
    "file": "ref-go-expansion-reference",
    "name": "Unitree Go2 · Orin",
    "type": "原厂产品图",
    "credit": "Unitree · p. 7",
    "source": "https://store.todsystem.com/wp-content/uploads/2024/10/brochure-unitree-go2-en.pdf#page=7"
  },
  "s2-packs": {
    "file": "ref-s2-packs-reference",
    "name": "Walker S2",
    "type": "原厂位置图",
    "credit": "UBTECH",
    "source": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png"
  },
  "aw93208-circuit": {
    "file": "ref-aw93208-circuit-reference",
    "name": "AW93208GQNR",
    "type": "原厂电路图",
    "credit": "Awinic",
    "source": "https://www.awinic.com/cn/productDetail/AW93208GQNR"
  }
});
  Object.assign(material,{
  "goFoot": {
    "name": "Unitree Go2 Foot End",
    "file": "go2-foot-end-reference",
    "source": "https://www.unitree.com/go2/foot/",
    "credit": "Unitree Robotics",
    "type": "原厂附件定位图"
  },
  "goCharger9": {
    "name": "Fuyuang FY33609000",
    "file": "go2-fy33609000-reference",
    "source": "https://www.chongdiantou.com/archives/1744189438834.html",
    "credit": "充电头网",
    "type": "拆解样品铭牌实拍"
  }
});
  const entries = {
  "g1": {
    "revo2":{"url": "https://github.com/BrainCoTech/revo2_description/blob/92cc697c7fa691db59404ce52344f3969a5ef7a6/urdf/revo2_right_hand.urdf", "image": "revo", "label": "Revo 2 原厂右手模型", "context": "强脑手册图 9 显示基础版装箱实物；G1 选配按对应配置记录。"},
    "c13-1y3x0nj":{"url": "https://github.com/unitreerobotics/unitree_ros/blob/de7f712acbe0b9dde77ca4e1c35183396c2a9b82/robots/g1_description/inspire_hand/DFQ_right_hand.urdf", "image": "inspire", "label": "另见 DFQ 右手模型（与上图 RH56DFX 分列）", "context": "宇树适配资料中的 RH56DFX 外观；报告列举因时五指手，具体交付料号待核。"},
    "mid360": {
      "url": "https://www.livoxtech.com/mid-360/specs",
      "label": "型号与外观资料",
      "image": "mid",
      "context": "G1 基础版拆机样本识别到此型号。"
    },
    "c01-dn2dro": {
      "url": "https://www.hesaitech.com/product/jt128/",
      "label": "原厂产品页",
      "image": "jt128",
      "context": "禾赛同型号产品图。装机证据限于春晚演出配置。"
    },
    "d4": {
      "url": "https://www.realsenseai.com/products/modules-processors/",
      "label": "原厂产品页",
      "image": "d4",
      "context": "D4 芯片的原厂封装图。"
    },
    "d430": {
      "url": "https://www.realsenseai.com/products/modules-processors/",
      "label": "原厂产品页",
      "image": "d430",
      "context": "同型号深度模组产品图。"
    },
    "c03-rxo8sg": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=27",
      "label": "看中邮拆机原照 · 第 27 页图表 20",
      "image": "g1-mainboard",
      "context": "第 27 页左图。上方两支箭头分别指向佰维内存和江波龙闪存，下方箭头指向处理器。完整料号见该页正文。"
    },
    "c06-eemcqp": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=27",
      "label": "看中邮拆机原照 · 第 27 页图表 20",
      "image": "g1-mainboard",
      "context": "第 27 页左图。上方两支箭头分别指向佰维内存和江波龙闪存，下方箭头指向处理器。完整料号见该页正文。"
    },
    "c03-1ilo9l1": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=27",
      "label": "看中邮拆机原照 · 第 27 页图表 20",
      "image": "g1-mainboard",
      "context": "第 27 页左图。上方两支箭头分别指向佰维内存和江波龙闪存，下方箭头指向处理器。完整料号见该页正文。"
    },
    "dex3": {
      "url": "https://www.unitree.com/cn/Dex3-1/",
      "label": "原厂产品页",
      "image": "dex3",
      "context": "宇树产品页中的手部外形，适用于选装 Dex3-1。"
    },
    "c03-wpaju": {"url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=27", "label": "中邮样机 · 第 27 页图 20", "image": "biwinBoard", "context": "①、② 是处理器旁印有 BIWIN 的两颗芯片。中邮另拆的一台 G1 装有两颗各 4 GB 的佰维内存，合计 8 GB。"},
    "c14-wawk3l": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=22",
      "label": "图像出处",
      "image": "g1-gear",
      "context": "小腿小关节的两级行星减速器。"
    },
    "c14-ak3klw": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=23",
      "label": "图像出处",
      "image": "g1-bearing",
      "context": "拆下的交叉滚子轴承和环上标记。"
    },
    "c15-db85oz": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=21",
      "label": "图像出处",
      "image": "g1-motor",
      "context": "小关节电机的定子、转子和轮毂。"
    },
    "c17-15hmyob": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=24",
      "label": "图像出处",
      "image": "g1-driver",
      "context": "报告拆开的是小腿小关节。此图可核查该样本的驱动板，膝关节的板号仍待核。"
    },
    "c10-129g9kk": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=25",
      "label": "图像出处",
      "image": "g1-pack",
      "context": "快拆电池包和电池仓。BMS 芯片在图中不可辨。"
    },
    "c05-kzi99j": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=39",
      "label": "图像出处",
      "image": "g1-cooling",
      "context": "报告标出的基础版主控散热组件。"
    },
    "c19-wue45l": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=40",
      "label": "图像出处",
      "image": "g1-knee-heat",
      "context": "报告展示的膝部散热件。腰部风扇另见第 41 页。"
    },
    "c08-9frkyf": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=36",
      "label": "图像出处",
      "image": "g1-can",
      "context": "样机内的通信线束及电源接口，保留原图标注。"
    },
    "c20-1xkx1ws": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=36",
      "label": "图像出处",
      "image": "g1-can",
      "context": "样机内的通信线束及电源接口，保留原图标注。"
    },
    "c18-w5gcma": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=18",
      "label": "图像出处",
      "image": "g1-links",
      "context": "报告的手臂与腿部结构件拆解图。"
    },
    "c16-zrvavb": {
      "url": "https://pdf.dfcfw.com/pdf/H3_AP202603311820899944_1.pdf#page=20",
      "label": "图像出处",
      "image": "g1-encoder",
      "context": "图中列出小关节的编码器磁环，仅能据此定位磁环。"
    }
  },
  "x2": {
    "c01-vwwm2l": {
      "url": "https://www.robosense.cn/en/rslidar/E1R",
      "label": "型号与外观资料",
      "image": "e1",
      "context": "X2 胸前雷达，外形取自原厂尺寸图。"
    },
    "gemini335": {
      "url": "https://www.orbbec.com/products/stereo-vision-camera/gemini-335/",
      "label": "原厂产品页",
      "image": "gem335",
      "context": "X2 前方深度相机。原厂模型由 335 与 336 共用。"
    },
    "mx6800": {
      "url": "https://www.orbbec.com/products/stereo-vision-camera/gemini-335/",
      "label": "原厂产品页"
    },
    "c02-j2vcde": {
      "url": "https://x2-aimdk.agibot.com/zh-cn/latest/about_agibot_X2/sensor_fov.html",
      "label": "型号与外观资料",
      "image": "x2-fov",
      "context": "智元手册标出的传感器视场和方向。单颗相机外形待核。"
    },
    "c02-1sim8nm": {
      "url": "https://www.awinic.com/cn/productDetail/AW93208GQNR",
      "label": "型号与外观资料",
      "image": "aw93208-circuit",
      "context": "艾为原厂资料中的应用电路。图中标明芯片及引脚。"
    },
    "c03-pzqjkc": {
      "url": "https://x2-aimdk.agibot.com/zh-cn/latest/about_agibot_X2/robot_specifications.html",
      "label": "查看配置依据",
      "image": "rk",
      "context": "图示 RK3588；X2 还列有 RK3588S，两种料号分开核对。"
    },
    "c07-1qq7ikx": {
      "url": "https://x2-aimdk.agibot.com/zh-cn/latest/about_agibot_X2/robot_specifications.html",
      "label": "查看配置依据",
      "image": "rk",
      "context": "图示 RK3588；X2 还列有 RK3588S，两种料号分开核对。"
    },
    "c03-bgx6gk": {
      "url": "https://download.t-firefly.com/Spec/CoreBorads/Jetson-Orin-NX_Specification_EN.pdf#page=1",
      "label": "型号与外观资料",
      "image": "orin-nx",
      "context": "规格书的同型号模组照片。X2 的载板另行核实。"
    },
    "c09-1uy90ap": {
      "url": "https://www.forsense.cn/16460-DM.html",
      "label": "原厂产品页",
      "image": "imu-fss",
      "context": "原极科技同型号产品图。"
    },
    "c13-xaupgs": {
      "url": "https://cms-tos.agibot.com/legacy/cn/file/ueditor/php/upload/file/20260623/1782205918957651.pdf#page=1",
      "label": "2025 灵动款与灵动触觉款规格书 · 第 1 页",
      "image": "omni",
      "context": "HRS 展示的是 2025 标准灵动款外观。触觉款规格另见智元原厂表；具体交付手型以装机资料为准。"
    },
    "c20-1upl8g1": {
      "url": "https://www.lcsc.com/product-detail/Lithium-Ion-Model-Connectors_Changzhou-Amass-Elec-XT30UPB-F_C108769.html",
      "label": "型号与外观资料",
      "image": "xt30",
      "context": "立创的同系列母座产品图，后缀 F30.G.Y 仅对应图示商品。"
    }
  },
  "s2": {
    "c02-12o8agw": {
      "url": "https://www.orbbec.com/products/stereo-vision-camera/gemini-2l/",
      "label": "原厂产品页",
      "image": "gem2l",
      "context": "S2 教育版腰前及体后配置。图示来自 ROS 装配模型。"
    },
    "c02-sq68s1": {
      "url": "https://orbbec.com.cn/index.php/index/Product/info.html?cate=38&id=53",
      "label": "型号与外观资料"
    },
    "c01-1ohkscj": {
      "url": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png",
      "label": "图像出处",
      "image": "s2-head",
      "context": "厂家标注的工业版头部相机位置。"
    },
    "c02-pbaziv": {
      "url": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png",
      "label": "图像出处",
      "image": "s2-head",
      "context": "厂家标注的工业版头部相机位置。"
    },
    "c04-4pjk7m": {
      "url": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png",
      "label": "图像出处",
      "image": "s2-back",
      "context": "厂家标注的背部数据接口和快充口。内部配线和电路板未露出。"
    },
    "c12-1h01zjo": {
      "url": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png",
      "label": "图像出处",
      "image": "s2-back",
      "context": "厂家标注的背部数据接口和快充口。内部配线和电路板未露出。"
    },
    "c20-18m0dbu": {
      "url": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png",
      "label": "图像出处",
      "image": "s2-back",
      "context": "厂家标注的背部数据接口和快充口。内部配线和电路板未露出。"
    },
    "c10-1lu94os": {
      "url": "https://owebsite-cdn.ubtrobot.com/resources/image/2025/07/24/701244363923525.png",
      "label": "图像出处",
      "image": "s2-packs",
      "context": "工业版背部上下排列的两处电池仓。图为安装位置，自动换电流程见整机资料。"
    }
  },
  "go2": {
    "cQ01-1m1f077": {"url": "https://www.unitree.com/go2/foot/", "label": "原厂附件资料", "image": "goFoot", "context": "宇树图中放大的是可快换足端总成。56 g 为单件重量；足端力反馈的配置另见 Q02。"},
    "charger": {"url": "https://k.sina.com.cn/article_1677177940_63f7b45400101e9wi.html", "label": "作者发布的铭牌照片", "image": "goCharger9", "context": "铭牌为福洋 FY33609000，33.6 V、9 A。该样品与 EDU 的 9 A 规格相符，具体交付批次的供应商待核。"},
    "l2": {
      "url": "https://www.unitree.com/L2/",
      "label": "型号与外观资料",
      "image": "l2",
      "context": "Go2 机头原厂雷达。"
    },
    "c01-1dsof9w": {
      "url": "https://www.unitree.com/go2/foot/",
      "label": "查看配置依据",
      "image": "mid",
      "context": "原厂列为 Go2 外挂选件。"
    },
    "c03-rim9in": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-cpu",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "c03-1891a7o": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-pmic",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "ec20": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-cellular",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "baseband": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-modem",
      "context": "并列展示同一拆机中两颗器件的原始特写，顺序与标题一致。"
    },
    "rf": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-rf",
      "context": "并列展示同一拆机中两颗器件的原始特写，顺序与标题一致。"
    },
    "ram": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-mcp",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "wifi": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-wifi",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "c10-4qssgs": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-pack",
      "context": "样机标准包铭牌。图中未展示长续航包或内部 BMS。"
    },
    "c10-1a1q24n": {
      "url": "https://www.unitree.com/mobile/go2/battery/",
      "label": "原厂产品页",
      "image": "go-pack",
      "context": "样机标准包铭牌。图中未展示长续航包或内部 BMS。"
    },
    "c12-1p2zu4c": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "查看拆机局部",
      "image": "go-pmic",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "c13-1mlw6g3": {
      "url": "https://cong-harvard.github.io/handbook/unidog-nav/hardware/",
      "label": "型号与外观资料",
      "image": "d1-arm",
      "context": "宇树 Go2 附件目录里的 D1 机械臂；属于选配。"
    },
    "c02-15mkiqm": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "图像出处",
      "image": "go-camera",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "c03-1x206hl": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "图像出处",
      "image": "go-ram",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "c06-aoyfkk": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "图像出处",
      "image": "go-flash",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "c05-1rcu4dt": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "图像出处",
      "image": "go-heatpipe",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "c20-1xjefll": {
      "url": "https://www.chongdiantou.com/archives/1744627229335.html",
      "label": "图像出处",
      "image": "go-cable",
      "context": "该次 Go2 拆机样本的实物照片。"
    },
    "c14-16n2g0s": {
      "url": "https://www.simplexitypd.com/blog/unitree-go2-motor-teardown/",
      "label": "图像出处",
      "image": "go-gears",
      "context": "拆开输出法兰后露出的行星齿轮组。"
    },
    "c15-sdbex": {
      "url": "https://www.simplexitypd.com/blog/unitree-go2-quadruped-robot-dog-teardown/",
      "label": "图像出处",
      "image": "go-motor",
      "context": "Go2 关节电机拆开后的绕组和转子。"
    },
    "c16-7gti77": {
      "url": "https://www.simplexitypd.com/blog/unitree-go2-motor-teardown/",
      "label": "图像出处",
      "image": "go-board",
      "context": "驱动板两面。左图板中心为轴端磁编码器读数位置，器件供应商仍待核。"
    },
    "c17-51i44c": {
      "url": "https://www.simplexitypd.com/blog/unitree-go2-motor-teardown/",
      "label": "图像出处",
      "image": "go-board",
      "context": "驱动板两面。左图板中心为轴端磁编码器读数位置，器件供应商仍待核。"
    },
    "c08-b0vnka": {
      "url": "https://www.simplexitypd.com/blog/unitree-go2-motor-teardown/",
      "label": "图像出处",
      "image": "go-sockets",
      "context": "拆机样本的关节外部接线。端子外形可见，协议需另查。"
    },
    "c18-wqsioa": {
      "url": "https://www.simplexitypd.com/blog/unitree-go2-quadruped-robot-dog-teardown/",
      "label": "图像出处",
      "image": "go-leg",
      "context": "腿壳打开后的关节与支撑结构。"
    },
    "c03-vr5r4e": {
      "url": "https://store.todsystem.com/wp-content/uploads/2024/10/brochure-unitree-go2-en.pdf#page=7",
      "label": "图像出处",
      "image": "go-expansion",
      "context": "Go2 选配计算模组的外壳。目录列出 Orin Nano 8 GB 和 Orin NX 16 GB 两种配置。"
    }
  },
  "x30": {
    "c01-1j2t1kp": {
      "url": "https://xlab.upenn.edu/Skatebots/documentation/#x30-pro",
      "label": "查看配置依据",
      "image": "mid",
      "context": "宾大 X30 Pro 研究样机装有四颗；图中展示一颗。"
    },
    "c03-3kold0": {
      "url": "https://www.rock-chips.com/a/en/products/RK35_Series/2022/0926/1660.html",
      "label": "原厂产品页",
      "image": "rk",
      "context": "图示芯片外观；本体运控主机的整板另行核证。"
    },
    "c03-ttul79": {
      "url": "https://www.rock-chips.com/a/en/products/RK35_Series/2022/0926/1660.html",
      "label": "原厂产品页",
      "image": "rk",
      "context": "图示芯片外观；本体感知主机的整板另行核证。"
    },
    "c03-21qlo4": {
      "url": "https://www.rock-chips.com/a/en/products/RK35_Series/2022/0926/1660.html",
      "label": "原厂产品页",
      "image": "rk",
      "context": "图示芯片外观，适用范围为选配导航主机。"
    },
    "c07-15rwncm": {
      "url": "https://www.rock-chips.com/a/en/products/RK35_Series/2022/0926/1660.html",
      "label": "原厂产品页",
      "image": "rk",
      "context": "图示芯片外观；本体运控主机的整板另行核证。"
    },
    "c03-10c10j9": {
      "url": "https://www.t-firefly.com/products/aio-3588q-8k-ai-mainboard",
      "label": "原厂产品页",
      "alternate": "https://download.t-firefly.com/Spec/Mainboards/AIO-3588Q_AIO-3588JQ_AIO-3588MQ_Specification_CN.pdf#page=23",
      "image": "firefly",
      "context": "规格书封面所示板卡外观。AIO-3588Q 的装机识别来自宾大 X30 Pro 样机记录。"
    }
  }
};
  const licenseSource = () => window.ATLAS_MEDIA_TERMS || 'assets/image-licenses.txt';
  const anchor = (url,label) => '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
  function reference(m,n) {
    const row=entries[m]?.[n.id];
    if(!row)return '';
    if(row.image==='goCharger9'){
      const cfg=new URLSearchParams(location.hash.split('?')[1]).get('viewcfg');
      if(cfg&&cfg!=='Go2 EDU')return anchor(model.go2.photo,'整机官方页');
    }
    return anchor(row.url,row.label)+(row.alternate?' · '+anchor(row.alternate,'原厂规格书'):'');
  }
  const ramMarks='<svg class="ram-marks" viewBox="0 0 1000 750" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="8"><path d="M655 255l102 8 -10 143 -103 -8z M458 402l154 9 -6 96 -153 -9z"/></g><g fill="none" stroke="#14526c" stroke-width="4"><path d="M655 255l102 8 -10 143 -103 -8z M458 402l154 9 -6 96 -153 -9z"/></g><g fill="#14526c" stroke="#fff" stroke-width="3"><circle cx="750" cy="247" r="20"/><circle cx="613" cy="509" r="20"/></g><g fill="#fff" font-family="sans-serif" font-size="24" text-anchor="middle" font-weight="bold"><text x="750" y="255">1</text><text x="613" y="517">2</text></g></svg>';
  function figure(m,n,owner=n,caption) {
    const row=entries[m]?.[owner.id], item=material[row?.image];
    if(!item)return '';
    const cfg=new URLSearchParams(location.hash.split('?')[1]).get('viewcfg');
    if(row.image==='goCharger9' && cfg && cfg!=='Go2 EDU')return '';
    const restricted=item.file.startsWith('ref-g1-');
    if(restricted){
      const marker=window.ATLAS_COMPONENT_PHOTOS?.[item.file]||'assets/'+item.file+'.webp';
      return '<figure class="depth-figure model-photo report-citation" data-image-owner="'+esc(owner.id)+'" data-asset="'+esc(item.file)+'" data-object="'+esc(n.id)+'"><a href="'+esc(item.source)+'" target="_blank" rel="noopener noreferrer"><img class="depth-photo" src="'+esc(marker)+'" alt="查看研报原照"></a><figcaption><strong>'+esc(n.title)+'</strong> · '+anchor(item.source,'查看研报原照')+' · '+esc(item.name)+'<span class="image-context">'+esc('可从原页查看完整拆解图及标注。')+'</span></figcaption></figure>';
    }
    const src=window.ATLAS_COMPONENT_PHOTOS?.[item.file] || 'assets/'+item.file+'.webp';
    const license=!item.terms?'':item.license ? anchor(item.license,item.terms) : '<a href="'+esc(licenseSource())+'" download="image-licenses.txt">'+esc(item.terms)+'</a>';
    const ram=row.image==='biwinBoard';
    const canEnlarge=ModelProfiles.has(m)||ram||['goFoot','goCharger9'].includes(row.image)||m==='g1'&&['inspire','revo','mid'].includes(row.image);
    const img='<img class="depth-photo" src="'+esc(src)+'" alt="'+esc(item.name+' · '+item.type)+'">';
    const photo=ram?'<span class="ram-plate">'+img+ramMarks+'</span>':img;
    const zoom=canEnlarge?'<button type="button" class="product-zoom" data-enlarge-product aria-label="放大图片">'+photo+'</button>':photo;
    const note=ram?'<details class="photo-note"><summary>照片与装机依据</summary><p>'+esc('照片作者的图注将内存写为 SK hynix，与图中可见的 BIWIN 丝印有出入。容量取自中邮样机记录。')+'</p>'+anchor('https://arxiv.org/abs/2509.14096','论文及许可')+'</details>':'';
    return '<figure class="depth-figure model-photo" data-image-owner="'+esc(owner.id)+'" data-asset="'+esc(item.file)+'" data-object="'+esc(n.id)+'">'+zoom+'<figcaption><strong>'+esc(item.name)+'</strong> · '+esc(item.type)+(item.edit?' · '+esc(item.edit):'')+'<span class="image-context">'+esc(caption || row.context)+'</span>'+anchor(item.source,item.credit)+(license?' · '+license:'')+(row.url!==item.source||row.alternate?' · '+reference(m,owner):'')+note+'</figcaption></figure>';
  }
  const d435iArticle='https://doi.org/10.3389/fbioe.2024.1401686';
  function indexHtml(){
    const entry=(name,url,caption)=>'<article><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a><p class="proof">'+esc(caption)+'</p></article>';
    const images=Object.values(material).map(item=>entry(item.name,item.source,[item.type,item.credit,item.terms,item.edit].filter(Boolean).join(' · ')));
    const byUrl=new Map();
    function add(url,label){
      if(!url)return;
      if(!byUrl.has(url))byUrl.set(url,new Set());
      byUrl.get(url).add(label);
    }
    for(const [m,records] of Object.entries(entries)){
      for(const [id,row] of Object.entries(records)){
        const title=DepthAtlas.tree(m).get(id)?.title||material[row.image]?.name||model[m].name;
        add(row.url,title+' · '+row.label);
        if(row.alternate)add(row.alternate,title+' · 原厂规格书');
      }
    }
    for(const item of Object.values(material))if(item.license)add(item.license,item.terms);
    for(const [url,labels] of byUrl){
      const [label,...others]=labels;
      images.push(entry(label,url,others.join(' · ')));
    }
    images.push(entry('论文及许可','https://arxiv.org/abs/2509.14096','G1 主板实拍'));
    images.push(entry('RealSense D435i',d435iArticle,'© Orban et al., 2024 · Fig. 13B · CC BY 4.0 · 外部实验平台，局部裁切'));
    for(const robot of Object.values(model))images.push(entry(robot.name+' · 整机技术线稿',robot.photo,'v1.6.0 · 参考整机官方页，由本站绘制。引线标示功能区域。'));
    return '<h3>图像与线稿来源</h3>'+images.join('')+'<h3>补充模型文件</h3>'+
      entry('Inspire DFQ',entries.g1['c13-1y3x0nj'].url,'宇树模型库 · DFQ 右手 · BSD 3-Clause')+
      entry('BrainCo Revo 2',entries.g1.revo2.url,'强脑 Revo 2 右手模型 · Apache-2.0')+ReportGallery.sourceIndex();
  }

  return {figure,reference,indexHtml,d435iArticle};
})();


Object.assign(window.ATLAS_EN,{"G1 主板实拍": "G1 mainboard photograph", "①、② 是处理器旁印有 BIWIN 的两颗芯片。中邮另拆的一台 G1 装有两颗各 4 GB 的佰维内存，合计 8 GB。": "① and ② mark two BIWIN packages beside the processor. China Post Securities recorded two 4 GB BIWIN memory packages (8 GB total) in a separate G1 teardown.", "照片作者的图注将内存写为 SK hynix，与图中可见的 BIWIN 丝印有出入。容量取自中邮样机记录。": "The photo caption identifies SK hynix memory, while the packages visible here are marked BIWIN. The capacity comes from the China Post teardown.", "中邮样机 · 第 27 页图 20": "China Post sample · p. 27, Fig. 20", "照片与装机依据": "Photograph and installation evidence", "论文及许可": "Paper and license"});

Object.assign(window.ATLAS_EN,{"基础版开箱实拍": "Base edition unboxing photograph", "宇树适配文档产品图": "Product image from Unitree integration documentation", "强脑手册图 9 显示基础版装箱实物；G1 选配按对应配置记录。": "Fig. 9 in the BrainCo manual shows the base hand in its box. G1 options are documented by configuration.", "宇树适配资料中的 RH56DFX 外观；报告列举因时五指手，具体交付料号待核。": "RH56DFX shown in Unitree integration documentation. The report lists an Inspire five-finger hand; the delivered part number is unverified."});

Object.assign(window.ATLAS_EN,{
  "宇树图中放大的是可快换足端总成。56 g 为单件重量；足端力反馈的配置另见 Q02。": "Unitree’s inset shows the replaceable foot assembly. The 56 g weight is per foot. See Q02 for force feedback by edition.",
  "铭牌为福洋 FY33609000，33.6 V、9 A。该样品与 EDU 的 9 A 规格相符，具体交付批次的供应商待核。": "The Fuyuang FY33609000 sample is marked 33.6 V, 9 A. Its rating matches the EDU specification. The supplier for individual deliveries remains unverified.",
  "另见 DFQ 右手模型（与上图 RH56DFX 分列）": "Separate reference: DFQ right-hand model (the photo shows RH56DFX)",
  "Revo 2 原厂右手模型": "Revo 2 manufacturer’s right-hand model",
  "原厂附件定位图": "Manufacturer’s accessory location image",
  "拆解样品铭牌实拍": "Nameplate photograph of a teardown sample",
  "作者发布的铭牌照片": "Nameplate photograph published by the author",
  "补充模型文件": "Supplementary model files",
  "宇树模型库 · DFQ 右手 · BSD 3-Clause": "Unitree model repository · DFQ right hand · BSD 3-Clause",
  "强脑 Revo 2 右手模型 · Apache-2.0": "BrainCo Revo 2 right-hand model · Apache-2.0",
  "原厂附件资料": "Manufacturer’s accessory documentation"
});
