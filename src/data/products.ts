/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-sap-1',
    name: {
      zh: '优质防沙沙柳灌树苗 (扦插代)',
      en: 'Premium Salix Saplings (Ordos Drought-Resistant Clones)',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠮᠣᠳᠣᠨ ᠴᠠᠭᠠᠨ'
    },
    category: 'sapling',
    description: {
      zh: '精选鄂尔多斯高原优良沙柳品种，经过耐旱和防风沙驯化。高存活率（＞88%），极强根系发育能力，是荒漠化治理与防沙治沙工程的首选。',
      en: 'Selected from top-grade Ordos Plateau Salix clones, acclimatized for severe desert arid regions. High survival rate (＞88%) with deep-root development, ideal for anti-desertification projects.',
      mn: 'ᠡᠯᠡᠰᠦ ᠲᠣᠭᠲᠠᠭᠠᠬᠤ ᠰᠠᠯᠢᠬᠤ ᠤᠷᠭᠤᠮᠠᠯ'
    },
    price: {
      CNY: 2.5,
      USD: 0.35,
      EUR: 0.32
    },
    unit: {
      zh: '株',
      en: 'plant',
      mn: 'ᠴᠢᠷ'
    },
    location: {
      zh: '鄂尔多斯 杭锦旗',
      en: 'Hanggin Banner, Ordos',
      mn: 'ᠣᠷᠳᠣᠰ'
    },
    cooperative: {
      zh: '杭锦旗苏里德牧民绿化合作社',
      en: 'Sulide Herdsmen Greening Cooperative',
      mn: 'ᠰᠦᠯᠳᠡ ᠬᠣᠷᠰᠢᠶ᠎ᠠ'
    },
    stock: 250000,
    carbonOffset: 12.5, // 12.5 kg CO2 per plant life cycle
    image: 'bg-emerald-50 text-emerald-600',
    tags: {
      zh: ['沙生灌木', '防风固沙', '高成活率', '鄂尔多斯'],
      en: ['Arid Shrub', 'Sand Fixation', 'High Survival', 'Ordos'],
      mn: ['ᠰᠠᠯᠢᠬᠤ', 'ᠡᠯᠡᠰᠦ ᠬᠠᠮᠠᠭᠠᠯᠠᠯ']
    },
    specifications: {
      zh: [
        { key: '规格高度', value: '80cm - 120cm' },
        { key: '基径粗度', value: '1.2cm - 1.8cm' },
        { key: '根系长度', value: '≥25cm' },
        { key: '成活期望', value: '85% ~ 93% (配合常规补水)' }
      ],
      en: [
        { key: 'Standard Height', value: '80cm - 120cm' },
        { key: 'Base Diameter', value: '1.2cm - 1.8cm' },
        { key: 'Root Length', value: '≥25cm' },
        { key: 'Survival Rate', value: '85% ~ 93% with irrigation' }
      ],
      mn: [
        { key: '高', value: '80cm - 120cm' },
        { key: '粗', value: '1.2cm - 1.8cm' }
      ]
    }
  },
  {
    id: 'prod-bio-1',
    name: {
      zh: '沙柳高热值压缩生物质颗粒',
      en: 'High-Calorific Salix Biomass Fuel Pellets',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠪᠢᠣᠮᠠᠰ ᠦᠷᠡᠯ'
    },
    category: 'biomass',
    description: {
      zh: '利用沙柳三年生平茬（割灌）所得的多余枝干，通过高压无胶粘合工艺制成。含水率极低，燃值高达4200大卡/千克，是燃煤发电厂和工业清洁能源的完美替代品。',
      en: 'Manufactured from 3-year cycle sustainable coppiced Salix branches using zero-binder high-pressure compression. Super low ash content, calorific value reaches 4200 kcal/kg, perfect substitute for clean industrial boilers.',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠪᠢᠣᠮᠠᠰ ᠬᠦᠴᠦᠨ'
    },
    price: {
      CNY: 950,
      USD: 132.5,
      EUR: 122.0
    },
    unit: {
      zh: '吨',
      en: 'ton',
      mn: 'ᠲᠣᠨ'
    },
    location: {
      zh: '乌审旗 毛乌素沙地',
      en: 'Uxin Banner, Maowusu',
      mn: 'ᠦᠦᠰᠢᠨ'
    },
    cooperative: {
      zh: '毛乌素库布齐沙地生态农林能源联社',
      en: 'Maowusu-Kubuqi Eco-Agricultural Energy Union',
      mn: '生态ᠬᠣᠷᠰᠢᠶ᠎ᠠ'
    },
    stock: 1200,
    carbonOffset: 1250, // 1250 kg of CO2 equivalent saving vs standard coal per ton
    image: 'bg-amber-50 text-amber-700',
    tags: {
      zh: ['可再生能源', '零碳燃料', '高热值', '绿色电力'],
      en: ['Renewable Energy', 'Zero-Carbon', 'High Calorific', 'Green Power'],
      mn: ['ᠪᠢᠣᠮᠠᠰ', 'ᠳᠠᠯᠠᠨ ᠳᠤᠭᠠᠭᠤ']
    },
    specifications: {
      zh: [
        { key: '发热量', value: '3900~4400 kcal/kg' },
        { key: '含水率', value: '≤ 6.5%' },
        { key: '灰分含量', value: '≤ 1.2%' },
        { key: '颗粒直径', value: '8mm ' }
      ],
      en: [
        { key: 'Heat Value', value: '3900~4400 kcal/kg' },
        { key: 'Moisture', value: '≤ 6.5%' },
        { key: 'Ash Content', value: '≤ 1.2%' },
        { key: 'Diameter', value: '8mm' }
      ],
      mn: [
        { key: '热', value: '4200大卡' },
        { key: '径', value: '8mm' }
      ]
    }
  },
  {
    id: 'prod-car-1',
    name: {
      zh: '内蒙古防风沙绿化碳汇额度 (VCS标准)',
      en: 'Inner Mongolia Salix Carbon Offsets (VCS Standard)',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠨᠢᠭᠡᠳᠦᠯ ᠲᠡᠭᠡᠷ'
    },
    category: 'carbon',
    description: {
      zh: '来源于库布齐和阿拉善沙漠地区大型沙柳营造林项目，通过了国际自愿碳标准(VCS)以及CCER双重签发认证。每张碳券代表1吨二氧化碳吸收额度，提供带有区块链上链以及国家林业局登记编号的防伪证书。',
      en: 'Generated from massive scale Salix afforestation in Kubuqi & Alxa Deserts. Dual-verified by VCS & CCER standards. Each credit represents 1 metric ton of CO2 offset, coupled with real-time blockchain tracing certificates.',
      mn: 'ᠨᠡᠭᠡᠳᠦᠯ ᠡᠯᠡᠰᠦ ᠲᠡᠭᠡᠷ'
    },
    price: {
      CNY: 78,
      USD: 10.8,
      EUR: 10.0
    },
    unit: {
      zh: '吨 tCO₂e',
      en: 'tCO₂e',
      mn: 'ᠲᠣᠨ ᠨᠢᠭᠡᠳᠦᠯ'
    },
    location: {
      zh: '库布齐沙漠 达拉特旗',
      en: 'Kubuqi Desert, Dalad Banner',
      mn: 'ᠬᠤᠪᠤᠴᠢ'
    },
    cooperative: {
      zh: '库布齐亿利绿色碳汇开发商',
      en: 'Kubuqi Green Carbon Sink Development Group',
      mn: 'ᠬᠤᠪᠤᠴᠢ ᠬᠣᠷᠰᠢᠶ᠎ᠠ'
    },
    stock: 45000,
    carbonOffset: 1000, // 1000 kg CO2 direct offset
    image: 'bg-sky-50 text-sky-600',
    tags: {
      zh: ['国际VCS认证', '区块链可溯', '企业零碳方案', '精准扶贫'],
      en: ['VCS Certified', 'Blockchain Tracked', 'Corporate Net Zero', 'Eco-Poverty Relief'],
      mn: ['ᠲᠣᠨ ᠨᠢᠭᠡᠳᠦᠯ', 'ᠬᠣᠷᠰᠢᠶ᠎ᠠ']
    },
    specifications: {
      zh: [
        { key: '标准协议', value: 'VCS (Voluntary Carbon Standard) v4.3' },
        { key: '减排类型', value: 'Afforestation & Reforestation (ARR)' },
        { key: '上链登记', value: 'AntChain / GS Registry ID' },
        { key: '溯源村庄', value: '沙柳种植户/牧民股份合作社共保' }
      ],
      en: [
        { key: 'Standard Protocol', value: 'VCS (Voluntary Carbon Standard) v4.3' },
        { key: 'Reduction Type', value: 'Afforestation & Reforestation (ARR)' },
        { key: 'Blockchain Reg', value: 'AntChain / GS Registry ID' },
        { key: 'Local Community', value: 'Salix Growers & Herders Stock Co-ops' }
      ],
      mn: [
        { key: '标', value: 'VCS Standard' },
        { key: '溯', value: '区块链' }
      ]
    }
  },
  {
    id: 'prod-cra-1',
    name: {
      zh: '传统非遗手工沙柳枝编织家居筐',
      en: 'Handicraft Salix Wickerwork Storage Basket',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠰᠢᠷᠤᠢ ᠡᠪᠡᠰᠦ'
    },
    category: 'craft',
    description: {
      zh: '内蒙古非物质文化遗产手工编织。选用柔韧度极高的一年生脱皮沙柳条，经水浸、蒸煮、晾晒，纯手工密织而成。质地古朴粗犷，防潮耐用，具有淡淡的沙草香。',
      en: 'UNESCO-listed Intangible Cultural Heritage wickerwork from local herdsmen. Handwoven with highly flexible de-skinned 1-year old Salix stems. Solid, natural, moisture-proof, emits an authentic desert aroma.',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠰᠢᠷᠤᠢ ᠡᠪᠡᠰᠦ'
    },
    price: {
      CNY: 180,
      USD: 25.0,
      EUR: 23.0
    },
    unit: {
      zh: '件',
      en: 'piece',
      mn: 'ᠰᠢᠷ'
    },
    location: {
      zh: '阿拉善 左旗',
      en: 'Alxa Left Banner',
      mn: 'ᠠᠯᠠᠱᠠ'
    },
    cooperative: {
      zh: '阿拉善非遗传统柳编手工艺人同盟',
      en: 'Alxa Intangible Wickerwork Artisans Guild',
      mn: 'ᠠᠯᠠᠱᠠ ᠬᠣᠷᠰᠢᠶ᠎ᠠ'
    },
    stock: 850,
    carbonOffset: 5.2, // 5.2 kg CO₂ storage
    image: 'bg-stone-100 text-amber-800',
    tags: {
      zh: ['非物资文化遗产', '纯手工制作', '可降解材质', '牧民合作社'],
      en: ['Intangible Heritage', '100% Handcrafted', 'Biodegradable', 'Herders Union'],
      mn: ['ᠡᠪᠡᠰᠦ', 'ᠰᠢᠷᠤᠢ ᠡᠪᠡᠰᠦ']
    },
    specifications: {
      zh: [
        { key: '主要材质', value: '天然去皮沙柳条（韧性）' },
        { key: '编织工艺', value: '传统穿筢密织 / 双重收口' },
        { key: '外形尺寸', value: '45cm × 35cm × 30cm (中号)' },
        { key: '防霉处理', value: '无醛中药防霉蒸煮 + 天然蜂蜡封油' }
      ],
      en: [
        { key: 'Core Material', value: 'Natural peeled Salix rods' },
        { key: 'Weave Method', value: 'Traditional Cross-weave with double rims' },
        { key: 'Dimensions', value: '45cm x 35cm x 30cm (Medium)' },
        { key: 'Preservation', value: 'Non-toxic herbal steam cured & beeswax coat' }
      ],
      mn: [
        { key: '材', value: '天然去皮' },
        { key: '工', value: '手工密织' }
      ]
    }
  },
  {
    id: 'prod-sap-2',
    name: {
      zh: '沙柳格栅式治沙草方格机械围沙板',
      en: 'Vanguard Salix Palisade / Pre-fab Straw Grids',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠡᠯᠡᠰᠦ ᠬᠠᠮᠠᠭᠠᠯᠠᠯ'
    },
    category: 'sapling',
    description: {
      zh: '专门预先绑装成捆的平茬新鲜沙柳杆。现场展开可极快铺筑为1x1m的“沙柳沙障(草方格)”。比传统稻草麦秸能多维持使用5年以上，沙粒阻阻率高达92%以上，加速流沙自然修复。',
      en: 'Prematurely bundled dry and flexible Salix stakes engineered for swift deploy of 1x1m sand-fixing checkerboards. Outlasts standard straw grids by 5+ years, securing a 92% dunes movement reduction.',
      mn: 'ᠡᠯᠡᠰᠦ ᠲᠣᠭᠲᠠᠭᠠᠬᠤ ᠬᠠᠱᠡ'
    },
    price: {
      CNY: 45,
      USD: 6.2,
      EUR: 5.8
    },
    unit: {
      zh: '捆 (可铺设约15㎡)',
      en: 'bundle (15㎡ area)',
      mn: 'ᠪᠠᠭᠤ'
    },
    location: {
      zh: '浑善达克沙地 正蓝旗',
      en: 'Zhenglan Banner, Hunshandake',
      mn: 'ᠰᠢᠯᠤᠭᠤᠨ ᠬᠥᠬᠡ'
    },
    cooperative: {
      zh: '浑善达克苏鲁那防沙治沙绿色先锋队',
      en: 'Hunshandake Suluna Sand-Control Pioneers',
      mn: '先锋ᠬᠣᠷᠰᠢᠶ᠎ᠠ'
    },
    stock: 5500,
    carbonOffset: 85.0, // 85 kg because of stabilizing and keeping ground seeds safe
    image: 'bg-stone-50 text-stone-600',
    tags: {
      zh: ['荒漠先锋', '快速铺设', '可降解网格', '5年超长寿命'],
      en: ['Desert Vanguard', 'Rapid Install', 'Biodegradable Grid', '5-Year Longevity'],
      mn: ['ᠬᠠᠱᠡ', 'ᠬᠣᠷᠰᠢᠶ᠎ᠠ']
    },
    specifications: {
      zh: [
        { key: '每捆标准', value: '沙柳杆25支（高1.5米）' },
        { key: '防护面积', value: '可完整拼出 15-20个标准沙障方格' },
        { key: '固风等级', value: '可阻挡 8~9 级荒漠强沙尘暴' },
        { key: '植物相容', value: '极高，可完美作为柠条、羊柴飞播根基' }
      ],
      en: [
        { key: 'Specs per bundle', value: '25 Heavy Stakes (1.5m length)' },
        { key: 'Standard coverage', value: 'Builds 15 to 20 solid checkerboard cells' },
        { key: 'Wind Resistance', value: 'Protects soils up to Beaufort Scale 8-9 storms' },
        { key: 'Arid Seed Cohort', value: 'Encourages air-seeded native grass stabilization' }
      ],
      mn: [
        { key: '标', value: '25支/捆' },
        { key: '面', value: '15平米' }
      ]
    }
  },
  {
    id: 'prod-cra-2',
    name: {
      zh: '沙柳烧制生态空气净化活性炭',
      en: 'Sand-Willow Sustainable Active Carbon Filter',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠰᠢᠷᠤᠢ ᠬᠣᠷ'
    },
    category: 'craft',
    description: {
      zh: '精拔内蒙古苏尼特与阿尔巴斯等沙地灌木平茬修剪枝，在850℃极限干馏和超高压过热蒸汽多重活化下烧制。微孔发达，比表面积是竹炭的1.6倍。完美治理室内异味、吸湿干燥。包装袋均采用粗麻，可重复使用。',
      en: 'Made from high-density stems pruning wood of Inner Mongolian desert fringe under 850°C dry carbonization and steam activation. Offers 1.6x pore surface area than regular bamboo carbon, superb for luxury air purification.',
      mn: 'ᠰᠠᠯᠢᠬᠤ ᠬᠣᠷ'
    },
    price: {
      CNY: 65,
      USD: 9.0,
      EUR: 8.3
    },
    unit: {
      zh: '盒',
      en: 'box',
      mn: 'ᠬᠠᠭᠴᠠ'
    },
    location: {
      zh: '阿拉善 右旗 巴丹吉林',
      en: 'Right Banner, Alxa',
      mn: 'ᠠᠯᠠᠱᠠ'
    },
    cooperative: {
      zh: '巴丹吉林大漠绿源深加工牧业合作社',
      en: 'Badain Jaran Desert Deep-Processing Co-op',
      mn: 'ᠬᠣᠷᠰᠢᠶ᠎ᠠ'
    },
    stock: 2400,
    carbonOffset: 15.0, // 15 kg locks CO2 permanently inside filter material
    image: 'bg-gray-100 text-gray-800',
    tags: {
      zh: ['极速吸附', '双效活化', '天然环保', '平茬循环利用'],
      en: ['Super Absorption', 'Dual Activation', '100% Sustainable', 'Coppice Material'],
      mn: ['ᠬᠣᠷ', 'ᠬᠣᠷᠰᠢᠶ᠎ᠠ']
    },
    specifications: {
      zh: [
        { key: '材料硬度', value: '≥ 85% 强摩擦抗碎' },
        { key: '比表面积', value: '1150 ㎡ / g' },
        { key: '碘吸附值', value: '≥ 1050 mg / g' },
        { key: '核心包材', value: '天然粗老苎麻袋 + 食品级油纸防潮中盒' }
      ],
      en: [
        { key: 'Material hardness', value: '≥ 85% crush resistant' },
        { key: 'Specific surface', value: '1150 ㎡ / g' },
        { key: 'Iodine absorption', value: '≥ 1050 mg / g' },
        { key: 'Pouch Bag material', value: 'Natural organic hemp sacks + Food-grade paper' }
      ],
      mn: [
        { key: '特', value: '1150平米/克' },
        { key: '用', value: '吸附' }
      ]
    }
  }
];

