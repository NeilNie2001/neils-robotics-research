/* Verified edition matches. An entry matches the specific evidence row, not the entire part or supplier. */
const editionCapabilityViews = {
  "x2": {
    "01": {
      "E1R · 旗舰焕新版胸前": {
        "Ultra 旗舰版": {
          "config": "Ultra · 胸前 E1R",
          "values": [
            "30 m @ 100 klx",
            "120°"
          ],
          "notes": [
            "垂直视场 90°。厂家列最远 75 m，但未注明该极限值的靶标及照度。测距精密度 ±5 cm（1σ）对应 10–30 m、50% 反射率靶标。"
          ],
          "sources": [
            "E1",
            "E1MAN",
            "XS",
            "REV_5"
          ]
        }
      }
    },
    "02": {
      "旗舰焕新版 · 前向深度": {
        "Ultra 旗舰版": {
          "config": "Ultra · 前向深度",
          "values": [
            "Gemini 335 · RGB-D",
            "0.26–3 m"
          ],
          "notes": [
            "基线50 mm；1280×800 @ 30 fps。2 m、指定分辨率及中央90%×90% ROI下，空间精度RMSE≤1.5%。另列的最高帧率需按模式读取。",
            "智元另列最高60 fps，未将其与最高深度分辨率配对。1280×800、2 m处的深度视场为90°×65°（±3°）。",
            "产品资料的 0.26–3 m 和 V1.6 手册的理想 0.3–3 m 按文件分别读取。特定模式的最小可测深度与理想工作距离是不同指标。"
          ],
          "sources": [
            "XS",
            "X2_ORBBEC",
            "REV_5"
          ]
        }
      },
      "旗舰焕新版 · 森云": {
        "Ultra 旗舰版": {
          "config": "Ultra · 森云相机",
          "values": [
            "前视、交互、后视 RGB",
            "—"
          ],
          "notes": [
            "前／后视传感器均列 2064 × 1552，最高分别 40／30 fps；交互相机 2608 × 1960、最高 30 fps。SDK 前视双目及后视话题为 2048 × 1536、10 Hz。部分后视相机旋转 90° 安装。"
          ],
          "sources": [
            "XS",
            "R106",
            "REV_5"
          ]
        }
      }
    },
    "07": {
      "旗舰焕新版": {
        "Ultra 旗舰版": {
          "config": "Ultra · 运控主机",
          "values": [
            "PC1 运控",
            "与PC2、PC3分设"
          ],
          "notes": [
            "PC3负责交互，PC2供开发。三台电脑的任务和性能边界不同。"
          ],
          "sources": [
            "XC",
            "XT",
            "REV_5"
          ]
        }
      }
    },
    "12": {
      "旗舰焕新版 · 外设": {
        "Ultra 旗舰版": {
          "config": "本版外设供电",
          "values": [
            "12 V / 3 A · 48 V / 5 A",
            "两路额定输出"
          ],
          "notes": [
            "接口表逐版列出 12 V 和 48 V 两路输出。PMU 刷新率另见开发接口资料。"
          ],
          "sources": [
            "X2_EXT",
            "REV_5"
          ]
        },
        "旗舰焕新版": {
          "config": "本版外设供电",
          "values": [
            "12 V / 3 A · 48 V / 5 A",
            "两路额定输出"
          ],
          "notes": [
            "接口表逐版列出 12 V 和 48 V 两路输出。PMU 刷新率另见开发接口资料。"
          ],
          "sources": [
            "X2_EXT",
            "REV_5"
          ]
        },
        "EDU": {
          "config": "本版外设供电",
          "values": [
            "12 V / 3 A · 48 V / 5 A",
            "两路额定输出"
          ],
          "notes": [
            "接口表逐版列出 12 V 和 48 V 两路输出。PMU 刷新率另见开发接口资料。"
          ],
          "sources": [
            "X2_EXT",
            "REV_5"
          ]
        }
      }
    },
    "19": {
      "旗舰焕新版": {
        "Ultra 旗舰版": {
          "config": "整机工作环境",
          "values": [
            "具体风道待核",
            "整机 −10 至 40 ℃"
          ],
          "notes": [
            "环境温度适用于整机；未确认每一版的大腿风扇配置。"
          ],
          "sources": [
            "REV_5"
          ],
          "node": null
        },
        "旗舰焕新版": {
          "config": "整机工作环境",
          "values": [
            "具体风道待核",
            "整机 −10 至 40 ℃"
          ],
          "notes": [
            "环境温度适用于整机；未确认每一版的大腿风扇配置。"
          ],
          "sources": [
            "REV_5"
          ],
          "node": null
        },
        "EDU": {
          "config": "整机工作环境",
          "values": [
            "具体风道待核",
            "整机 −10 至 40 ℃"
          ],
          "notes": [
            "环境温度适用于整机；未确认每一版的大腿风扇配置。"
          ],
          "sources": [
            "REV_5"
          ],
          "node": null
        }
      }
    },
    "04": {
      "旗舰焕新版": {
        "旗舰焕新版": {
          "config": "旗舰焕新版",
          "values": [
            "3 × USB-C · 2 × GbE",
            "5 / 10 Gbps"
          ],
          "notes": [
            "RK3588 侧的单个 USB-C 为 5 Gbps；Orin 侧两个 USB-C 共享 10 Gbps。"
          ],
          "sources": [
            "REV_9",
            "XT"
          ]
        }
      }
    }
  },
  "s2": {
    "04": {
      "背部接口": {
        "工业版": {
          "config": "工业版 · 背部接口",
          "values": [
            "背部外部接口",
            "逐口速率待核"
          ],
          "notes": [
            "工业版部位图标出接口位置，逐口协议和板级器件仍待核。"
          ],
          "sources": [
            "S2_MAP"
          ]
        }
      }
    },
    "10": {
      "V1.0 手册": {
        "EDU": {
          "config": "EDU · 电源规格",
          "values": [
            "2.5 h · 综合续航",
            "48 V · 系统电压",
            "54 V / 8 A 充电"
          ],
          "notes": [
            "本行列 EDU 手册的电源数据；续航工况和工业版双包的对应关系待核。"
          ],
          "sources": [
            "SE",
            "S2_SERVICE",
            "S2_V1PC",
            "S2BATMAN"
          ]
        }
      }
    },
    "18": {
      "V1.0 手册": {
        "EDU": {
          "config": "EDU · 整机参数",
          "values": [
            "70 kg · 不含灵巧手",
            "臂展177 cm",
            "双臂最大15 kg"
          ],
          "notes": [
            "EDU 硬件表列不含灵巧手的重量、臂展及双臂最大负载。"
          ],
          "sources": [
            "SE",
            "S2_V1PC"
          ]
        }
      }
    },
    "11": {
      "V1.0 手册": {
        "EDU": {
          "config": "EDU · 整包电压",
          "values": [
            "48 V 锂电系统",
            "化学体系待核"
          ],
          "notes": [
            "工业双包电芯原厂、料号及循环寿命仍待核实。"
          ],
          "sources": [
            "SE",
            "S2_V1PC"
          ]
        }
      }
    }
  },
  "x30": {
    "02": {
      "标准及巡检选件": {
        "标准本体": {
          "config": "标准本体",
          "values": [
            "机头广角相机",
            "未披露"
          ],
          "notes": [
            "标准本体的头部配置可查，双光云台属于巡检选件。"
          ],
          "sources": [
            "D"
          ]
        }
      }
    },
    "04": {
      "标准及扩展控制器": {
        "标准本体": {
          "config": "标准本体",
          "values": [
            "两组对外网口",
            "逐口共享带宽待核"
          ],
          "notes": [
            "本体端口见机身接口图。"
          ],
          "sources": [
            "XI",
            "D"
          ]
        },
        "选装智能控制器": {
          "config": "选装智能控制器",
          "values": [
            "供电 LAN 口及两个 USB 2.0",
            "逐口共享带宽待核"
          ],
          "notes": [
            "这些接口位于选装智能控制器。"
          ],
          "sources": [
            "XI",
            "D"
          ]
        }
      }
    }
  },
  "go2": {
    "07": {
      "标准本体": {
        "Go2 AIR": {
          "config": "标准本体",
          "values": [
            "宇树步态控制",
            "按机身及关节状态调步"
          ],
          "notes": [
            "四版配置表均列基本动作；此项仅记录本体步态控制。"
          ],
          "sources": [
            "GO",
            "UT_MODE"
          ]
        },
        "Go2 PRO": {
          "config": "标准本体",
          "values": [
            "宇树步态控制",
            "按机身及关节状态调步"
          ],
          "notes": [
            "四版配置表均列基本动作；此项仅记录本体步态控制。"
          ],
          "sources": [
            "GO",
            "UT_MODE"
          ]
        },
        "Go2 X": {
          "config": "标准本体",
          "values": [
            "宇树步态控制",
            "按机身及关节状态调步"
          ],
          "notes": [
            "四版配置表均列基本动作；此项仅记录本体步态控制。"
          ],
          "sources": [
            "GO",
            "UT_MODE"
          ]
        },
        "Go2 EDU": {
          "config": "标准本体",
          "values": [
            "宇树步态控制",
            "按机身及关节状态调步"
          ],
          "notes": [
            "四版配置表均列基本动作；此项仅记录本体步态控制。"
          ],
          "sources": [
            "GO",
            "UT_MODE"
          ]
        }
      }
    },
    "08": {
      "开发接口": {
        "Go2 EDU": {
          "config": "Go2 EDU",
          "values": [
            "关节控制",
            "关节反馈"
          ],
          "notes": [
            "SDK字段可核对，机内接口板速率与收发器待识别。"
          ],
          "sources": [
            "UT_GOSDK",
            "GOJ",
            "GO"
          ]
        }
      }
    },
    "09": {
      "本体": {
        "Go2 EDU": {
          "config": "Go2 EDU",
          "values": [
            "机身惯性数据",
            "速率待核"
          ],
          "notes": [
            "本体与L2内置IMU独立。L2的500 Hz上报率只适用于雷达。"
          ],
          "sources": [
            "UT_GOSDK",
            "U2",
            "GO"
          ]
        }
      }
    }
  }
};
const capabilityContext = {
  "x2": {
    "03": {
      "title": "基础处理器与开发电脑 · 配置资料",
      "notes": [
        "此行的 Orin 属于 PC2。另据 AimDK，Ultra 和旗舰焕新版的基础处理器均列 RK3588S 与 RK3588，EDU 列 RK3588。"
      ],
      "sources": [
        "REV_5",
        "REV_6"
      ]
    },
    "04": {
      "title": "接口配置资料",
      "notes": [
        "另看 EDU 的单个 USB-C，接运控侧；EDU 接口说明不支持 5G，也没有 SIM 卡座。",
        "瑞芯微侧USB-C为5 Gbps；Orin侧两个USB-C共享10 Gbps。旧旗舰2A+2C，人人造版1C。"
      ],
      "sources": [
        "REV_9",
        "X2_DEBUG",
        "XT"
      ]
    }
  },
  "s2": {
    "18": {
      "title": "年报与开发手册 · 不同资料口径",
      "notes": [
        "优必选 2025 年报介绍的 Walker S2 有 52 个自由度。开发手册描述的三代手配置全身为 42 个自由度，其中每只手 6 个。两份资料均未给出覆盖所有订单的配置对应表。"
      ],
      "sources": [
        "REV_16",
        "REV_17"
      ]
    }
  }
};
(() => {
  const bindings = {
  "x2": {
    "01": {
      "E1R · 旗舰焕新版胸前": [
        "Ultra 旗舰版",
        "旗舰焕新版"
      ]
    },
    "02": {
      "旗舰焕新版 · 前向深度": [
        "Ultra 旗舰版",
        "旗舰焕新版"
      ],
      "旗舰焕新版 · 森云": [
        "Ultra 旗舰版",
        "旗舰焕新版"
      ]
    },
    "03": {
      "旗舰开发电脑 PC2": [
        "Ultra 旗舰版",
        "旗舰焕新版"
      ]
    },
    "04": {
      "旗舰焕新版": [
        "旗舰焕新版"
      ]
    },
    "06": {
      "旗舰开发电脑": [
        "Ultra 旗舰版",
        "旗舰焕新版"
      ]
    },
    "07": {
      "旗舰焕新版": [
        "Ultra 旗舰版",
        "旗舰焕新版"
      ]
    },
    "09": {
      "胸、胯各一只": [
        "Ultra 旗舰版",
        "旗舰焕新版"
      ]
    },
    "12": {
      "旗舰焕新版 · 外设": [
        "Ultra 旗舰版",
        "旗舰焕新版",
        "EDU"
      ]
    },
    "14": {
      "旗舰焕新版": [
        "旗舰焕新版"
      ]
    },
    "15": {
      "旗舰焕新版 · PowerFlow": [
        "旗舰焕新版"
      ]
    },
    "16": {
      "旗舰焕新版": [
        "旗舰焕新版"
      ]
    },
    "18": {
      "旗舰焕新版": [
        "旗舰焕新版"
      ]
    },
    "19": {
      "旗舰焕新版": [
        "Ultra 旗舰版",
        "旗舰焕新版",
        "EDU"
      ]
    },
    "20": {
      "外设电源口": [
        "Ultra 旗舰版",
        "旗舰焕新版",
        "EDU"
      ]
    }
  },
  "s2": {
    "01": {
      "工业版 · 双目视觉": [
        "工业版"
      ]
    },
    "02": {
      "工业版": [
        "工业版"
      ]
    },
    "04": {
      "背部接口": [
        "工业版"
      ]
    },
    "06": {
      "开发配置": [
        "EDU"
      ]
    },
    "08": {
      "开发接口": [
        "EDU"
      ]
    },
    "09": {
      "EDU 开发接口": [
        "EDU"
      ]
    },
    "10": {
      "V1.0 手册": [
        "EDU"
      ],
      "工业双电池": [
        "工业版"
      ]
    },
    "11": {
      "V1.0 手册": [
        "EDU"
      ]
    },
    "12": {
      "开发接口": [
        "EDU"
      ]
    },
    "15": {
      "开发手册配置": [
        "EDU"
      ]
    },
    "16": {
      "开发接口": [
        "EDU"
      ]
    },
    "17": {
      "开发配置": [
        "EDU"
      ]
    },
    "18": {
      "工业版": [
        "工业版"
      ],
      "V1.0 手册": [
        "EDU"
      ]
    },
    "20": {
      "机身背部": [
        "工业版"
      ]
    }
  },
  "go2": {
    "07": {
      "标准本体": [
        "Go2 AIR",
        "Go2 PRO",
        "Go2 X",
        "Go2 EDU"
      ]
    },
    "08": {
      "开发接口": [
        "Go2 EDU"
      ]
    },
    "09": {
      "本体": [
        "Go2 EDU"
      ]
    }
  },
  "x30": {
    "01": {
      "标准机 · 前后各两颗": [
        "标准本体"
      ]
    },
    "02": {
      "标准及巡检选件": [
        "标准本体"
      ]
    },
    "03": {
      "标准运控主机": [
        "标准本体"
      ],
      "标准感知主机": [
        "标准本体"
      ]
    },
    "04": {
      "标准及扩展控制器": [
        "标准本体",
        "选装智能控制器"
      ]
    },
    "05": {
      "主机状态接口": [
        "标准本体"
      ]
    },
    "06": {
      "标准运控与感知主机": [
        "标准本体"
      ]
    },
    "07": {
      "运控主机": [
        "标准本体"
      ]
    },
    "08": {
      "开发接口": [
        "标准本体"
      ]
    },
    "09": {
      "UDP 状态接口": [
        "标准本体"
      ]
    },
    "10": {
      "标准电池包": [
        "标准本体"
      ]
    },
    "11": {
      "标准电池包": [
        "标准本体"
      ]
    },
    "12": {
      "本体外接供电": [
        "标准本体"
      ]
    },
    "14": {
      "标准本体": [
        "标准本体"
      ]
    },
    "15": {
      "标准本体": [
        "标准本体"
      ]
    },
    "16": {
      "关节状态接口": [
        "标准本体"
      ]
    },
    "17": {
      "关节状态接口": [
        "标准本体"
      ]
    },
    "18": {
      "标准本体": [
        "标准本体"
      ]
    },
    "19": {
      "整机额定": [
        "标准本体"
      ]
    },
    "20": {
      "外部扩展口": [
        "标准本体"
      ]
    },
    "Q01": {
      "标准本体": [
        "标准本体"
      ]
    },
    "Q02": {
      "标准本体": [
        "标准本体"
      ]
    }
  }
};
  for (const [machine, parts] of Object.entries(bindings)) {
    for (const [part, matches] of Object.entries(parts)) {
      for (const row of capabilityParts[part].models[machine]) {
        if (Object.hasOwn(matches, row.config)) row.editions = matches[row.config];
      }
    }
  }
  const addedRows = {
  "x2": {
    "03": [
      {
        "config": "两款旗舰 · 基础处理器",
        "values": [
          "RK3588S + RK3588",
          "基础板分工待核"
        ],
        "notes": [
          "AimDK 在两款旗舰的基础算力板列均列出两种芯片，PC2 的 Orin 另列。"
        ],
        "sources": [
          "REV_5",
          "XC"
        ],
        "editions": [
          "Ultra 旗舰版",
          "旗舰焕新版"
        ],
        "node": "c03-pzqjkc"
      },
      {
        "config": "EDU · 原配 PC1",
        "values": [
          "RK3588",
          "无内置 PC2、PC3"
        ],
        "notes": [
          "EDU 原配 PC1 采用 RK3588；原厂配置表未列内置 PC2 或 PC3。"
        ],
        "sources": [
          "REV_5",
          "XC"
        ],
        "editions": [
          "EDU"
        ],
        "node": "c03-pzqjkc"
      }
    ],
    "04": [
      {
        "config": "EDU · 调试接口",
        "values": [
          "1 × USB-C · 1 × GbE",
          "5 Gbps"
        ],
        "notes": [
          "EDU 的 USB-C 接入运控侧；按该版接口说明，EDU 不支持 5G，也没有 SIM 卡座。"
        ],
        "sources": [
          "REV_9",
          "REV_5"
        ],
        "editions": [
          "EDU"
        ]
      },
      {
        "config": "Ultra · 调试接口",
        "values": [
          "2 × USB-A · 2 × USB-C · 2 × GbE",
          "5 / 10 Gbps"
        ],
        "notes": [
          "RK3588 侧的 A/C 共享 5 Gbps，Orin 侧的 A/C 共享 10 Gbps。"
        ],
        "sources": [
          "REV_9",
          "REV_5"
        ],
        "editions": [
          "Ultra 旗舰版"
        ]
      }
    ]
  }
};
  for (const [machine, parts] of Object.entries(addedRows)) {
    for (const [part, rows] of Object.entries(parts)) capabilityParts[part].models[machine].push(...rows);
  }
  const refreshedPorts = capabilityParts['04'].models.x2.find(row => row.config === '旗舰焕新版');
  refreshedPorts.notes = editionCapabilityViews.x2['04']['旗舰焕新版']['旗舰焕新版'].notes;
  for (const [zh,en] of Object.entries({
  "型号测量条件见原厂规格，装机归属见机型手册。": "Measurement conditions come from the component specification. Installation follows the robot manual.",
  "Ultra · 胸前 E1R": "Ultra · chest E1R",
  "Ultra · 前向深度": "Ultra · forward depth",
  "Ultra · 森云相机": "Ultra · Sensyun cameras",
  "Ultra · 运控主机": "Ultra · motion computer",
  "本版外设供电": "External power for this edition",
  "两路额定输出": "Two rated outputs",
  "接口表逐版列出 12 V 和 48 V 两路输出。PMU 刷新率另见开发接口资料。": "The interface table lists separate 12 V and 48 V outputs for each edition. PMU update rates are documented separately.",
  "整机工作环境": "Robot operating environment",
  "具体风道待核": "Air path unverified",
  "整机 −10 至 40 ℃": "Robot: −10 to 40 °C",
  "环境温度适用于整机；未确认每一版的大腿风扇配置。": "The temperature range applies to the robot. Thigh fan installation is unverified by edition.",
  "工业版 · 背部接口": "Industrial · rear interfaces",
  "背部外部接口": "Rear external ports",
  "逐口速率待核": "Per-port rates unverified",
  "工业版部位图标出接口位置，逐口协议和板级器件仍待核。": "The industrial diagram locates the ports. Per-port protocols and board components remain unverified.",
  "EDU · 电源规格": "EDU · power specifications",
  "本行列 EDU 手册的电源数据；续航工况和工业版双包的对应关系待核。": "EDU manual power specifications. Runtime conditions and correspondence to the industrial dual pack remain unverified.",
  "机头广角相机": "Front wide-angle camera",
  "标准本体的头部配置可查，双光云台属于巡检选件。": "The head camera is documented for the standard body. The dual-sensor gimbal is an inspection option.",
  "两组对外网口": "Two external Ethernet ports",
  "本体端口见机身接口图。": "See the robot interface diagram for the body ports.",
  "供电 LAN 口及两个 USB 2.0": "Powered LAN ports and two USB 2.0 ports",
  "这些接口位于选装智能控制器。": "These ports are on the optional smart controller.",
  "EDU · 整机参数": "EDU · robot specifications",
  "EDU 硬件表列不含灵巧手的重量、臂展及双臂最大负载。": "The EDU hardware table lists the weight without hands, arm span and maximum two-arm payload.",
  "EDU · 整包电压": "EDU · pack voltage",
  "四版配置表均列基本动作；此项仅记录本体步态控制。": "Basic actions are listed for all four editions. This entry covers onboard gait control.",
  "基础处理器与开发电脑 · 配置资料": "Base processors and development computers by edition",
  "此行的 Orin 属于 PC2。另据 AimDK，Ultra 和旗舰焕新版的基础处理器均列 RK3588S 与 RK3588，EDU 列 RK3588。": "The Orin here belongs to PC2. Separately, AimDK lists RK3588S and RK3588 as base processors in both flagships and RK3588 in EDU.",
  "接口配置资料": "Interface references by edition",
  "另看 EDU 的单个 USB-C，接运控侧；EDU 接口说明不支持 5G，也没有 SIM 卡座。": "For comparison, the single EDU USB-C port connects to motion control. Its interface documentation lists no 5G support or SIM slot.",
  "年报与开发手册 · 不同资料口径": "Annual report and development manual · evidence scope",
  "优必选 2025 年报介绍的 Walker S2 有 52 个自由度。开发手册描述的三代手配置全身为 42 个自由度，其中每只手 6 个。两份资料均未给出覆盖所有订单的配置对应表。": "UBTECH's 2025 annual report describes a Walker S2 with 52 degrees of freedom. The development manual describes a configuration with third-generation hands and 42 whole-body degrees of freedom, including six per hand. Neither document maps all customer orders to a configuration.",
  "两款旗舰 · 基础处理器": "Both flagships · base processors",
  "基础板分工待核": "Board assignment unverified",
  "AimDK 在两款旗舰的基础算力板列均列出两种芯片，PC2 的 Orin 另列。": "AimDK lists both chips in each flagship base-board column. The PC2 Orin is recorded separately.",
  "EDU · 原配 PC1": "EDU · factory PC1",
  "无内置 PC2、PC3": "No onboard PC2 or PC3",
  "EDU 原配 PC1 采用 RK3588；原厂配置表未列内置 PC2 或 PC3。": "The factory EDU configuration uses an RK3588 in PC1. Its specification lists no onboard PC2 or PC3.",
  "EDU · 调试接口": "EDU · debug interfaces",
  "EDU 的 USB-C 接入运控侧；按该版接口说明，EDU 不支持 5G，也没有 SIM 卡座。": "The EDU USB-C port connects to motion control. Its interface documentation lists no 5G support or SIM slot.",
  "Ultra · 调试接口": "Ultra · debug interfaces",
  "RK3588 侧的 A/C 共享 5 Gbps，Orin 侧的 A/C 共享 10 Gbps。": "The RK3588-side A/C pair shares 5 Gbps. The Orin-side A/C pair shares 10 Gbps.",
  "RK3588 侧的单个 USB-C 为 5 Gbps；Orin 侧两个 USB-C 共享 10 Gbps。": "The RK3588-side USB-C supports 5 Gbps. The two Orin-side USB-C ports share 10 Gbps."
})) {
    if (!Object.hasOwn(window.ATLAS_EN,zh)) window.ATLAS_EN[zh]=en;
  }
})();
