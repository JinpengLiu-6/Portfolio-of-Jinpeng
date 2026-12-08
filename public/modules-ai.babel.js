/* ============================================================
   Modules: Recruiter AI Assistant + Developer Console
   ============================================================ */
const { useState: uSA, useEffect: uEA, useRef: uRA } = React;

/* ---- Build grounded context about Jinpeng ---- */
function buildContext() {
  const { profile, experience, projects, skills } = window.JP;
  const exp = experience.map((e) => `- ${e.company} - ${e.title} (${e.period}, ${e.location}; ${e.kind}). ${e.summary} Stack: ${e.stack.join(", ")}.`).join("\n");
  const prj = projects.map((p) => `- ${p.name} (${p.kind}, ${p.year}): ${p.oneliner} Tech: ${p.tags.join(", ")}. Problem: ${p.problem} Solution: ${p.solution}`).join("\n");
  const sk = skills.map((s) => s.name).join(", ");
  return `You are the Recruiter Assistant inside "Jinpeng OS", the interactive portfolio of Jinpeng Liu.
Answer questions from recruiters, hiring managers and founders about Jinpeng. Be warm, concise, confident and specific. Use 2-4 short sentences or tight bullet points. Never invent facts beyond what's given; if unknown, say so and point to contacting him. Speak about Jinpeng in third person.
Answer in ${window.JP_LANG === "zh" ? "Chinese" : "English"} unless the visitor asks for another language. Distinguish the roles he is seeking from past engineering positions.

PROFILE
Name: ${profile.name}
Target roles, in priority order: ${window.JP_I18N.roleList(profile.roles)}
Tagline: ${profile.tagline}
Core identity: ${profile.identity}
Status: ${profile.status.state}. Available from: ${profile.status.availableFrom}. Target markets: ${profile.status.targetMarket}. Current location: ${profile.status.location}. ${profile.status.relocation}.
About his work: ${profile.about.paragraphs.join(" ")}
Education: ${profile.education.map((e) => e.degree + " (" + e.school + ")").join("; ")}.
Languages: ${profile.languages.map((l) => `${l.name} / ${l.nativeName} (${l.level})`).join("; ")}.
Contact: ${profile.contact.email}, ${profile.contact.phone}, GitHub ${profile.contact.github}, LinkedIn ${profile.contact.linkedin}.

EXPERIENCE
${exp}

PROJECTS
${prj}

SKILLS: ${sk}`;
}

