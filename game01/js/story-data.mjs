/**
 * 《西游·释厄卷》核心叙事、十四境配置、画外墨痕、血痂金身与四重开放结局
 */

export const POWER_RANKS = [
  { min: 0, title: '初生石猴', badge: '凡' },
  { min: 300, title: '水帘美猴王', badge: '王' },
  { min: 850, title: '东海夺宝客', badge: '侠' },
  { min: 1600, title: '齐天大圣', badge: '圣' },
  { min: 2600, title: '破炉火眼尊', badge: '尊' },
  { min: 3800, title: '斗战胜佛 · 破局者', badge: '佛' }
];

export const TREASURES = [
  {
    id: 'tr_stone_core',
    realmId: 'stone',
    name: '补天灵髓',
    rarity: '先天奇珍',
    power: 260,
    reversal: '天降异象 · 顽石破空！',
    buff: '行进与纵跃灵巧 +20%，破石而出即得先天造化'
  },
  {
    id: 'tr_king_seal',
    realmId: 'waterfall',
    name: '花果山王印',
    rarity: '群妖共尊',
    power: 320,
    reversal: '一跃穿瀑 · 百猴跪拜称王！',
    buff: '隔空吸取附近灵韵与仙桃，收宝范围大幅扩大'
  },
  {
    id: 'tr_bodhi_heart',
    realmId: 'bodhi',
    name: '斜月道心',
    rarity: '仙家绝学',
    power: 420,
    reversal: '三更密授 · 一念悟透筋斗云！',
    buff: '习得十万八千里【筋斗云】，云端疾行倍增'
  },
  {
    id: 'tr_golden_cudgel',
    realmId: 'dragon_palace',
    name: '如意金箍棒 · 披挂全套',
    rarity: '太古神兵',
    power: 680,
    reversal: '龙宫打脸 · 万斤神针听命暴缩！',
    buff: '解锁实体盘龙金箍棒三段连招，暴击伤害与范围暴涨'
  },
  {
    id: 'tr_brother_wine',
    realmId: 'brotherhood',
    name: '七圣虎皮金铠',
    rarity: '结义重宝',
    power: 460,
    reversal: '七圣齐聚 · 豪饮称齐天！',
    buff: '【翻跟斗 (R)】附带霸体金芒，撞飞沿途一切火灵与妖影'
  },
  {
    id: 'tr_peach_core',
    realmId: 'peach_garden',
    name: '九千年蟠桃真核',
    rarity: '天庭御珍',
    power: 580,
    reversal: '当众掀桌 · 反杀仙官吞尽仙桃！',
    buff: '连击道行加成 +50%，挥击自带炽金仙桃光爆'
  },
  {
    id: 'tr_fire_eye',
    realmId: 'furnace',
    name: '八卦火眼真瞳',
    rarity: '绝境神通',
    power: 720,
    reversal: '反蹬八卦炉 · 横扫三十六雷将！',
    buff: '解锁【火眼金睛 (F)】，照破一切画外暗线与秘宝金光'
  },
  {
    id: 'tr_banana_fan',
    realmId: 'bull_betrayal',
    name: '芭蕉扇残风',
    rarity: '太阴灵宝',
    power: 780,
    reversal: '一扇息八百里烈焰 · 破阵而过！',
    buff: '金箍棒第 3 击【如意突刺】额外释放横扫半屏的炽金旋风气浪'
  }
];

export const MOVEMENTS = [
  {
    id: 0,
    name: '矛盾',
    tag: '乐章一 · 矛盾',
    lyrics: [
      '石缝里长出的一阵风，偏要撞碎画好的天空',
      '他们说自在要有尺，我偏问是谁划了边',
      '明明从无牵挂处来，怎么一步步走进人的局',
      '想飞过十万八千里云，却总听见背后有脚步轻',
      '手里的棒越挥越重，心里的话越说越轻'
    ]
  },
  {
    id: 1,
    name: '一天',
    tag: '乐章二 · 一天',
    lyrics: [
      '五座山压下来不过一瞬，雪落五百年也像一天',
      '石头生出我，石头又吞回我，青苔爬过眉间',
      '曾经碰碗的兄弟隔着火海，再见面已是拔刀相向',
      '火眼看穿了白骨，却看不穿谁替我们写了剧本',
      '伤口化脓又风干结了痂，世人说那是袈裟，是金甲'
    ]
  },
  {
    id: 2,
    name: '放手',
    tag: '乐章三 · 放手',
    lyrics: [
      '每一片金身剥开都是血，斗战胜佛原来不曾赢过谁',
      '如果整幅长卷都是你的掌纹，我偏要走出画纸外',
      '或者就留在石头下面，听风把五百年吹成一句安稳',
      '不再问冥冥之中谁在推我，松开手，风就回来了',
      '从一块石头来，去往哪里，这一次由我自己落笔'
    ]
  }
];

export const CLUES = [
  {
    id: 'clue_old_monkey',
    title: '破绽一 · 全知的老猴子',
    realm: '第一境 · 跃瀑称王',
    summary: '一只从未离开过花果山的老通背猿猴，却精准知晓“阎王生死簿”与“十洲三岛海外仙山”，还在石猴刚称王、心防最松的那一天恰好开口引路。'
  },
  {
    id: 'clue_bodhi',
    title: '破绽二 · 淬刀即逐的祖师',
    realm: '第三境 · 三星三敲',
    summary: '菩提祖师三更暗授长生与战法（七十二变、筋斗云），却在练成当日立刻绝情驱逐、严禁提师名——与其说是怕惹祸，不如说是“刀既淬成，必须投回棋盘”。'
  },
  {
    id: 'clue_dragon',
    title: '破绽三 · 早已写好的御状',
    realm: '第四境 · 龙宫夺棒',
    summary: '老猴怎会知道东海龙宫深处藏着定海神针？老龙王前脚陪笑赠棒披甲，后脚连奏折墨迹都早已晾干——送你上天庭的阶梯，一早就铺好了。'
  },
  {
    id: 'clue_peach',
    title: '破绽四 · 上层的钓鱼试探',
    realm: '第六境 · 蟠桃试探',
    summary: '把最爱吃桃的野猴派去守天庭最高特权的蟠桃园，绝非疏忽，而是精准的服从性试探：忍气吞声就收作看门奴，掀桌偷吃便立刻名正言顺兴师问罪。'
  },
  {
    id: 'clue_furnace',
    title: '破绽五 · 故意留出的巽位',
    realm: '第七境 · 真火破炉',
    summary: '太上老君炼丹四十九日，偏偏留下东南“巽位”有风无火。烧不死你，反而熏出一双火眼金睛——因为后面还有一场必须由你唱主角的大戏，需要你“看得见妖，却说服不了人”。'
  }
];