export const DESERT_REGIONS = [
  {
    id: 'kubuqi',
    name: { zh: '库布齐沙漠', en: 'Kubuqi Desert', mn: 'ᠬᠤᠪᠤᠴᠢ' },
    facts: {
      zh: '中国第七大沙漠，通过“政府政策支持、企业产业投资、农牧民市场化参与、生态科技创新”的库布齐模式，沙柳固沙覆盖面积已达数百万亩，实现整体绿化奇迹。',
      en: 'China’s 7th largest desert. Globally acclaimed for the "Kubuqi Model" uniting government, enterprises, and herdsmen. Millions of mu of Salix forests have generated carbon offset ecosystems.',
      mn: 'ᠬᠤᠪᠤᠴᠢ ᠡᠯᠡᠰᠦ'
    },
    achievedGreen: '53%',
    coopsCount: 14,
    activeSalixArea: '320,000 亩'
  },
  {
    id: 'maowusu',
    name: { zh: '毛乌素沙地', en: 'Maowusu Sandland', mn: 'ᠮᠠᠦᠦᠰᠦ' },
    facts: {
      zh: '位于鄂尔多斯南部，通过几代治沙人与牧民不懈的沙柳种植。如今这片沙地已经接近100%得到沙柳和植被覆盖，将要彻底从中国地图上退出的“神奇绿色奇迹”。',
      en: 'Located in southern Ordos. Through decades of relentless Salix planting and cooperative biomass development, Maowusu is near-fully stabilized, disappearing from the desert map.',
      mn: 'ᠮᠠᠦᠦᠰᠦ'
    },
    achievedGreen: '93%',
    coopsCount: 22,
    activeSalixArea: '680,000 亩'
  },
  {
    id: 'alxa',
    name: { zh: '阿拉善沙漠区', en: 'Alxa Deserts', mn: 'ᠠᠯᠠᠱᠠ' },
    facts: {
      zh: '合并巴丹吉林、腾格里与乌兰布和三大荒芜沙漠，风阻沙害剧烈。由于气候极端，目前由大型牧业合作社和碳汇发展机构，依托沙柳灌障加飞播，建立千里的防沙生命屏障。',
      en: 'Encompasses Badain Jaran, Tengger and Ulan Buh deserts. Herdsmen cooperatives here weave historical wickerworks from Salix coppicing, funding massive carbon offset afforest projects.',
      mn: 'ᠠᠯᠠᠱᠠ'
    },
    achievedGreen: '38%',
    coopsCount: 9,
    activeSalixArea: '180,000 亩'
  },
  {
    id: 'hunshandake',
    name: { zh: '浑善达克沙地', en: 'Hunshandake Sandfield', mn: 'ᠬᠥᠨᠰᠢᠨ' },
    facts: {
      zh: '距离北京最近的沙沙源通道。通过国家“三北防护林”重大治沙示范网，大力推广网格化沙柳沙障围固流沙并锁风水分，实现了沙尘输入减量78%的宏伟成就。',
      en: 'The closest sand storm passage to Beijing. Combats desertification using grid-pattern palisades woven from willow cuttings, retaining humidity and dropping silt imports by 78%.',
      mn: 'ᠬᠥᠨᠰᠢᠨ'
    },
    achievedGreen: '65%',
    coopsCount: 12,
    activeSalixArea: '220,005 亩'
  }
];

export const TRADING_LEDGER = [
  { id: 'tx-1', buyer: 'München Carbon Fund GmbH', country: 'DE', category: 'carbon', amount: '8,000 tCO₂e', val: '624k CNY', date: 'Just now' },
  { id: 'tx-2', buyer: '中能电力（浙江）集团', country: 'CN', category: 'biomass', amount: '450 Tons', val: '427.5k CNY', date: '3 mins ago' },
  { id: 'tx-3', buyer: 'Ordos Afforestation Gov Joint', country: 'CN', category: 'sapling', amount: '80,000 plants', val: '200k CNY', date: '12 mins ago' },
  { id: 'tx-4', buyer: 'Tokyo Sustainable Handcrafts Inc', country: 'JP', category: 'craft', amount: '350 pcs', val: '63k CNY', date: '40 mins ago' },
  { id: 'tx-5', buyer: 'SingaGreen Eco Solutions', country: 'SG', category: 'carbon', amount: '3,200 tCO₂e', val: '249.6k CNY', date: '1 hour ago' }
];