function localAssistantAnswer(question) {
  const { profile, experience, skills } = window.JP;
  const lang = window.JP_LANG === "zh" ? "zh" : "en";
  const q = question.toLowerCase();
  const has = (...words) => words.some((w) => q.includes(w));
  const frontSkills = skills.filter((s) => s.cat === "frontend").slice(0, 6).map((s) => s.name).join(", ");
  const latestExp = experience[0];
  const zh = lang === "zh";
  const targets = window.JP_I18N.roleList(profile.roles);
  const careerAnswer = zh
    ? `他在${profile.status.targetMarket}寻找工作，求职方向依次是${targets}。`
    : `He is looking in ${profile.status.targetMarket}. His target roles, in order, are ${targets}.`;
  const since = window.JP_I18N.formatDate(new Date(profile.status.availableFrom + "T00:00:00"));

  if (has("contact", "email", "linkedin", "github", "phone number", "get in touch", "联系", "邮箱", "电话")) return zh
    ? `可以通过邮箱 ${profile.contact.email} 联系他，也可以查看 GitHub：${profile.contact.github} 或 LinkedIn：${profile.contact.linkedin}。`
    : `You can reach him at ${profile.contact.email}. His GitHub is ${profile.contact.github}, and LinkedIn is ${profile.contact.linkedin}.`;
  if (has("path drop", "path-drop", "搭路吧")) return zh
    ? "他独立设计开发了《搭路吧》的 30 个主线关卡。第一关把一道缺口和一根长条摆在玩家面前；搭通后，小方会自己走向旗子。这段行走就是对玩家第一步的反馈。"
    : "He designed and built Path Drop, a WeChat puzzle game with 30 campaign levels. The first level pairs a gap with a straight block. When the traveller walks across to the flag, players see for themselves what makes a bridge work.";
  if (has("avalon", "阿瓦隆")) return zh
    ? "在他的《阿瓦隆》联机版里，每个人只能从自己的座位看身份、提交选票。服务端收齐选票后向全桌公布汇总结果，让大家能接着讨论，也不会泄露谁投了哪一票。"
    : "In his online adaptation of Avalon, each player sees their own role and submits a private ballot. The server reveals the totals to the table so discussion can continue without exposing individual votes.";
  if (has("hackathon", "gaming hack", "黑客松", "goblin king heist", "red box")) return zh
    ? "他作为 Red Box 队员参加了巴黎 AI 游戏黑客松。他在 Goblin King Heist 中负责选角、大厅和战斗界面，让玩家能看到队友状态、首领预警和技能冷却。"
    : "He joined team Red Box at the Paris AI Gaming Hack. On Goblin King Heist he built the character selection screen, lobby and combat interface, including teammate status, boss warnings and ability cooldowns.";
  if (has("available to work", "availability", "when can", "when is he available", "start date", "start work", "where", "based", "relocat", "到岗", "入职", "开始工作", "哪里", "地点", "异地") || (has("france", "china", "法国", "中国") && has("job", "role", "position", "opportunit", "work", "工作", "机会", "岗位"))) return zh
    ? `他现居${profile.status.location}。${careerAnswer}可到岗日期是${since}，也可以异地工作或搬迁。`
    : `He is based in ${profile.status.location}. ${careerAnswer} His earliest start date is ${since}, and he is open to relocation.`;
  if (has("looking for", "applying", "target roles", "which roles", "what roles", "seeking", "job search", "求职", "在找", "想投", "投递")) return careerAnswer;
  if (has("frontend", "front-end", "front end", "react", "前端")) return zh
    ? `他有前端开发经历，用过 ${frontSkills}。在 Bunsik Dragon，他还负责 Spring Boot 后端和预订流程。${careerAnswer}`
    : `His front-end experience includes ${frontSkills}. At Bunsik Dragon he also built the Spring Boot backend and booking flow. ${careerAnswer}`;
  if (has("software engineer", "software project", "software work", "软件工程", "软件项目")) return zh
    ? "在 Bunsik Dragon，他用 Vue、Spring Boot 和 MySQL 独立开发了餐厅网站与预订后台。在 HXD Expertise，他写的 Python 工具把每家公司的薪资准备时间从约三小时缩短到十分钟。"
    : "He built Bunsik Dragon's booking site and admin tools with Vue, Spring Boot and MySQL. At HXD Expertise, his Python automation cut payroll preparation from about three hours to ten minutes per company.";
  if (/\b(?:ai|llms?)\b/i.test(q) || has("quotaclock", "人工智能", "大模型", "语言模型")) return zh
    ? "他的 AI 应用实践包括本站招聘助手：有模型可用时，用作品集资料构建提示词；没有模型时，常见问题仍可在本地回答。另一个例子是 QuotaClock，一个帮助开发者看懂 AI 工具用量和剩余额度的扩展原型。"
    : "This portfolio assistant supplies project and experience notes to a language model when one is available, with local answers for common questions when it isn't. QuotaClock is another example: a browser extension concept for making AI tool usage and quotas visible.";
  if (has("game design", "gameplay", "level design", "systems design", "游戏策划", "玩法", "系统策划", "关卡")) return zh
    ? "他仍考虑游戏策划岗位。《搭路吧》展示了益智关卡和新手引导，《阿瓦隆》则展示了联机玩法中如何处理隐藏身份和匿名投票。"
    : "He is also open to game design roles. Path Drop shows his puzzle levels and onboarding, while Avalon shows how he handles hidden roles and private voting in a multiplayer game.";
  if (has("job", "position", "opportunit", "hiring", "岗位", "职业方向", "找工作")) return careerAnswer;

  if (lang === "zh") {
    if (has("full-stack", "backend", "后端", "全栈", "spring", "java", "python")) {
      return `他有全栈经验：前端以 React/Vue 为主，后端接触 Java、Spring Boot、Python、FastAPI 和数据库。Bunsik 与 Mindbug 展示了前后端协作和完整应用开发经验。`;
    }
    if (has("product", "产品", "oriented")) {
      return `他的产品导向体现在：先理解真实问题，再设计流程和界面，最后实现可用版本。FollowJob 来自真实求职痛点，Airbus ACS 来自企业 UX 研究，HXD 实习则把复杂 Excel 流程转成 Web 工具。`;
    }
    if (has("ux", "hci", "design", "figma", "用户", "设计", "人机交互")) {
      return "他有计算机科学和人机交互背景，在 Airbus ACS 项目中做过访谈和 Figma 原型。这些经验也用在游戏里，例如让《搭路吧》的玩家通过小方的行走直观看懂通关条件。";
    }
    if (has("project", "work", "case", "portfolio", "项目", "作品", "案例")) {
      return "Bunsik Dragon 的预订系统是他的全栈开发项目。本站招聘助手和 QuotaClock 原型展示了他的 AI 应用实践，《搭路吧》和《阿瓦隆》则是他的游戏作品。";
    }
    if (has("experience", "intern", "经历", "实习", "工作")) {
      return `最近的经历是 ${latestExp.company} 的${latestExp.title}，主要做产品化前端和业务工具。除此之外，他还有 Bunsik 的全栈实习、Yosful 的后端/云协作，以及早期 Python 数据实习经验。`;
    }
    if (has("language", "语言", "english", "french", "中文", "法语", "英语")) {
      return `他可以在中文、英文和法语环境中工作。中文是母语，英语和法语都具备职业工作能力，法国本科和硕士经历也支持跨文化协作。`;
    }
    if (has("education", "school", "degree", "教育", "学校", "学历", "硕士", "本科")) {
      return `他的教育背景是计算机科学本科和人机交互硕士。硕士阶段来自图卢兹第三大学和法国国立民航大学，方向聚焦 HCI、UX 研究、原型和前端开发。`;
    }
    return careerAnswer + "你可以问我他的软件项目、AI 应用实践或游戏作品。";
  }

  if (has("full-stack", "backend", "spring", "java", "python")) {
    return `He has full-stack exposure across React/Vue frontends and Java, Spring Boot, Python, FastAPI, and database work. Bunsik and Mindbug are good examples of his frontend-backend collaboration and application-building experience.`;
  }
  if (has("product", "oriented")) {
    return `His product orientation comes from starting with real user or business problems, shaping the workflow, and then building the usable version. FollowJob, Airbus ACS, and the HXD simulator work all show that pattern clearly.`;
  }
  if (has("ux", "hci", "design", "figma", "user")) {
    return "He studied human-computer interaction and used interviews and Figma prototypes on Airbus ACS. He also applies that background to games: in Path Drop, the traveller walking across the bridge gives the player a visible test of the win condition.";
  }
  if (has("project", "work", "case", "portfolio")) {
    return "For software work, see the Bunsik Dragon booking system. For AI applications, explore this assistant and the QuotaClock prototype. Path Drop and Avalon show his game design work.";
  }
  if (has("experience", "intern", "role", "work")) {
    return `His latest experience is ${latestExp.title} at ${latestExp.company}, focused on productized frontend and business tools. He also has full-stack, backend/cloud, and Python data internship experience.`;
  }
  if (has("language", "english", "french", "chinese")) {
    return `He works across Chinese, English, and French. Chinese is his native language, while English and French are professional working languages shaped by international education and daily life in France.`;
  }
  if (has("education", "school", "degree", "master", "bachelor")) {
    return `His background combines a Computer Science bachelor's degree with a master's degree in Human-Computer Interaction, focused on UX research, prototyping, usability, and frontend development.`;
  }
  return careerAnswer + " You can ask about his software projects, applied AI work or games.";
}