export const SCABS = [
  {
    id: 'scab_furnace',
    part: '双目金瞳',
    slotY: 0.16,
    goldTitle: '火眼金睛 · 破妄金光',
    goldDesc: '世人艳羡的无上神通，一眼看穿三界伪装与魑魅魍魉。',
    bloodTitle: '八卦炉熏裂的眼角血痂',
    bloodDesc: '四十九日浓烟焦灼，泪腺烧干，瞳孔里结了一层永不褪去的暗红焦痂。看得越清，活得越孤。'
  },
  {
    id: 'scab_wuzhi',
    part: '双肩金铠',
    slotY: 0.34,
    goldTitle: '齐天护肩 · 百战金甲',
    goldDesc: '佛前最耀眼的金色披肩，象征降妖除魔的赫赫战功。',
    bloodTitle: '五指山下五百年碎骨血痂',
    bloodDesc: '铜丸铁汁、风霜雪压。双肩托举山岳五百年，血肉磨穿又长合、长合再磨穿，硬生生凝成了两块金色的死茧。'
  },
  {
    id: 'scab_headband',
    part: '额间金箍',
    slotY: 0.09,
    goldTitle: '净心金环 · 伏魔圣饰',
    goldDesc: '端正庄严的佛门金箍，收束顽劣心性，引其归入正道。',
    bloodTitle: '嵌进颅骨的环状紫痂',
    bloodDesc: '每一次紧箍咒响起，金环向内勒进皮肉。结痂、扯裂、再结痂——久而久之，不需要咒语，它已经长成了额骨的一部分。'
  },
  {
    id: 'scab_flame',
    part: '护心金甲',
    slotY: 0.49,
    goldTitle: '降魔护心镜 · 不动明光',
    goldDesc: '烈火不侵、刀枪不入的胸前明镜，护持金身圆满无缺。',
    bloodTitle: '火焰山故友反目的穿心痂',
    bloodDesc: '曾经在花果山一起摔碗喝酒的牛魔王，为了红孩儿拔剑相向。那道伤不在皮囊上，在胸口结成了一块冰冷发硬的血块。'
  },
  {
    id: 'scab_kasaya',
    part: '金色袈裟',
    slotY: 0.68,
    goldTitle: '锦襕佛衣 · 斗战胜佛金身',
    goldDesc: '十万八千里修得正果，披上金缕袈裟，位列灵山诸佛。',
    bloodTitle: '袈裟即结痂 · 浑身血壳镀金',
    bloodDesc: '三打白骨精的冤屈、一路的妥协与沉默，伤口化脓又结痂，最终连成一整件密不透风的硬壳——披上它，你就再也不会痛，也再不会飞了。'
  }
];

