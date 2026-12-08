/* ============================================================
   Jinpeng OS - Lightweight front-end i18n
   ============================================================ */
(function () {
  const detected = (navigator.language || navigator.userLanguage || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
  const lang = detected;

  const dict = {
    en: {},
    zh: {
      "ui.lang": "ZH",
      "ui.palette": "搜索模块、操作、联系方式...",
      "ui.palette.esc": "ESC",
      "ui.palette.results": "结果",
      "ui.palette.modules": "模块与操作",
      "ui.palette.noMatches": "没有匹配项",
      "ui.palette.nav": "导航",
      "ui.palette.open": "打开",
      "ui.palette.close": "关闭",
      "palette.copyEmail": "复制邮箱",
      "palette.github": "打开 GitHub",
      "palette.linkedin": "打开 LinkedIn",
      "ui.empty.title": "欢迎来到 Jinpeng OS",
      "ui.empty.subtitle": "从 Dock 打开一个模块，或按",
      "ui.boot.version": "v1.0.0 · 启动中",
      "ui.boot.skip": "跳过 →",
      "ui.boot.steps.0": "初始化内核",
      "ui.boot.steps.1": "加载关于我",
      "ui.boot.steps.2": "挂载简历预览",
      "ui.boot.steps.3": "挂载经历数据库",
      "ui.boot.steps.4": "加载项目实验室",
      "ui.boot.steps.5": "校准技能栈",
      "ui.boot.steps.6": "唤醒 AI 模块",
      "ui.boot.steps.7": "合成界面",
      "ui.win.close": "关闭",
      "ui.win.minimize": "最小化",
      "ui.win.zoom": "缩放",
      "ui.mobile.home": "主页",
      "ui.mobile.search": "搜索",
      "ui.mobile.status": "状态",
      "mission.eyebrow": "任务控制台",
      "mission.days": "天后可开始工作",
      "mission.availableNow": "可随时到岗",
      "mission.work": "查看作品集",
      "mission.email": "邮箱",
      "mission.roles": "经历",
      "mission.products": "项目",
      "mission.skills": "技能",
      "mission.languages": "语言",
      "mission.seeking": "求职方向",
      "mission.market": "意向地区",
      "mission.now": "当前",
      "mission.nowText": "我在探索怎么把语言模型接入日常软件，也关心模型暂时不可用时，用户还能完成哪些操作。",
      "mission.education": "教育",
      "mission.askTitle": "询问招聘助手",
      "mission.askSub": "了解我的软件项目、AI 应用实践、游戏作品和到岗时间。",
      "about.eyebrow": "关于我.app",
      "about.identity": "核心身份",
      "about.tags": "个人标签",
      "resume.eyebrow": "简历.app",
      "resume.strength": "核心优势",
      "resume.summary": "快速概览",
      "experience.eyebrow": "经历数据库",
      "experience.rows": "行",
      "experience.back": "返回经历",
      "experience.event": "赛事与参赛名单",
      "case.fullImage": "查看原图",
      "projects.eyebrow": "项目实验室",
      "projects.title": "软件、AI 工具与游戏作品",
      "projects.subtitle": "这里收录了 Web 应用、AI 用量工具原型，也有我做过的益智关卡和多人游戏。",
      "projects.open": "打开案例",
      "case.back": "实验室",
      "case.problem": "问题",
      "case.solution": "解决方案",
      "case.architecture": "结构",
      "case.challenges": "技术挑战",
      "case.screens": "界面",
      "case.lessons": "收获",
      "case.note": "项目中的精选界面截图",
      "skills.eyebrow": "技能栈",
      "skills.title": "我的技术栈。",
      "skills.subtitle": "更清晰地浏览 Jinpeng 用来把想法做成产品的工具、产品能力与 AI 工作流。",
      "skills.used": "用于",
      "skills.proven": "实践于",
      "skills.pairs": "搭配",
      "skills.cross": "跨项目能力 - 应用于多种工作场景。",
      "skills.self": "自驱项目 / 个人项目。",
      "skills.judgment": "产品判断",
      "languages.eyebrow": "语言",
      "languages.title": "三种语言，一个建造者。",
      "languages.subtitle": "中文背景、国际教育和在法国的生活共同塑造了我的多语言工作方式。",
      "languages.footer": "可以在中文、英文和法语团队中顺畅协作。",
      "education.eyebrow": "教育.app",
      "education.title": "教育背景",
      "education.subtitle": "计算机科学基础、人机交互方向，以及国际化的学术背景。",
      "assistant.title": "招聘助手",
      "assistant.status.live": "实时 AI",
      "assistant.status.local": "作品集知识库",
      "assistant.hello": "你好，我是 Jinpeng 的招聘助手。你可以问我他在找什么岗位、用 Python 解决过什么问题，或他怎样把语言模型接入这个作品集。",
      "assistant.placeholder": "询问 Jinpeng...",
      "assistant.unsure": "我可以根据作品集资料回答项目、经历、技术栈、可用时间和联系方式相关问题。",
      "assistant.suggest.0": "Jinpeng 目前在找哪些岗位？",
      "assistant.suggest.1": "哪些项目体现了他的软件工程能力？",
      "assistant.suggest.2": "他做过哪些 AI 应用？",
      "assistant.suggest.3": "他什么时候可以开始工作？在哪里？",
      "assistant.suggest.4": "《阿瓦隆》怎样让玩家匿名投票？",
      "terminal.sys": "Jinpeng OS - 命令中心  v1.0.0",
      "terminal.helpHint": "输入 'help' 查看命令列表。",
      "terminal.helpTitle": "可用命令：",
      "terminal.help.whoami": "Jinpeng 是谁",
      "terminal.help.ls": "列出所有模块",
      "terminal.help.open": "打开模块，例如 open projects 或 open ai",
      "terminal.help.experience": "职业经历",
      "terminal.help.projects": "游戏与产品案例",
      "terminal.help.skills": "技术技能",
      "terminal.help.mission": "设计理念",
      "terminal.help.strengths": "核心优势",
      "terminal.help.focus": "当前关注方向",
      "terminal.help.why": "为什么选择 Jinpeng",
      "terminal.help.contact": "联系方式",
      "terminal.help.status": "可用时间",
      "terminal.help.clear": "清空终端",
      "terminal.whoami.identity": "身份",
      "terminal.whoami.focus": "方向",
      "terminal.whoami.latest": "最近经历",
      "terminal.whoami.stack": "技术栈",
      "terminal.whoami.available": "可开始",
      "terminal.notFound": "未找到文件：",
      "terminal.focusTitle": "当前关注方向：",
      "terminal.launching": "正在打开",
      "terminal.noModule": "没有这个模块",
      "terminal.try": "可以尝试：",
      "terminal.availableFrom": "可到岗日期",
      "terminal.sudo": "尝试得不错。Jinpeng 拥有 root 权限，访客拥有读取权限。",
      "terminal.hello": "你好。可以输入 'whoami'、'open projects' 或 'open ai'。",
      "terminal.commandNotFound": "未找到命令：",
      "terminal.typeHelp": "输入 'help' 查看可用命令。",
      "contact.eyebrow": "联系方式",
      "contact.title": "联系我",
      "contact.location": "所在地",
      "contact.phone": "电话",
    },
  };

  function t(key, fallback) {
    return (dict[lang] && dict[lang][key]) || fallback || key;
  }

  function formatDate(date) {
    return date.toLocaleDateString(lang === "zh" ? "zh-CN" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
  }

  function merge(target, patch) {
    if (!target || !patch) return;
    Object.keys(patch).forEach((key) => {
      if (patch[key] && typeof patch[key] === "object" && !Array.isArray(patch[key])) {
        merge(target[key], patch[key]);
      } else {
        target[key] = patch[key];
      }
    });
  }

  function byId(items) {
    return Object.fromEntries(items.map((item) => [item.id, item]));
  }

  function applyZh() {
    const jp = window.JP;
    if (!jp) return;

    merge(jp.profile, {
      roles: ["软件工程师", "AI 工程师", "游戏策划"],
      tagline: "我开发 Web 应用，也用 Python 把手工流程自动化。这个作品集还收录了我在 AI 助手和多人游戏上的实践。",
      identity: "做系统时，我在意两件事：结果是不是对的，用它的人能不能看懂这个结果。",
      status: {
        state: "正在寻找法国和中国的工作机会",
        targetMarket: "法国和中国",
        location: "法国巴黎",
        relocation: "可接受异地工作 / 搬迁",
      },
      about: {
        title: "关于 Jinpeng",
        short: "做项目时，我喜欢先弄清楚是谁在用它。有时是每月要处理考勤的同事，有时是想了解项目的招聘者，有时是第一次打开游戏的玩家。",
        paragraphs: [
          "我在法国学了计算机科学和人机交互。在 HXD Expertise，我写了一个 Python 工具，把导出的考勤数据直接转成薪资模板。原来每家公司要花大约三小时准备，现在约十分钟就能完成。",
          "在 AI 工程上，我感兴趣的是怎样让模型在具体的软件里帮上忙。比如这个作品集的招聘助手：有模型可用时，它会把我的项目和经历作为回答依据；没有模型时，常见问题仍然能在本地回答。",
          "我也做游戏策划。《搭路吧》的第一关只给玩家一道缺口和一根长条。看到小方从自己搭的桥上走过去，玩家就明白了规则。",
          "我目前住在巴黎，同时看法国和中国的机会。主要求职方向是软件工程师和 AI 工程师，也继续考虑游戏策划岗位。",
        ],
        tags: ["全栈开发", "Python 自动化", "AI 应用", "游戏策划", "人机交互"],
      },
      resume: {
        title: "简历预览",
        summary: "我主要在法国和中国寻找软件工程师、AI 工程师岗位，也考虑游戏策划机会。",
        body: "我为 Bunsik Dragon 开发了支持预订的全栈网站，在 HXD Expertise 自动化了薪资数据准备流程。个人作品包括可接入语言模型的招聘助手，以及有 30 个主线关卡的微信益智游戏《搭路吧》。",
        strength: "我能从界面一路追到背后的数据，再用真实任务检验结果是否好用。",
        quickSummary: [
          { k: "软件工程", v: "React、Vue.js、Spring Boot、Python 自动化" },
          { k: "AI 应用", v: "模型接入、提示词上下文、本地备用回答" },
          { k: "游戏", v: "益智关卡、多人系统、Cocos Creator" },
        ],
        downloadLabel: "下载简历",
      },
    });

    [
      {
        degree: "人机交互硕士",
        school: "图卢兹第三大学和法国国立民航大学",
        note: "双学位项目，聚焦 HCI、UX 研究、以用户为中心的设计、原型、可用性评估与前端开发。",
      },
      {
        degree: "计算机科学学士",
        school: "斯特拉斯堡大学",
        note: "学习计算机基础、软件开发、Web 开发、数据库、算法与编程。",
      },
      {
        degree: "A-Level & IGCSE",
        school: "El Kalimat School, Algeria",
        note: "多文化、英语体系下的国际教育背景。",
      },
    ].forEach((patch, i) => merge(jp.profile.education[i], patch));

    [
      { name: "中文", level: "母语", blurb: "我的母语，听说读写完全流利。", contexts: ["母语者", "家庭与文化", "阅读 / 写作"] },
      { name: "英语", level: "职业工作能力", blurb: "我用英语构建、写文档和协作，包括技术阅读写作以及与国际团队的日常工作。", contexts: ["技术写作", "文档", "国际团队"] },
      { name: "法语", level: "职业工作能力", blurb: "在法国完成本科和硕士阶段学习，先后生活在斯特拉斯堡和图卢兹，具备日常学术和职业使用经验。", contexts: ["学术", "职业", "日常生活"] },
    ].forEach((patch, i) => merge(jp.profile.languages[i], patch));

    const exp = byId(jp.experience);
    merge(exp["gaming-hackathon"], {
      company: "{Tech: Europe} AI 游戏黑客松",
      title: "游戏前端开发 · Red Box 团队",
      kind: "团队项目",
      period: "2026年9月26日",
      location: "法国巴黎",
      summary: "我在巴黎参加了 AI Gaming Hack，是 Red Box 团队的一员。赛事名录收录的团队作品是 CELESTAI。比赛当天，我为 Goblin King Heist 开发了浏览器客户端，让玩家能选英雄、组队，并在地牢里看清队友的位置和状态。",
      points: [
        "用 React 和 TypeScript 实现选角、大厅和对战界面，展示队员状态、首领动作和技能冷却。",
        "将键鼠操作接入 Colyseus 联机房间，让地图上的角色位置和界面的任务进度跟随同一份服务器状态更新。",
        "处理玩家入房后等待首帧数据时的界面状态，并将可玩版本打包为 itch.io 的浏览器游戏格式。",
      ],
    });
    merge(exp.hxd, {
      title: "前端开发实习生",
      kind: "产品 + 前端",
      period: "2026年4月 - 2026年9月",
      location: "法国巴黎",
      summary: "设计并开发面向创业者的业务盈利能力模拟器，将复杂的 Excel 财务分析流程转化为直观的 Web 应用。",
      points: [
        "对使用过原 Excel 流程的用户进行情境访谈。",
        "通过多轮 UX/UI 迭代简化复杂财务流程。",
        "开发前端界面，包括落地页、多步骤表单和结果展示。",
        "与后端开发者协作完成 API 集成和数据流设计。",
        "帮助将原本 2-3 小时的人工分析流程缩短为 5-10 分钟的数字流程。",
        "构建 Python 自动化工具，将 Skello 出勤导出转换为 Silae 兼容薪资模板。",
        "将每家公司约 3 小时的薪资处理时间减少到约 10 分钟。",
      ],
      impact: "为公司创建新的数字业务工具，并提升内部运营效率。",
    });
    merge(exp.bunsik, {
      title: "全栈开发实习生",
      kind: "全栈产品",
      period: "2025年5月 - 2025年8月",
      location: "法国斯特拉斯堡",
      summary: "独立设计并开发餐厅全栈网站，使用 Vue.js、Spring Boot 和 MySQL，包含顾客端页面与后台管理系统。",
      points: ["设计并开发网站界面。", "构建首页、菜单、联系和预订页面。", "实现响应式和多语言体验。", "开发支持菜单 CRUD 的后台管理面板。", "实现菜品图片上传。", "构建预订流程，通过邮件将客户请求发送给管理员。", "从 UI/UX 设计到后端实现和测试，独立推进完整开发流程。"],
    });
    merge(exp.yosful, {
      title: "后端与云开发",
      kind: "创业项目",
      period: "2022年7月 - 2022年12月",
      location: "法国斯特拉斯堡",
      summary: "在四人早期创业团队中协作开发 Web 项目，负责后端协作、云部署、CI/CD 流程和 AWS 环境配置。",
      points: ["与两名前端、两名后端组成团队协作。", "支持云部署和 CI/CD 搭建。", "帮助连接后端服务与前端需求。", "在类创业环境中将业务需求转化为技术方案。"],
    });
    merge(exp.jingneng, {
      company: "京能信息技术",
      title: "Python 开发助理实习生",
      kind: "后端 / 数据",
      period: "2020年8月 - 2020年10月",
      location: "中国北京",
      summary: "在学业间隔期完成第一段开发实习，主要参与网页爬虫和数据提取工作。",
      points: ["编写 Python 脚本采集目标网站数据。", "清洗并整理提取数据。", "与开发团队协作排查爬虫问题。", "提升数据采集准确性。"],
    });

    const projects = byId(jp.projects);
    merge(projects.avalon, {
      name: "阿瓦隆 · 圆桌之间",
      kind: "多人联机网页游戏",
      year: "2026年11月",
      tags: ["游戏设计", "多人联机", "JavaScript", "Redis"],
      oneliner: "5 至 10 位朋友在语音里推理，在各自的手机上查看身份、组队和投票。",
      playLabel: "进入阿瓦隆",
      problem: "在语音通话里玩阿瓦隆，总要有一个人代发身份、组织投票、记录任务。逐个念票还容易泄露本该保密的信息。",
      solution: "朋友输入六位房间码就能入座。游戏负责分发身份牌、收取组队票和任务牌，只向全桌公布汇总结果，讨论则留在大家熟悉的语音软件里。",
      architecture: [
        { label: "玩家视角", desc: "每个座位单独接收自己的身份线索，以及本回合可以执行的操作。" },
        { label: "对局规则", desc: "服务端负责组队、表决、任务结算和刺杀判定。" },
        { label: "回到座位", desc: "Redis 保存当前回合，刷新页面后玩家可以回到原来的座位。" },
      ],
      challenges: ["按座位控制可见信息，保护隐藏身份与个人票型。", "多人同时提交时，每份选择只计一次，所有人看到一致的结果。"],
      lessons: "同一次表决需要两种视角。公共界面告诉全桌投票进度，私人界面只呈现这位玩家此刻能做的选择。",
    });
    merge(projects["path-drop"], {
      name: "搭路吧",
      kind: "微信小游戏",
      year: "2026年10月",
      tags: ["益智玩法", "Cocos Creator", "TypeScript", "寻路算法"],
      oneliner: "旋转、落下方块，给小方搭一条路。接通的那一刻，它会自己走向对岸的旗子。",
      problem: "方块挨在一起，小方却未必走得过去。一级台阶的高度、头顶的空间，都可能决定眼前这座桥能不能通。",
      solution: "我独立设计开发了这款竖屏益智游戏。落下的方块会留在棋盘上成为地形，路一搭通，小方就会出发。除了 30 个主线关卡，玩家还能尝试每日挑战。",
      architecture: [
        { label: "搭建地形", desc: "网格分别记录固定地基和玩家落下的方块，每次落块都会改变可站立的位置。" },
        { label: "检测路线", desc: "用广度优先搜索从起点逐步检查可走的台阶，找到的路线也用于驱动小方行走。" },
        { label: "关卡进度", desc: "主线记录星数并逐关解锁；每日挑战则给玩家同一套地形和出块顺序。" },
      ],
      challenges: ["让寻路判定和行走动画遵守同样的台阶高度与净空要求。", "在手机上给旋转、移动、落块留出足够的触控空间，同时让玩家看清落点。"],
      lessons: "小方第一次走过桥面，也是最直观的教学。玩家亲眼看见一块横条填平缺口，就能理解下一关要搭出什么。",
    });
    merge(projects["goblin-king-heist"], {
      kind: "黑客松游戏",
      year: "2026年9月",
      tags: ["合作玩法", "React", "TypeScript", "Canvas 2D"],
      oneliner: "五名英雄，七分钟。队员要辨认真宝箱、把战利品带回基地，并在最后一波击败守卫宝库的国王。",
      problem: "扫描前，真宝箱和陷阱看起来一模一样。队友搬运宝箱时，其他人要能看清谁需要掩护、下一次攻击来自哪里。",
      solution: "团队做出了有五种职业、三波挑战的联机原型。我负责从选角到实战的浏览器界面，包括小队状态、首领预警与技能冷却提示。",
      architecture: [
        { label: "组队大厅", desc: "玩家选择职业后加入队伍，空缺的席位由机器人补上。" },
        { label: "战场画面", desc: "Canvas 绘制地图与角色，React 在战场周围呈现小队、目标及技能状态。" },
        { label: "联机同步", desc: "客户端把玩家输入发到 Colyseus 房间，再按服务器返回的可见状态绘制游戏。" },
      ],
      challenges: ["在房间首份完整数据到达前，让玩家能看到大厅并了解当前状态。", "玩家点过菜单或战斗界面后，键盘仍能立即响应操作。"],
      lessons: "战场与状态栏读取同一份房间数据，团队在比赛当天调整规则时，两处显示也能保持一致。",
    });
    for (const project of jp.projects) {
      for (const image of project.images || []) {
        if (image.labelZh) image.label = image.labelZh;
      }
    }
    merge(projects.followjob, {
      kind: "个人产品",
      oneliner: "一个从真实求职痛点出发构建的职位申请追踪产品。",
      tags: ["产品设计", "前端", "求职", "UX 流程", "MVP 思维"],
      problem: "当同时申请很多岗位时，很难记住哪个公司联系过、沟通过什么职位、当前状态是什么，以及下一步该做什么。",
      solution: "一个结构化的申请追踪产品，帮助用户管理公司、职位、状态、备注、跟进事项和招聘进度。",
      architecture: [
        { label: "痛点", desc: "从真实求职过程中的表格混乱问题出发。" },
        { label: "产品流程", desc: "定义状态、备注、提醒和跟进检查点。" },
        { label: "前端", desc: "设计清晰界面，便于扫描申请和下一步行动。" },
        { label: "MVP 思维", desc: "优先解决真实流程，再逐步扩展复杂功能。" },
      ],
      challenges: ["将混乱的个人流程转化为结构化产品模型。", "让申请状态和跟进动作容易扫读。", "在有用提醒和安静体验之间取得平衡。"],
      lessons: "FollowJob 展示了 Jinpeng 识别真实痛点、定义产品概念、设计用户流程并将想法落地为实用产品的能力。",
    });
    merge(projects.airbus, {
      kind: "学术 UX / 产品项目",
      oneliner: "为 Airbus ACS 通知中心进行 6 个月企业 UX 重设计。",
      tags: ["Airbus", "UX 研究", "Figma", "企业 UX", "情境访谈"],
      problem: "不同 Airbus 组织在不同工作流中使用通知，导致现有 ACS 通知体验存在可用性和优先级问题。",
      solution: "基于情境访谈、利益相关者需求、可用性分析、Figma 原型、UX 建议和用户指南，重新设计通知中心。",
      architecture: [
        { label: "研究", desc: "访谈工程、制造、项目管理和客户服务等利益相关者。" },
        { label: "综合分析", desc: "整理并分析不同企业场景下的用户需求。" },
        { label: "原型", desc: "用 Figma 设计交互原型改善通知工作流。" },
        { label: "交付", desc: "交付 UX 建议和用户指南。" },
      ],
      challenges: ["理解不同 Airbus 组织对通知的需求。", "将访谈结果转化为具体界面改进。", "在企业流程复杂度和可用性之间找到平衡。"],
      lessons: "这个项目展示了 Jinpeng 参与真实企业产品、与不同利益相关者沟通，并把用户研究转化为界面改进的能力。",
    });
    merge(projects.sixyao, {
      name: "六爻硬币投掷",
      kind: "本地工具",
      oneliner: "一个隐私优先的本地工具，用于在 macOS 和 iPhone 上模拟六爻硬币投掷记录。",
      tags: ["本地优先", "移动端 UX", "中文界面", "工具产品", "跨设备"],
      problem: "手动记录六爻投掷容易丢失、难以回看，也容易把记录和解释混在一起。",
      solution: "一个本地优先工具，模拟硬币输入、逐爻记录、自动归档历史，并支持一键复制，不把数据发送到远程服务。",
      architecture: [
        { label: "本地优先", desc: "记录保存在设备本地，而不是依赖远程存储。" },
        { label: "步骤流程", desc: "从第一爻到第六爻提供清晰进度反馈。" },
        { label: "历史", desc: "完整归档记录，方便之后回看。" },
        { label: "跨设备", desc: "面向 macOS 和 iPhone 使用场景设计。" },
      ],
      challenges: ["把传统记录流程转化为简单数字工作流。", "让界面专注于记录与统计，而不是过度解释。", "在中文工具 UX 中保持清晰进度和历史状态。"],
      lessons: "SixYao 展示了把小众个人流程转化为聚焦本地隐私、历史记录和跨设备可用性的工具能力。",
    });
    merge(projects["ai-quota"], {
      kind: "浏览器扩展 / AI 工具",
      oneliner: "一个用于监控 AI 工具使用量和额度消耗的浏览器扩展概念。",
      tags: ["Chrome 扩展", "AI 工具", "额度追踪", "开发者体验", "UI 设计"],
      problem: "随着 AI 编程和效率工具进入日常工作，用户需要更清晰地理解限制、使用量和剩余额度。",
      solution: "一个科幻风格的用量追踪界面，探索 Chrome Extension、动态 UI 和实时额度可视化。",
      challenges: ["让 AI 额度信息更直观。", "探索 Chrome Extension 的限制。", "设计具有强视觉身份的开发者产品。"],
      lessons: "AI Quota 展示了 Jinpeng 对 AI 工具体系的兴趣，以及为开发者设计清晰产品界面的能力。",
    });
    merge(projects["dapp-feed"], {
      kind: "Web3 原型",
      oneliner: "一个探索去中心化互动和钱包登录的 Web3 社交原型。",
      tags: ["Web3", "DApp", "钱包连接", "社交产品", "前端实验"],
      problem: "Web3 社交产品常在钱包连接和身份建立阶段产生上手摩擦。",
      solution: "一个探索去中心化社交互动、钱包连接和 Web3 onboarding 的原型。",
      lessons: "这个早期项目展示了对新兴产品类别的好奇心，以及测试新交互模型的能力。",
    });
    merge(projects.furever, {
      kind: "移动产品概念",
      oneliner: "一个集宠物定位、安全、健康文档与主人社区于一体的移动产品概念。",
      tags: ["移动 UX", "宠物护理", "Figma", "产品概念", "社区"],
      problem: "宠物主人经常把安全追踪、健康文档、提醒和社区分享分散在不同工具中，日常管理变得复杂。",
      solution: "一个移动端宠物陪伴产品，将定位、安全区域、疫苗提醒、健康记录和社交分享整合进温暖的体验中。",
      challenges: ["将情感型需求和实用追踪/文档流程结合。", "在保持友好感的同时确保安全和健康信息清晰。", "把多个功能组织成简单的移动端信息架构。"],
      lessons: "FurEver 展示了产品思考能力：识别生活方式需求，组织功能，并围绕信任、陪伴和日常使用塑造移动体验。",
    });
    merge(projects.mystic, {
      name: "午夜列车",
      kind: "原创游戏项目",
      oneliner: "一个从概念到实现推进的原创游戏项目。",
      tags: ["游戏设计", "UX 设计", "前端", "产品创造", "交互设计"],
      problem: "从零创建原创游戏需要定义机制、交互流程、界面结构和技术方向。",
      solution: "一个自驱游戏项目，探索玩法机制、用户互动、界面设计和产品结构。",
      lessons: "午夜列车展示了 Jinpeng 从零创造产品、定义逻辑、设计体验，并同时思考用户参与和技术实现的能力。",
    });
    merge(projects.mindbug, {
      kind: "实时游戏",
      oneliner: "一个使用 Vue.js、Spring Boot 和 WebSocket 构建的多人在线卡牌游戏项目。",
      tags: ["Vue.js", "Spring Boot", "WebSocket", "敏捷", "在线游戏"],
      problem: "在线卡牌游戏需要同步状态、响应式界面和清晰的团队协作。",
      solution: "团队项目，使用 Vue.js 和 Spring Boot，采用敏捷方法，并通过 WebSocket 实现实时游戏通信。",
      lessons: "Mindbug 展示了协作式全栈开发和实时应用经验。",
    });
    merge(projects["real-china"], {
      kind: "早期项目",
      oneliner: "一个来自早期创业协作的旅行网站项目。",
      tags: ["旅行网站", "网页设计", "创业项目", "内容结构", "Wix"],
      problem: "早期旅行产品需要清晰的信息组织和视觉信任感，才能有效表达服务内容。",
      solution: "一个使用 Wix 构建的旅行网站项目，聚焦网页设计、结构、内容组织和视觉排版。",
      lessons: "Real China 展示了早期创业场景中的产品和网页设计思考。",
    });

    merge(jp.skillCats.frontend, { name: "前端" });
    merge(jp.skillCats.backend, { name: "后端" });
    merge(jp.skillCats.ux, { name: "UX" });
    merge(jp.skillCats.ai, { name: "AI" });
    byId(jp.skills).react.blurb = "用于产品型前端开发的主要框架。";
    byId(jp.skills).vue.blurb = "用于全栈产品和交互界面的响应式前端框架。";
    byId(jp.skills).js.blurb = "构建响应式产品界面和交互逻辑的浏览器核心语言。";
    byId(jp.skills).ts.blurb = "为可维护前端产品和更安全组件逻辑提供类型支持。";
    byId(jp.skills).css.blurb = "负责响应式 UI、布局系统、视觉打磨和交互状态。";
    byId(jp.skills)["ux-research"].blurb = "通过情境访谈和用户研究，把观察转化为产品决策。";
    byId(jp.skills)["product-thinking"].blurb = "连接用户需求、业务流程和实现取舍。";
    byId(jp.skills)["ai-dev"].blurb = "使用 AI 工具加速实现，同时保持产品判断。";

    merge(jp.terminal, {
      mission: "我想做让人用得放心的软件，不论对方是在准备薪资数据、询问项目经历，还是在一局游戏里投票。",
      strengths: ["前端开发", "UI 设计", "产品思维", "UX 研究", "全栈理解", "AI 辅助开发", "问题解决"],
      why: "在 HXD Expertise，我把约三小时的薪资准备流程缩短到十分钟。做自己的项目时，我也会考虑模型暂时不可用、玩家突然掉线这些实际情况。",
    });

    const modules = byId(jp.modules);
    merge(modules.mission, { name: "任务控制台", short: "状态", desc: "当前状态与总览" });
    merge(modules.about, { name: "关于我", short: "关于", desc: "个人简介" });
    merge(modules.resume, { name: "简历预览", short: "简历", desc: "面向招聘者的概览" });
    merge(modules.experience, { name: "经历数据库", short: "经历", desc: "交互式职业时间线" });
    merge(modules.projects, { name: "项目实验室", short: "项目", desc: "游戏与产品案例" });
    merge(modules.skills, { name: "技能栈", short: "技能", desc: "分组技术栈" });
    merge(modules.languages, { name: "语言", short: "语言", desc: "语言能力" });
    merge(modules.education, { name: "教育", short: "教育", desc: "教育背景" });
    merge(modules.assistant, { name: "招聘助手", short: "问 AI", desc: "询问 Jinpeng 的任何信息" });
    merge(modules.contact, { name: "联系", short: "联系", desc: "邮箱、GitHub、LinkedIn" });
    merge(modules.avalon, { name: "阿瓦隆", short: "阿瓦隆", desc: "进入圆桌之间联机游戏" });
    merge(modules.console, { name: "命令中心", short: "终端", desc: "终端模式" });
  }

  if (lang === "zh") {
    applyZh();
    document.title = "Jinpeng Liu | 软件工程、AI 与游戏作品集";
    for (const meta of document.querySelectorAll('meta[property="og:title"]')) meta.content = document.title;
    for (const meta of document.querySelectorAll('meta[name="description"], meta[property="og:description"]')) {
      meta.content = "Jinpeng Liu 的个人作品集：软件工程、AI 应用与游戏设计。现居巴黎，在法国和中国寻找软件工程师、AI 工程师和游戏策划岗位。";
    }
  }

  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  window.JP_LANG = lang;
  window.JP_I18N = {
    lang,
    t,
    formatDate,
    roleList: (roles) => roles.join(lang === "zh" ? "、" : ", "),
  };
})();