function AssistantModule() {
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  const hasLiveModel = !!(window.claude && window.claude.complete);
  const suggested = [
    t("assistant.suggest.0", "What roles is Jinpeng looking for?"),
    t("assistant.suggest.1", "Which projects show his software engineering skills?"),
    t("assistant.suggest.2", "What AI applications has he worked on?"),
    t("assistant.suggest.3", "When is he available, and where?"),
    t("assistant.suggest.4", "How does Avalon keep votes private?"),
  ];
  const [msgs, setMsgs] = uSA(() => [
    { role: "assistant", text: t("assistant.hello", "Hi, I'm Jinpeng's recruiter assistant. Ask about his job search, his Python automation work or how he connects a language model to this portfolio.") },
  ]);
  const [input, setInput] = uSA("");
  const [busy, setBusy] = uSA(false);
  const scrollRef = uRA(null);
  const ctx = uRA(buildContext());

  uEA(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgs, busy]);

  async function ask(q) {
    const question = (q ?? input).trim();
    if (!question || busy) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: question }]);
    setBusy(true);
    const startedAt = Date.now();
    const minimumThink = new Promise((resolve) => window.setTimeout(resolve, 650));
    try {
      const prompt = `${ctx.current}\n\nRecruiter question: ${question}\n\nAnswer:`;
      let text = "";
      if (window.claude && window.claude.complete) {
        text = await window.claude.complete(prompt);
      } else {
        text = localAssistantAnswer(question);
      }
      if (Date.now() - startedAt < 650) await minimumThink;
      setMsgs((m) => [...m, { role: "assistant", text: (text || "").trim() || localAssistantAnswer(question) }]);
    } catch (e) {
      if (Date.now() - startedAt < 650) await minimumThink;
      setMsgs((m) => [...m, { role: "assistant", text: localAssistantAnswer(question) }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="jp-mod ai">
      <div className="ai-head">
        <div className="ai-head-id">
          <div className="ai-orb"><Icon name="ai" size={18} /></div>
          <div>
            <div className="ai-title disp">{t("assistant.title", "Recruiter Assistant")}</div>
            <div className="ai-status"><span className="jp-mb-live" /> {hasLiveModel ? t("assistant.status.live", "Live AI") : t("assistant.status.local", "Portfolio knowledge base")}</div>
          </div>
        </div>
      </div>

      <div className="ai-scroll" ref={scrollRef}>
        {msgs.map((m, i) => (
          <div key={i} className={"ai-msg " + m.role}>
            {m.role === "assistant" && <div className="ai-msg-av"><Icon name="ai" size={14} /></div>}
            <div className="ai-bubble">{m.text}</div>
          </div>
        ))}
        {busy && (
          <div className="ai-msg assistant">
            <div className="ai-msg-av"><Icon name="ai" size={14} /></div>
            <div className="ai-bubble ai-think"><span /><span /><span /></div>
          </div>
        )}
        {msgs.length <= 1 && !busy && (
          <div className="ai-suggest">
            {suggested.map((s) => (
              <button key={s} className="ai-sug" onClick={() => ask(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <div className="ai-input">
        <input value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && ask()}
          placeholder={t("assistant.placeholder", "Ask about Jinpeng...")} disabled={busy} />
        <button className="ai-send" onClick={() => ask()} disabled={busy || !input.trim()}>
          <Icon name="send" size={16} />
        </button>
      </div>
    </div>
  );
}

/* ---------------- DEVELOPER CONSOLE ---------------- */
function ConsoleModule({ openModule }) {
  const { profile, experience, projects, skills, modules, terminal } = window.JP;
  const tr = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  const startDate = window.JP_I18N.formatDate(new Date(profile.status.availableFrom + "T00:00:00"));
  const moduleAliases = {
    ai: "assistant",
    ask: "assistant",
    assistant: "assistant",
    career: "experience",
    cv: "resume",
    resume: "resume",
    work: "projects",
    project: "projects",
    projects: "projects",
    skill: "skills",
    skills: "skills",
    lang: "languages",
    language: "languages",
    languages: "languages",
    terminal: "console",
    console: "console",
  };
  const [lines, setLines] = uSA(() => [
    { t: "sys", c: tr("terminal.sys", "Jinpeng OS - Command Center  v1.0.0") },
    { t: "sys", c: tr("terminal.helpHint", "Type 'help' for a list of commands.") },
  ]);
  const [val, setVal] = uSA("");
  const [hist, setHist] = uSA([]);
  const [hi, setHi] = uSA(-1);
  const endRef = uRA(null);
  const inRef = uRA(null);

  uEA(() => { if (endRef.current) endRef.current.scrollTop = endRef.current.scrollHeight; }, [lines]);

  function findModule(name) {
    const key = name.toLowerCase();
    const alias = moduleAliases[key];
    return modules.find((m) => m.id === key || m.short.toLowerCase() === key || m.name.toLowerCase() === key || m.id === alias);
  }

  function commandResult(c, a) {
    switch (c.toLowerCase()) {
      case "help": return { lines: [{ t: "out", c: tr("terminal.helpTitle", "Available commands:") },
        { t: "kv", k: "whoami", v: tr("terminal.help.whoami", "who is Jinpeng") },
        { t: "kv", k: "ls", v: tr("terminal.help.ls", "list modules") },
        { t: "kv", k: "open <module>", v: tr("terminal.help.open", "launch a module, e.g. open projects or open ai") },
        { t: "kv", k: "experience", v: tr("terminal.help.experience", "career history") },
        { t: "kv", k: "projects", v: tr("terminal.help.projects", "game and product case studies") },
        { t: "kv", k: "skills", v: tr("terminal.help.skills", "technical skills") },
        { t: "kv", k: "cat mission.txt", v: tr("terminal.help.mission", "design approach") },
        { t: "kv", k: "ls strengths/", v: tr("terminal.help.strengths", "core strengths") },
        { t: "kv", k: "open current-focus.md", v: tr("terminal.help.focus", "current focus") },
        { t: "kv", k: "cat why-me.txt", v: tr("terminal.help.why", "why Jinpeng") },
        { t: "kv", k: "contact", v: tr("terminal.help.contact", "how to reach him") },
        { t: "kv", k: "status", v: tr("terminal.help.status", "availability") },
        { t: "kv", k: "clear", v: tr("terminal.help.clear", "clear the console") }] };
      case "whoami": return { lines: [
        { t: "out", c: `${profile.name} - ${profile.roles.join(" · ")}` },
        { t: "dim", c: profile.tagline },
        { t: "kv", k: tr("terminal.whoami.identity", "identity"), v: profile.identity },
        { t: "kv", k: tr("terminal.whoami.focus", "focus"), v: window.JP_I18N.roleList(profile.roles) },
        { t: "kv", k: tr("terminal.whoami.latest", "latest"), v: `${experience[0].title} @ ${experience[0].company}` },
        { t: "kv", k: tr("terminal.whoami.stack", "stack"), v: skills.slice(0, 8).map((s) => s.name).join(" / ") },
        { t: "kv", k: tr("terminal.whoami.available", "available"), v: `${startDate} · ${profile.status.location}` },
      ] };
      case "experience": case "exp": return { lines: experience.map((e) => ({ t: "kv", k: e.company, v: e.title })) };
      case "projects": case "proj": return { lines: projects.map((p) => ({ t: "kv", k: p.name, v: p.oneliner })) };
      case "skills": return { lines: [{ t: "out", c: skills.map((s) => s.name).join("  /  ") }] };
      case "cat": {
        if (a === "mission.txt") return { lines: [{ t: "out", c: terminal.mission }] };
        if (a === "why-me.txt") return { lines: [{ t: "out", c: terminal.why }] };
        return { lines: [{ t: "err", c: tr("terminal.notFound", "file not found:") + ` ${a}` }] };
      }
      case "ls": {
        if (a === "strengths/" || a === "strengths") return { lines: terminal.strengths.map((s) => ({ t: "out", c: s })) };
        return { lines: modules.map((m) => ({ t: "kv", k: m.id, v: m.desc })) };
      }
      case "open": {
        if (a === "current-focus.md") {
          return { lines: [{ t: "out", c: tr("terminal.focusTitle", "Current focus:") }, ...profile.roles.map((role) => ({ t: "out", c: `* ${role}` }))] };
        }
        const target = findModule(a);
        if (target) return { lines: [{ t: "ok", c: `${tr("terminal.launching", "launching")} ${target.name}...` }], action: () => openModule(target.id) };
        return { lines: [{ t: "err", c: `${tr("terminal.noModule", "no module")} '${a}'. ${tr("terminal.try", "try:")} ${modules.map((m) => m.id).join(", ")}` }] };
      }
      case "contact": return { lines: [{ t: "kv", k: "email", v: profile.contact.email },
        { t: "kv", k: "phone", v: profile.contact.phone },
        { t: "kv", k: "github", v: profile.contact.github },
        { t: "kv", k: "linkedin", v: profile.contact.linkedin }] };
      case "status": return { lines: [{ t: "ok", c: `${profile.status.state} · ${tr("terminal.availableFrom", "available from")} ${startDate} · ${profile.status.location} · ${profile.status.relocation}` }] };
      case "clear": return { clear: true };
      case "sudo": return { lines: [{ t: "dim", c: tr("terminal.sudo", "Nice try. Jinpeng has root; recruiters get read access.") }] };
      case "echo": return { lines: [{ t: "out", c: a }] };
      case "hello": case "hi": return { lines: [{ t: "ok", c: tr("terminal.hello", "Hey there. Type 'whoami', 'open projects', or 'open ai'.") }] };
      default: return { lines: [{ t: "err", c: `${tr("terminal.commandNotFound", "command not found:")} ${c}. ${tr("terminal.typeHelp", "type 'help'.")}` }] };
    }
  }

  function run(raw) {
    const cmd = raw.trim();
    if (!cmd) return false;
    const [c, ...args] = cmd.split(/\s+/);
    const a = args.join(" ");
    const result = commandResult(c, a);
    setHist((h) => [cmd, ...h]);
    setHi(-1);
    if (result.clear) {
      setLines([]);
    } else {
      setLines((l) => [...l, { t: "in", c: cmd }, ...(result.lines || [])]);
    }
    if (result.action) window.setTimeout(result.action, 0);
    window.setTimeout(() => inRef.current && inRef.current.focus(), 0);
    return true;
  }

  function onKey(e) {
    if (e.key === "Enter") { if (run(val)) setVal(""); }
    else if (e.key === "ArrowUp") { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); if (n >= 0) { setHi(n); setVal(hist[n]); } }
    else if (e.key === "ArrowDown") { e.preventDefault(); const n = hi - 1; if (n < 0) { setHi(-1); setVal(""); } else { setHi(n); setVal(hist[n]); } }
  }

  return (
    <div className="jp-mod term" onClick={() => inRef.current && inRef.current.focus()}>
      <div className="term-scroll" ref={endRef}>
        {lines.map((l, i) => {
          if (l.t === "in") return <div key={i} className="term-line"><span className="term-prompt">jinpeng@os</span><span className="term-tilde">~</span><span className="term-arrow">❯</span> {l.c}</div>;
          if (l.t === "kv") return <div key={i} className="term-kv"><span className="term-k">{l.k}</span><span className="term-v">{l.v}</span></div>;
          if (l.t === "err") return <div key={i} className="term-out err">{l.c}</div>;
          if (l.t === "ok") return <div key={i} className="term-out ok">{l.c}</div>;
          if (l.t === "dim") return <div key={i} className="term-out dim">{l.c}</div>;
          if (l.t === "sys") return <div key={i} className="term-out sys">{l.c}</div>;
          return <div key={i} className="term-out">{l.c}</div>;
        })}
        <div className="term-line live">
          <span className="term-prompt">jinpeng@os</span><span className="term-tilde">~</span><span className="term-arrow">❯</span>
          <input ref={inRef} className="term-input" value={val} autoFocus spellCheck="false"
            onChange={(e) => setVal(e.target.value)} onKeyDown={onKey} />
          <span className="term-caret" />
        </div>
      </div>
    </div>
  );
}

window.JP_MODULES = window.JP_MODULES || {};
window.JP_MODULES.assistant = AssistantModule;
window.JP_MODULES.console = ConsoleModule;