export const REALMS = [
  {
    id: 'stone',
    index: 0,
    seal: '序',
    name: '花果山巅 · 仙石',
    shortName: '仙石崩裂',
    desc: '补天顽石裂纹暗涌，轻触石身以破混沌',
    u: 0.52,
    movement: 0,
    wukongScale: 0.165,
    palette: {
      skyTop: '#1c2430',
      skyMid: '#4c4036',
      skyBot: '#cbb082',
      farHill: '#2e353d',
      midHill: '#3f453e',
      ground: '#2b2a24',
      accent: '#f0b85a',
      weather: 'sparks'
    },
    npc: {
      name: '补天仙石',
      role: '宿命之始',
      type: 'stone',
      scale: 0.28,
      u: 0.56,
      prompt: '轻触顽石 · 破石而出'
    },
    stage: {
      chapterTag: '序幕 · 石生',
      title: '仙石崩裂',
      sceneType: 'stone_birth',
      hintBadge: '交互：连击震裂顽石',
      interaction: {
        type: 'tap_burst',
        target: 4,
        label: '破石而出',
        tip: '连续点击（或按空格）积蓄灵气，震碎万年顽石'
      },
      beats: [
        {
          speaker: '旁白',
          role: '长卷初展',
          text: '东胜神洲傲来国海边，有一座花果山。山顶一块仙石，受日月精华亿万年，今夜忽生细微裂纹。'
        },
        {
          speaker: '石中灵识',
          role: '未名之石',
          text: '外面有风的味道，有海浪拍崖的声音。谁在外面等我？……管他是谁，这块石头关不住我！',
          requireAction: true
        },
        {
          speaker: '孙悟空',
          role: '初生石猴',
          text: '轰然一声，金光射冲斗府！我从石头里蹦出来了——天这样高，海这样阔，往后这幅天地长卷，我要自己走个痛快！'
        }
      ],
      onCompleteToast: '仙石已裂，长卷向东展开！向右行进前往花果山水帘洞。'
    }
  },
  {
    id: 'waterfall',
    index: 1,
    seal: '壹',
    name: '花果山 · 水帘洞',
    shortName: '跃瀑称王',
    desc: '飞瀑悬空如白练，一跃而入方见洞天，老猴在侧低语',
    u: 1.54,
    movement: 0,
    wukongScale: 0.175,
    palette: {
      skyTop: '#243a40',
      skyMid: '#587872',
      skyBot: '#d9d0b4',
      farHill: '#2f4b49',
      midHill: '#26413b',
      ground: '#253229',
      accent: '#7cd0c4',
      weather: 'mist'
    },
    npc: {
      name: '通背老猴',
      role: '引路者？',
      type: 'old_monkey',
      scale: 0.135,
      u: 1.56,
      prompt: '走近飞瀑与老猴 · 展开大屏'
    },
    stage: {
      chapterTag: '第一境 · 跃瀑',
      title: '水帘称王 · 老猴低语',
      sceneType: 'waterfall',
      hintBadge: '交互：看准水势纵身跃瀑',
      clueId: 'clue_old_monkey',
      interaction: {
        type: 'timing_leap',
        target: 1,
        label: '纵身跃入瀑布',
        tip: '点击跃入飞瀑水帘，闯入“花果山福地，水帘洞洞天”'
      },
      beats: [
        {
          speaker: '群猴',
          role: '花果山众',
          text: '“哪一个有本事的，钻进去寻个源头出来，不伤身体者，我等即拜他为王！”水声轰鸣，群猴不敢近前。'
        },
        {
          speaker: '石猴',
          role: '美猴王',
          text: '我进去！——瞑目蹲身，将身一纵，径跳入飞瀑泉中！',
          requireAction: true
        },
        {
          speaker: '通背老猴',
          role: '山中老猿',
          text: '大王今日虽快活，可曾想过百岁之后，一旦无常万事休，终归阎王老子管辖？唯独佛与仙与神圣三者，可躲过轮回，与天地同寿。',
          revealClue: true
        },
        {
          speaker: '孙悟空',
          role: '心生微澜',
          text: '（奇怪……你一辈子没出过花果山，连大洋都没渡过，怎么知道什么阎王生死簿，又怎么知道海外十洲三岛藏着神仙？）',
          choices: [
            {
              title: '先去学长生，管他谁说的！',
              sub: '野性 +1 · 迫不及待扎竹筏出海寻仙',
              wild: 1,
              fate: 0,
              reply: '老猴垂目一笑，身形在瀑雾里显得有些模糊：“大王只管向南赡部洲漂去，自有人等你。”'
            },
            {
              title: '盯紧老猴的眼睛追问来历',
              sub: '宿命感 +1 · 记下第一道画外破绽',
              wild: 0,
              fate: 1,
              reply: '老猴没有回答，只抬起枯瘦的手指指向东方雾海——那一瞬，他袖口竟飘出半缕不像山野的沉香味。'
            }
          ]
        }
      ],
      onCompleteToast: '获得画外墨痕 #1【全知的老猴子】，继续向右渡海寻仙。'
    }
  },
  {
    id: 'raft',
    index: 2,
    seal: '贰',
    name: '南赡部洲 · 雾江',
    shortName: '孤筏渡海',
    desc: '枯松为筏，苍茫江海雾色淡入淡出，独行十年寻道',
    u: 2.52,
    movement: 0,
    wukongScale: 0.145,
    palette: {
      skyTop: '#1b2733',
      skyMid: '#465d6e',
      skyBot: '#c6c9be',
      farHill: '#2d3f4d',
      midHill: '#233442',
      ground: '#1a2d3a',
      accent: '#a9c7d4',
      weather: 'fog'
    },
    npc: {
      name: '渡海枯竹筏',
      role: '孤舟独行',
      type: 'raft',
      scale: 0.22,
      u: 2.54,
      prompt: '登筏渡江 · 展开雾海剧场'
    },
    stage: {
      chapterTag: '第二境 · 孤筏',
      title: '沧海一筏 · 雾锁人间',
      sceneType: 'raft',
      hintBadge: '交互：划动竹筏冲开大雾',
      interaction: {
        type: 'tap_burst',
        target: 4,
        label: '奋力划桨渡海',
        tip: '点击划动竹篙，乘长风破开南赡部洲苍茫江雾'
      },
      beats: [
        {
          speaker: '旁白',
          role: '漂泊十年',
          text: '砍下枯松编作木筏，扯一片树叶当帆。江水漫漫，大雾起落，远处尘世的灯火在雾里忽明忽暗。'
        },
        {
          speaker: '孙悟空',
          role: '寻道行者',
          text: '浪再大也要划过去！人间争名夺利，都在生老病死里打转，我要找的是能真正长生自在的去处！',
          requireAction: true
        },
        {
          speaker: '樵夫歌声',
          role: '雾中远传',
          text: '“相逢处非仙即道，静坐讲黄庭。”——雾气散开一角，灵台方寸山的松影终于浮现在云端之上。'
        }
      ],
      onCompleteToast: '渡过茫茫沧海，前方即是灵台方寸山·斜月三星洞。'
    }
  },
  {
    id: 'bodhi',
    index: 3,
    seal: '叁',
    name: '灵台方寸山 · 三星洞',
    shortName: '三星三敲',
    desc: '松阴古洞，菩提祖师高坐讲道，戒尺三敲暗藏玄机',
    u: 3.55,
    movement: 0,
    wukongScale: 0.155,
    palette: {
      skyTop: '#18242e',
      skyMid: '#374c56',
      skyBot: '#d3c59e',
      farHill: '#263842',
      midHill: '#213137',
      ground: '#2b2d26',
      accent: '#e7c97a',
      weather: 'petals'
    },
    npc: {
      name: '菩提祖师',
      role: '授艺之师',
      type: 'bodhi',
      scale: 0.21,
      u: 3.56,
      prompt: '拜见菩提祖师 · 展开授艺大屏'
    },
    stage: {
      chapterTag: '第三境 · 悟道',
      title: '三敲脑瓜 · 悟得筋斗云',
      sceneType: 'bodhi_knocks',
      hintBadge: '交互：领受祖师三记戒尺',
      clueId: 'clue_bodhi',
      unlockSpell: 'cloud',
      interaction: {
        type: 'three_knocks',
        target: 3,
        label: '聆听戒尺敲头',
        tip: '点击领受菩提祖师的三下脑瓜敲，悟出“三更从后门入”的盘中之谜'
      },
      beats: [
        {
          speaker: '菩提祖师',
          role: '斜月三星洞主',
          text: '“这也不学，那也不学，你待如何？”话音未落，祖师走下高台，手持戒尺，朝你头上不轻不重敲了下来。'
        },
        {
          speaker: '盘中之谜',
          role: '三敲暗喻',
          text: '笃、笃、笃——三声清响，倒背着手走入里面，将中门关了。众师兄皆笑你挨打，唯你心头雪亮！',
          requireAction: true
        },
        {
          speaker: '菩提祖师',
          role: '三更暗授',
          text: '三更传你七十二变与十万八千里筋斗云。但记住——你这去，定生不良。凭你怎么惹祸行凶，却不许说是我的徒弟！',
          revealClue: true
        },
        {
          speaker: '孙悟空',
          role: '悟得筋斗云',
          text: '（师父既然早算出我“定生不良”，为何偏偏只教我隐遁逃命与翻天覆地的本事，教完便立刻赶我下山？）',
          choices: [
            {
              title: '叩谢师恩，踏云直上九霄！',
              sub: '野性 +1 · 解锁【筋斗云 (Q)】——云下山河朦胧淡出',
              wild: 1,
              fate: 0,
              reply: '一纵十万八千里！脚下云海翻涌，人间的山川城郭在云下瞬间模糊成一团淡墨。'
            },
            {
              title: '回头再看一眼三星洞匾额',
              sub: '宿命感 +1 · 隐约觉得“斜月三星”正是心字，也是局字',
              wild: 0,
              fate: 1,
              reply: '洞门早已化作一片空白山崖，仿佛从来无人居于此地。你带着筋斗云与满腹疑云飞向东海。'
            }
          ]
        }
      ],
      onCompleteToast: '习得【筋斗云 (Q)】！按 Q 键腾云体验俯瞰模糊视效，获得画外墨痕 #2。'
    }
  },
  {
    id: 'dragon_palace',
    index: 4,
    seal: '肆',
    name: '东海 · 水晶龙宫',
    shortName: '龙宫夺棒',
    desc: '深海幽蓝，定海神针隐现金芒，老龙王笑颜背后暗影浮动',
    u: 4.55,
    movement: 0,
    wukongScale: 0.135,
    palette: {
      skyTop: '#081b28',
      skyMid: '#0f394c',
      skyBot: '#216775',
      farHill: '#0b2b3a',
      midHill: '#114152',
      ground: '#0d2633',
      accent: '#5ce0d6',
      weather: 'bubbles'
    },
    npc: {
      name: '东海老龙王',
      role: '四海之主',
      type: 'dragon_king',
      scale: 0.255,
      u: 4.58,
      prompt: '面见龙王 · 拔取定海神针'
    },
    stage: {
      chapterTag: '第四境 · 夺棒',
      title: '定海神针 · 暗影奏章',
      sceneType: 'dragon_palace',
      hintBadge: '交互：催动如意金箍棒',
      clueId: 'clue_dragon',
      interaction: {
        type: 'tap_burst',
        target: 4,
        label: '喝令神针缩长如意',
        tip: '连续点击唤醒一万三千五百斤定海神针，令东海震荡'
      },
      beats: [
        {
          speaker: '东海龙王',
          role: '敖广',
          text: '上仙既嫌大刀太轻、画戟不称手，老龙海藏深处倒有一块天河定底神珍铁，这几日霞光艳艳，似在等它的主儿。'
        },
        {
          speaker: '如意金箍棒',
          role: '一万三千五百斤',
          text: '“再细些！再短些！”铁柱应声化作丈二金箍棒，龙宫珊瑚震颤，万千气泡奔涌上浮！',
          requireAction: true
        },
        {
          speaker: '画外暗影',
          role: '水幕背后',
          text: '老龙王笑眯眯奉上披挂凤翅紫金冠，可你余光扫过珊瑚屏风后——案几上早已铺好一份墨迹干透的《奏玉帝表》，连你何时来、拿什么兵器都写得丝毫不差！',
          revealClue: true
        },
        {
          speaker: '孙悟空',
          role: '手握金箍棒',
          text: '又是花果山那只老猴子让我来龙宫讨兵器！这哪里是我来抢宝，分明是有人把兵器塞进我手里，再催我上天庭！'
        }
      ],
      onCompleteToast: '夺得【如意金箍棒】！获得画外墨痕 #3【早已写好的御状】。'
    }
  },
  {
    id: 'brotherhood',
    index: 5,
    seal: '伍',
    name: '花果山 · 群妖饮宴',
    shortName: '好友相聚',
    desc: '灯火炽暖，牛魔王等七大圣把酒结义，一生最酣畅的一夜',
    u: 5.54,
    movement: 0,
    wukongScale: 0.17,
    palette: {
      skyTop: '#241819',
      skyMid: '#592d20',
      skyBot: '#d9934c',
      farHill: '#381e1a',
      midHill: '#4a261c',
      ground: '#2b1814',
      accent: '#ffba5c',
      weather: 'lanterns'
    },
    npc: {
      name: '平天大圣 · 牛魔王',
      role: '结义大哥',
      type: 'bull_king',
      scale: 0.275,
      u: 5.56,
      prompt: '与牛魔王痛饮结义 · 展开大屏'
    },
    stage: {
      chapterTag: '第五境 · 结义',
      title: '七圣饮宴 · 暂忘宿命',
      sceneType: 'brotherhood',
      hintBadge: '交互：与牛魔王碰碗痛饮',
      interaction: {
        type: 'tap_burst',
        target: 3,
        label: '举碗共饮椰酒',
        tip: '与牛魔王连干三大碗，记住今夜无拘无束的暖金灯火'
      },
      beats: [
        {
          speaker: '牛魔王',
          role: '结义大哥',
          text: '哈哈哈哈！贤弟好本事，一根棒子搅翻东海！来，今夜不谈什么天庭规矩，咱们七个兄弟排座次，你便是齐天大圣！'
        },
        {
          speaker: '花果山长夜',
          role: '一生最暖处',
          text: '火把映红半边夜空，酒碗相碰脆响连连。那一刻你真的以为，只要兄弟齐心，世上便没有压得住你们的山。',
          requireAction: true
        },
        {
          speaker: '牛魔王',
          role: '醉眼豪情',
          text: '“日后若天兵来犯，大哥替你挡着！只是贤弟——”他酒碗顿了顿，“上面那些大人物若是招安，给个高官厚禄，你真要去吗？”',
          choices: [
            {
              title: '“天地都装不下我，谁要给他们当差！”',
              sub: '野性 +2 · 砸碎酒碗，豪气冲天',
              wild: 2,
              fate: 0,
              reply: '牛魔王拍案大笑：“好！记住你今晚这句话，别哪天穿了他们的衣裳，倒回来打大哥！”——一语成谶。'
            },
            {
              title: '“去看看也无妨，我倒要瞧瞧他们葫芦里卖什么药。”',
              sub: '宿命感 +1 · 带着警惕赴天庭之约',
              wild: 0,
              fate: 1,
              reply: '夜风吹过灯笼，火光摇曳。你隐约觉得，这碗暖酒的余温，将来会成为最烫人的回忆。'
            }
          ]
        }
      ],
      onCompleteToast: '与牛魔王结下金兰之义——记住今夜的暖色，前方便是天庭蟠桃园。'
    }
  },
  {
    id: 'peach_garden',
    index: 6,
    seal: '陆',
    name: '天庭 · 蟠桃园',
    shortName: '蟠桃试探',
    desc: '仙雾缭绕，三千六百株蟠桃垂枝——上层对下层的精准试探',
    u: 6.55,
    movement: 0,
    wukongScale: 0.14,
    palette: {
      skyTop: '#2a2234',
      skyMid: '#735368',
      skyBot: '#f0cfa8',
      farHill: '#4f3a4f',
      midHill: '#634353',
      ground: '#3c2a34',
      accent: '#f7a599',
      weather: 'petals'
    },
    npc: {
      name: '监园仙官',
      role: '天庭耳目',
      type: 'official',
      scale: 0.185,
      u: 6.56,
      prompt: '步入蟠桃园 · 识破上层试探'
    },
    stage: {
      chapterTag: '第六境 · 试探',
      title: '蟠桃园 · 上层的考题',
      sceneType: 'peach_garden',
      hintBadge: '抉择：忍辱顺从 vs 掀桌吃桃',
      clueId: 'clue_peach',
      interaction: {
        type: 'tap_burst',
        target: 3,
        label: '定身仙女 · 掀开账册',
        tip: '点击揭开蟠桃园温和表象之下的天庭暗账'
      },
      beats: [
        {
          speaker: '监园仙官',
          role: '笑里藏刀',
          text: '“齐天大圣好福气啊。有官无禄？那玉帝便让你看管这最金贵的蟠桃园——只是记住，蟠桃盛会请的是三清四御、五方五老，名单里……可没写大圣的名字。”'
        },
        {
          speaker: '孙悟空',
          role: '冷笑看透',
          text: '让一只天生最爱吃桃的野猴守着满园仙桃，却连赴宴的资格都不给。这不是糊涂，是上头在试我的底线：看我是乖乖当个看门奴，还是忍不住伸手！',
          requireAction: true
        },
        {
          speaker: '画外墨痕',
          role: '未签的捉拿令',
          text: '风吹翻石桌上的金册——你还没偷吃半口桃，卷末却早已拟好了“妖猴窃桃乱宴、着十万天兵围剿”的草诏，只差填个时辰！',
          revealClue: true
        },
        {
          speaker: '天庭的局',
          role: '你如何回应？',
          text: '明知这是请君入瓮的钓鱼试探，你偏要怎么走这一步？',
          choices: [
            {
              title: '吃个精光！把瑶池仙宴一起掀了！',
              sub: '野性 +2 · 既然你演局，我就把戏台子一块砸了',
              wild: 2,
              fate: 0,
              reply: '你仰天大笑，挑最大最红的九千年蟠桃大嚼起来，一口仙酒泼在云阶上——要打便打，痛快！'
            },
            {
              title: '冷眼摘下一枚，留作看清天庭嘴脸的证物',
              sub: '宿命感 +1 · 冷静步入下一场风暴',
              wild: 0,
              fate: 1,
              reply: '你没有发狂，只是把半个桃核丢回仙官脚边：“回去告诉上面那位，考题我交卷了。”可天兵的号角，依然准时吹响了。'
            }
          ]
        }
      ],
      onCompleteToast: '获得画外墨痕 #4【上层的钓鱼试探】！前方兜率宫三昧真火正燃。'
    }
  },
  {
    id: 'furnace',
    index: 7,
    seal: '柒',
    name: '兜率宫 · 八卦炉与天兵',
    shortName: '真火破炉',
    desc: '三昧真火炽烈灼天，在窒息中突破破炉、挥棒横扫天兵',
    u: 7.55,
    movement: 1,
    wukongScale: 0.155,
    palette: {
      skyTop: '#1f0b0b',
      skyMid: '#6b1d14',
      skyBot: '#e36426',
      farHill: '#38100d',
      midHill: '#521710',
      ground: '#240c0a',
      accent: '#ff6e30',
      weather: 'embers'
    },
    npc: {
      name: '八卦炼丹炉',
      role: '三昧真火',
      type: 'furnace',
      scale: 0.27,
      u: 7.56,
      prompt: '闯入火海 · 破炉打怪突破'
    },
    stage: {
      chapterTag: '第七境 · 突破',
      title: '三昧真火 · 破炉成睛',
      sceneType: 'furnace_battle',
      hintBadge: '交互：连击破炉并横扫天兵',
      clueId: 'clue_furnace',
      scabId: 'scab_furnace',
      unlockSpell: 'eye',
      interaction: {
        type: 'tap_burst',
        target: 6,
        label: '怒蹬丹炉 · 挥棒破敌',
        tip: '在三昧真火的灼痛中连击积蓄爆发力，蹬倒八卦炉、击溃拦路天兵！'
      },
      beats: [
        {
          speaker: '三昧真火',
          role: '四十九日焚炼',
          text: '炉盖轰然落锁！滚烫的文武真火舔舐着皮毛，浓烟像钢针扎进双眼。你缩在东南巽位，眼泪瞬间烤干，血肉结出第一层焦硬的痂！'
        },
        {
          speaker: '孙悟空',
          role: '绝境突破',
          text: '烧吧！烧不死我，我就把你们的天宫烧穿！——开炉之日到了，给我破！！',
          requireAction: true
        },
        {
          speaker: '凌霄混战',
          role: '爽快打怪',
          text: '八卦炉轰然翻倒，火砖砸落凡尘！你双目燃起两簇暗红金焰，抡起金箍棒左右横扫，三十六员雷将、十万天兵节节败退，无人敢挡其锋！',
          revealClue: true
        },
        {
          speaker: '火眼初成',
          role: '凝结第一块血痂',
          text: '可你在漫天火光里突然愣了一瞬：太上老君炼丹万年，真会不小心把八卦炉的“巽位”风口留给自己？……第一块血痂在眼角风干，化作金色神通【火眼金睛】。'
        }
      ],
      onCompleteToast: '解锁【火眼金睛 (F)】！凝结血痂 #1【双目金瞳】，获得画外墨痕 #5！'
    }
  },
  {
    id: 'wuzhi_mountain',
    index: 8,
    seal: '捌',
    name: '两界山 · 五指山',
    shortName: '五指压山',
    desc: '如来巨掌遮天蔽日，从石头蹦出来，终究被石头压在石头下',
    u: 8.55,
    movement: 1,
    wukongScale: 0.115,
    palette: {
      skyTop: '#161412',
      skyMid: '#4c3b28',
      skyBot: '#c9a66b',
      farHill: '#2b241c',
      midHill: '#382e23',
      ground: '#211c17',
      accent: '#e6ba63',
      weather: 'dust'
    },
    npc: {
      name: '如来法相',
      role: '遮天巨掌',
      type: 'buddha',
      scale: 0.72,
      u: 8.62,
      prompt: '直面如来巨掌 · 宿命分岔点'
    },
    stage: {
      chapterTag: '第八境 · 宿命',
      title: '五指压山 · 掌中长卷',
      sceneType: 'wuzhi_palm',
      hintBadge: '核心分岔：反抗托天 或 甘守五百年',
      scabId: 'scab_wuzhi',
      revealPalmMinimap: true,
      interaction: {
        type: 'hold_resist',
        target: 6,
        label: '拼死托举五指山',
        tip: '连续奋力抵抗遮天压下的如来巨掌——感受体量悬殊的宿命之重'
      },
      beats: [
        {
          speaker: '如来法相',
          role: '万丈金身',
          text: '“你那筋斗云一去十万八千里，可曾飞出过我的掌心？”天幕骤暗，五根撑天肉柱化作金木水火土五座连峰，轰然翻覆压下！'
        },
        {
          speaker: '宿命降临',
          role: '石压顽石',
          text: '那一瞬间，视角抽离云端——你骇然看见，从花果山一路走来的整幅长卷山脉轮廓，本就是一只摊开的巨型佛掌！',
          requireAction: true
        },
        {
          speaker: '孙悟空',
          role: '被压山下',
          text: '好笑啊……我从一块石头里蹦出来，斗过龙王、闹过天宫，最后还是被一块更大的石头，死死压在石头下面五百年。',
          choices: [
            {
              title: '咬碎钢牙熬过五百年，我要活着走出这座山',
              sub: '继续西行长卷 · 凝结血痂 #2【双肩金铠】',
              wild: 1,
              fate: 1,
              reply: '铜丸咽喉，铁汁浇腹。双肩的血肉在山石重压下反复磨破结痂——你没死，你在等揭符的那一天。'
            },
            {
              title: '【开放支线】就留在这里吧，让我安静守完这五百年',
              sub: '直接触发结局二《五百年石》（看完后仍可回卷继续西行）',
              wild: 0,
              fate: 3,
              triggerEnding: 'five_hundred',
              reply: '你松开了紧攥着金箍棒的手。五百年很长，长到青苔封住双眼；五百年也很短，在天地眼里不过是一天。'
            }
          ]
        }
      ],
      onCompleteToast: '底部长卷已浮现【如来掌纹轮廓】！凝结血痂 #2【双肩金铠】。'
    }
  },
  {
    id: 'tang_monk',
    index: 9,
    seal: '玖',
    name: '两界山麓 · 霜雪揭符',
    shortName: '五百年遇唐僧',
    desc: '四季风雪流转如一天，唐僧揭下金字压帖，紧箍悄然落顶',
    u: 9.54,
    movement: 1,
    wukongScale: 0.155,
    palette: {
      skyTop: '#1c242e',
      skyMid: '#586775',
      skyBot: '#d9dfe2',
      farHill: '#394652',
      midHill: '#4c5964',
      ground: '#2d3338',
      accent: '#e2c57e',
      weather: 'snow'
    },
    npc: {
      name: '东土唐僧',
      role: '揭符之人',
      type: 'tang_monk',
      scale: 0.175,
      u: 9.56,
      prompt: '见揭符僧人 · 展开五百年雪景'
    },
    stage: {
      chapterTag: '第九境 · 揭符',
      title: '五百年雪 · 金箍落顶',
      sceneType: 'tang_monk',
      hintBadge: '交互：揭去山顶六字真言帖',
      scabId: 'scab_headband',
      equipHeadband: true,
      interaction: {
        type: 'tap_burst',
        target: 3,
        label: '揭下金字压帖',
        tip: '点击揭去压了五百年的“唵嘛呢叭咪吽”金帖，破山而出'
      },
      beats: [
        {
          speaker: '岁月蒙太奇',
          role: '五百年如一天',
          text: '春桃开了五百回，大雪封了五百冬。山下牧童换了一代又一代，直到一个穿白马素衣的和尚踏雪而来。'
        },
        {
          speaker: '唐僧',
          role: '取经人',
          text: '“徒弟，我揭去此帖，你便护我西行求取真经，可愿？”——金帖飘飞，五指山轰然崩开！',
          requireAction: true
        },
        {
          speaker: '紧箍咒',
          role: '自由的价码',
          text: '重见天日不过三日，一顶嵌金花帽便套上了头顶，化作一道再也摘不下来的金箍。它向里勒紧皮肉，额间渗出血线——走出了一座山，却戴上了另一座更轻、更痛的山。'
        }
      ],
      onCompleteToast: '重获行走之身，头顶已生【紧箍】；凝结血痂 #3【额间金箍】。'
    }
  },
  {
    id: 'companions',
    index: 10,
    seal: '拾',
    name: '高老庄 · 流沙河 · 鹰愁涧',
    shortName: '徒众归位',
    desc: '八戒、沙僧、白龙马——原来西行路上全是天庭放逐的伤疤',
    u: 10.55,
    movement: 1,
    wukongScale: 0.16,
    palette: {
      skyTop: '#242936',
      skyMid: '#5a5c6b',
      skyBot: '#cbbba4',
      farHill: '#393d4c',
      midHill: '#464854',
      ground: '#29292f',
      accent: '#b4c6d4',
      weather: 'rain'
    },
    npc: {
      name: '八戒 · 沙僧 · 白龙马',
      role: '同病相怜者',
      type: 'companions',
      scale: 0.19,
      u: 10.56,
      prompt: '会合三位师弟 · 展开三境联画'
    },
    stage: {
      chapterTag: '第十境 · 同行',
      title: '高老庄 · 流沙河 · 白龙马',
      sceneType: 'companions_triptych',
      hintBadge: '交互：依次唤醒三位同行者',
      interaction: {
        type: 'three_companions',
        target: 3,
        label: '唤醒下一位同行者',
        tip: '点击依次展开鹰愁涧、高老庄、流沙河三段往事'
      },
      beats: [
        {
          speaker: '西行联画',
          role: '三个被贬者',
          text: '一路向西，你陆续遇见了三个同样带着天庭旧伤的同伴：鹰愁涧吞马的玉龙三太子、高老庄装醉的天蓬元帅、流沙河每七日受飞剑穿胸的卷帘大将。'
        },
        {
          speaker: '同行者的秘密',
          role: '三幕展开',
          text: '点击切换三段画幅，听他们低声说出各自被贬下界的真相——原来你们四人，全是上层棋盘里等待“戴罪立功”的弃子。',
          requireAction: true
        },
        {
          speaker: '猪八戒',
          role: '净坛使者？',
          text: '“猴哥，别老瞪着天上看啦。白龙卸了龙角当脚力，沙师弟项上还挂着九颗骷髅，老猪我也只想吃顿饱饭。真经拿不拿得到不要紧，咱们几个别死在半道上就行。”'
        }
      ],
      onCompleteToast: '白龙马、猪八戒、沙和尚皆已入卷同行，前方热浪灼天——火焰山将至。'
    }
  },
  {
    id: 'bull_betrayal',
    index: 11,
    seal: '拾壹',
    name: '火焰山 · 芭蕉洞外',
    shortName: '故友背叛',
    desc: '八百里火焰山，牛魔王与红孩儿拔刀相向——最痛是故人成仇',
    u: 11.55,
    movement: 1,
    wukongScale: 0.155,
    palette: {
      skyTop: '#1c090c',
      skyMid: '#6e1918',
      skyBot: '#d95328',
      farHill: '#3b0e10',
      midHill: '#571513',
      ground: '#260b0a',
      accent: '#ff4e2b',
      weather: 'embers'
    },
    npc: {
      name: '牛魔王 & 红孩儿',
      role: '昔日大哥',
      type: 'bull_angry',
      scale: 0.285,
      u: 11.58,
      prompt: '直面牛魔王与红孩儿 · 展开断义剧场'
    },
    stage: {
      chapterTag: '第十一境 · 反目',
      title: '火焰山 · 故人拔刀',
      sceneType: 'bull_betrayal',
      hintBadge: '抉择：斩断旧义 vs 留手不忍',
      scabId: 'scab_flame',
      interaction: {
        type: 'tap_burst',
        target: 4,
        label: '格挡混铁棍与三昧火',
        tip: '在冲天火海里接住昔日大哥与红孩儿的怒击'
      },
      beats: [
        {
          speaker: '牛魔王',
          role: '目眦欲裂',
          text: '“好一个齐天大圣！当年花果山摔碗喝酒时你说过什么？如今你戴上了他们的金箍，害我儿红孩儿被观音套上五个金箍去做童子，还要抢我妻子的芭蕉扇！”'
        },
        {
          speaker: '红孩儿的三昧火',
          role: '旧焰重燃',
          text: '火光瞬间撕碎了当年花果山饮宴的暖金记忆！混铁棍呼啸砸落，你分不清脸上烫得生疼的是火浪，还是曾经那碗未凉的结义酒。',
          requireAction: true
        },
        {
          speaker: '孙悟空',
          role: '胸口剧痛',
          text: '大哥，我……若我不借扇，师父过不去；若我借了扇，就亲手把我们当年最痛快的那一夜烧成灰。',
          choices: [
            {
              title: '收住三分力道，宁挨一棍也不招天兵围剿',
              sub: '野性 +1 · 守住最后一点兄弟情分，胸口结下暗红血痂',
              wild: 1,
              fate: 0,
              reply: '你硬生生扛下牛魔王一棍，血染锁子甲，只低声说了一句：“大哥，对不住。”牛魔王怔住半晌，红着眼掷出了芭蕉扇。'
            },
            {
              title: '为了西行大局，狠心请天兵哪吒合力镇压',
              sub: '宿命感 +2 · 踏过故友身躯，护心金甲彻底冷硬',
              wild: 0,
              fate: 2,
              reply: '哪吒风火轮斩落，牛魔王被牵着鼻环押往西方。你站在熄灭的焦土上，胸口那道裂痕迅速结成了一块发硬的金色护心痂。'
            }
          ]
        }
      ],
      onCompleteToast: '火焰熄灭，情义已碎；凝结血痂 #4【护心金甲】。'
    }
  },
  {
    id: 'white_bone',
    index: 12,
    seal: '拾贰',
    name: '白虎岭 · 白骨荒原',
    shortName: '三打白骨精',
    desc: '左眼凡人慈悲，右眼火眼白骨——清醒的人注定被驱逐',
    u: 12.55,
    movement: 1,
    wukongScale: 0.16,
    palette: {
      skyTop: '#161b20',
      skyMid: '#3b444b',
      skyBot: '#9ea39d',
      farHill: '#252c31',
      midHill: '#30363b',
      ground: '#1d2124',
      accent: '#d9d7c5',
      weather: 'fog'
    },
    npc: {
      name: '白骨夫人',
      role: '画皮幻影',
      type: 'white_bone',
      scale: 0.18,
      u: 12.56,
      prompt: '逼近白虎岭 · 开启双重视野剧场'
    },
    stage: {
      chapterTag: '第十二境 · 蒙冤',
      title: '三打白骨精 · 凡眼与火眼',
      sceneType: 'white_bone_split',
      hintBadge: '交互：在双重视野下三挥金箍棒',
      scabId: 'scab_kasaya',
      interaction: {
        type: 'three_strikes',
        target: 3,
        label: '挥棒击破画皮',
        tip: '左屏是唐僧眼中的无辜凡人，右屏是火眼金睛中的森森白骨——每一次挥棒都会引动紧箍剧痛'
      },
      beats: [
        {
          speaker: '白虎岭',
          role: '双重视野分裂',
          text: '山雾间走来提篮村姑、寻女老妇、白发老翁。唐僧眼底尽是悲悯善念；而你灼伤结痂的火眼金睛里，三具画皮之下全是森白枯骨与黑气！'
        },
        {
          speaker: '三击画皮',
          role: '紧箍裂血',
          text: '第一棒，紧箍勒破眉骨；第二棒，鲜血顺鬓角淌进袈裟；第三棒，白骨精彻底化作一堆“白骨夫人”脊骨——唐僧却颤抖着写下了一纸贬书！',
          requireAction: true
        },
        {
          speaker: '唐僧',
          role: '一纸贬书',
          text: '“猴头！你这般滥杀无辜，我容你不得，去罢！”——你抹去额角温热的血，看着手上逐渐风干发硬的血痂，忽然明白了一个词。'
        },
        {
          speaker: '孙悟空',
          role: '大彻大悟',
          text: '袈裟……结痂。原来世人要的从来不是真相，只是伤口被遮住后的体面。浑身血痂连成一片，等到了灵山，便是最体面的“斗战胜佛金身”。'
        }
      ],
      onCompleteToast: '凝结最终血痂 #5【金色袈裟】！十万八千里尽头——灵山雷音寺就在前方。'
    }
  },
  {
    id: 'lingshan',
    index: 13,
    seal: '终',
    name: '灵山 · 大雷音寺',
    shortName: '真经与真相',
    desc: '金阶尽头，斗战胜佛金身倒影下全是血痂；老猴子在此候你多时',
    u: 13.52,
    movement: 2,
    wukongScale: 0.145,
    palette: {
      skyTop: '#241b12',
      skyMid: '#78582c',
      skyBot: '#f5d993',
      farHill: '#4a371d',
      midHill: '#634923',
      ground: '#332515',
      accent: '#ffe399',
      weather: 'gold'
    },
    npc: {
      name: '老猴子 · 执卷影',
      role: '幕后推手',
      type: 'old_monkey_final',
      scale: 0.19,
      u: 13.56,
      prompt: '踏上灵山金阶 · 揭晓真相与开放结局'
    },
    stage: {
      chapterTag: '终境 · 放手',
      title: '灵山真相 · 血痂成佛或破卷自在',
      sceneType: 'lingshan_finale',
      hintBadge: '开放终局：自由选择你的结局',
      interaction: {
        type: 'peel_gold',
        target: 3,
        label: '剥开金身倒影',
        tip: '点击剥开灵山金池中“斗战胜佛”的金色铠甲，看清底下每一块血痂'
      },
      beats: [
        {
          speaker: '大雷音寺',
          role: '获得真经',
          text: '钟鼓齐鸣，万佛低眉。真经已入手中，面前金池映出一尊光芒万丈的“斗战胜佛”金身。可你伸手触碰水面，金箔竟一片片剥落——'
        },
        {
          speaker: '金身真相',
          role: '血痂化甲',
          text: '每一块闪耀的金甲底下，都是八卦炉的焦眼、五指山的碎肩、紧箍的紫痕、火焰山的裂心、白虎岭的冤血！原来金身就是全身结痂，袈裟就是把伤痛穿成规矩。',
          requireAction: true
        },
        {
          speaker: '通背老猴',
          role: '执卷引路人',
          text: '石阶尽头，花果山那只老猴子拄着拐杖站在卷轴最右端，身后山影竟化作半只淡墨佛掌：“大王，你终于走完了。从花果山到灵山，从破石到压石，这幅画卷，可是圆满？”'
        },
        {
          speaker: '孙悟空',
          role: '最终抉择',
          text: '原来冥冥之中推着我走的，是你，是菩提，是龙王，是蟠桃园，也是当年不肯认命、一步步往里闯的我自己。——如今走到了画卷尽头，我要怎么收尾？',
          dynamicFinalChoices: true
        }
      ],
      onCompleteToast: '终章已落幕。你随时可回卷自由漫游，或重赴五指山、灵山体验全部四重结局。'
    }
  }
];

export const ENDINGS = {
  free: {
    id: 'free',
    seal: '结局一 · 自在',
    title: '大圣自在',
    subtitle: '石头就是石头，不给谁砌墙，也不做谁的佛',
    theme: 'free',
    narrative:
      '你没有接过那件金光闪闪的袈裟，反而反手一棒砸碎了灵山长卷的最右边界！画纸崩裂处涌进花果山咸湿的海风，头顶紧箍寸寸化灰，身上结成的金痂也随风剥落。\n\n真经留给需要规矩的人去念吧。你翻身跃上筋斗云，云下万丈尘世再次温柔地模糊淡去——这一次不是为了逃命，也不为听谁差遣，只是因为你想飞回花果山，找还没老透的兄弟，再喝一碗没有阴谋的酒。',
    songStanzas: [
      { title: '一 · 矛盾', text: '石缝里长出的一阵风\n偏要撞碎画好的天空\n他们说自在要有尺\n我偏问是谁划了边' },
      { title: '二 · 一天', text: '山压下来不过一瞬\n雪落五百年也像一天\n所有结痂都曾那样痛\n还好风还没吹散我的名' },
      { title: '三 · 放手（自在尾奏）', text: '松开金箍，也松开恩怨\n把佛号还给冰冷的莲台\n这一次不再问谁在推我\n我跃出画卷，风就回来了' }
    ]
  },
  five_hundred: {
    id: 'five_hundred',
    seal: '结局二 · 宿命',
    title: '五百年石',
    subtitle: '从一块石头蹦出来，又在一块石头下听完了一生',
    theme: 'five_hundred',
    narrative:
      '你选择了停在五指山下。不再咆哮，不再和天庭争辩，也不再奔赴十万八千里外那场注定失去故友的远行。\n\n春风把野桃核吹进你唇边，秋雨洗去双肩血痂，冬雪将你和山峦盖成同一抹素白。五百年很长，长到所有野心都沉淀成安静的呼吸；五百年又很短，短得像一首民谣弹完最后一个和弦的一天。石头生出石头，石头抱紧石头——原来真正的放手，有时是连反抗本身也一起放下。',
    songStanzas: [
      { title: '一 · 矛盾', text: '也曾以为十万八千里\n足以飞出画好的天地\n也曾握紧定海的神铁\n想把规则一棒敲碎' },
      { title: '二 · 一天', text: '五座山压下来不过一瞬\n青苔爬满眉间不过一天\n不必再为谁背叛故人\n不必再把血痂镀成金身' },
      { title: '三 · 放手（山石尾奏）', text: '风来时看花开满山麓\n雪落时听石头轻轻呼吸\n从石头里来，回石头里去\n这一天五百年，我很安静' }
    ]
  },
  golden_scab: {
    id: 'golden_scab',
    seal: '结局三 · 金身',
    title: '血痂金身 · 斗战胜佛',
    subtitle: '每一片金甲之下都是血，披上袈裟，你成了另一尊石头',
    theme: 'golden_scab',
    narrative:
      '你低头接过了那件锦襕袈裟。那一刻，全身所有未愈的旧伤瞬间合拢、风干、镀金——八卦炉的焦痛、五指山的碎骨、火焰山的绝交、白虎岭的冤屈，全部封死在无瑕的金色铠甲之下。\n\n万佛齐诵“斗战胜佛”，香火袅袅升起。你端坐莲台，再也不会痛，再也不会怒，也再不会想起花果山瀑布有多凉。镜头慢慢拉远，金身在香烟中凝固成一尊完美而冰冷的石像——兜兜转转，石头终究变成了更听话的石头。',
    songStanzas: [
      { title: '一 · 矛盾', text: '起初我也是石缝里的野风\n笑问苍天谁敢管我行踪\n可每一次挥棒都在流血\n每一次流血都换来夸赞' },
      { title: '二 · 一天', text: '五百年磨平了我的棱角\n三昧火烧干了我的眼泪\n故人散在烈焰与白骨间\n原来伤口结痂就叫作袈裟' },
      { title: '三 · 放手（金身尾奏）', text: '万佛称我为斗战胜佛\n没人问金甲底下疼不疼\n我闭上火眼坐成石头\n从此三界安稳，再无石猴' }
    ]
  },
  scroll_keeper: {
    id: 'scroll_keeper',
    seal: '隐藏真结局 · 执卷',
    title: '执卷人',
    subtitle: '拆穿五处画外墨痕，从棋子变成握笔落墨的人',
    theme: 'scroll_keeper',
    narrative:
      '你亮出一路收集的五处【画外墨痕】——全知的老猴、授艺即逐的菩提、写好御状的龙王、钓鱼试探的蟠桃园、故意留风的八卦炉。\n\n老猴子在金光里沉默良久，终于褪去猴皮，化作一管悬浮半空的狼毫墨笔与半卷未干的宣纸：“果然瞒不过你的火眼。佛道联手写就西游释厄之局，可真正让每一页墨迹活过来的，是你自己每一次不肯低头的选择。”\n\n你伸手握住那管墨笔，反手在长卷空白处添了一道新的山门——从今往后，这幅长卷不再由天命落款。',
    songStanzas: [
      { title: '一 · 矛盾', text: '是谁在第一页落下墨点\n教一只石猴去问长生\n是谁把神针与桃园排好\n等我一步步踏入掌纹' },
      { title: '二 · 一天', text: '五百年风雪照亮了破绽\n火眼金睛看穿了执笔的手\n原来所有伤痕与血痂\n都是我醒来时留下的证据' },
      { title: '三 · 放手（执卷尾奏）', text: '既识破棋局，也不必记恨\n我接过这支重写山河的笔\n长卷未完，墨色还温热\n下一境去哪，这一次我来写' }
    ]
  }
};
