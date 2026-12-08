/* ============================================================
   Modules: Mission Control + Experience Database
   ============================================================ */
const { useState: uS1, useEffect: uE1, useRef: uR1 } = React;

/* ---------------- MISSION CONTROL ---------------- */
function MissionControl({ openModule }) {
  const { profile, experience, projects, skills } = window.JP;
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  const now = useClock();
  const avail = new Date(profile.status.availableFrom + "T00:00:00");
  const days = Math.max(0, Math.ceil((avail - now) / 86400000));
  const parisTimeZone = "Europe/Paris";
  const time = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: parisTimeZone,
  });
  const parisTz = new Intl.DateTimeFormat("en-GB", {
    timeZone: parisTimeZone,
    timeZoneName: "short",
  }).formatToParts(now).find((p) => p.type === "timeZoneName")?.value || "Paris time";

  const stats = [
    { k: experience.length, label: t("mission.roles", "Roles"), mod: "experience" },
    { k: projects.length, label: t("mission.products", "Projects"), mod: "projects" },
    { k: skills.length, label: t("mission.skills", "Skills"), mod: "skills" },
    { k: profile.languages.length, label: t("mission.languages", "Languages"), mod: "languages" },
  ];

  return (
    <div className="jp-mod mc">
      <div className="mc-hero">
        <div className="mc-hero-glow" />
        <div className="mc-id">
          <div className="mc-avatar" aria-label="Portrait of Jinpeng Liu" />
          <div>
            <div className="jp-eyebrow"><Icon name="dot" size={12} /> {t("mission.eyebrow", "MISSION CONTROL")}</div>
            <h1 className="mc-name disp">{profile.name}</h1>
            <p className="mc-role">{profile.roles.join(" · ")}</p>
          </div>
        </div>
        <p className="mc-tag">{profile.tagline}</p>
        <div className="mc-links">
          <button type="button" className="mc-link mc-work-link" onClick={() => openModule("projects")}><Icon name="lab" size={15} /> {t("mission.work", "View portfolio")}</button>
          <a className="mc-link" href={"mailto:" + profile.contact.email}><Icon name="mail" size={15} /> {t("mission.email", "Email")}</a>
          <a className="mc-link" href={profile.contact.github} target="_blank" rel="noreferrer"><Icon name="github" size={15} /> GitHub</a>
          <a className="mc-link" href={profile.contact.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={15} /> LinkedIn</a>
        </div>
      </div>

      <div className="mc-grid">
        <div className="jp-card mc-status">
          <div className="mc-status-top">
            <span className="mc-live"><span className="jp-mb-live" /> {profile.status.state}</span>
            <span className="jp-chip"><Icon name="pin" size={12} /> {profile.status.location}</span>
          </div>
          <div className="mc-count">
            {days > 0 ? <>
              <span className="mc-count-n disp"><CountUp to={days} /></span>
              <span className="mc-count-l">{t("mission.days", "days until available")}<br /><b>{window.JP_I18N.formatDate(avail)}</b></span>
            </> : <strong className="mc-available disp">{t("mission.availableNow", "Available now")}</strong>}
          </div>
          <div className="mc-status-meta">
            <div><span className="mc-k">{t("mission.seeking", "Seeking")}</span><span>{window.JP_I18N.roleList(profile.roles)}</span></div>
            <div><span className="mc-k">{t("mission.market", "Job markets")}</span><span>{profile.status.targetMarket}</span></div>
          </div>
        </div>

        <div className="mc-stats">
          {stats.map((s) => (
            <button key={s.label} className="jp-card mc-stat" onClick={() => openModule(s.mod)}>
              <span className="mc-stat-n disp"><CountUp to={s.k} /></span>
              <span className="mc-stat-l">{s.label}</span>
              <Icon name="arrow" size={14} style={{ position: "absolute", top: 14, right: 14, opacity: 0.35 }} />
            </button>
          ))}
        </div>

        <div className="jp-card mc-clock">
          <div className="mc-clock-time mono">{time}</div>
          <div className="mc-clock-tz">{profile.status.location} · {parisTz}</div>
          <div className="mc-now">
            <span className="mc-k">{t("mission.now", "Now")}</span>
            <span>{t("mission.nowText", "I'm exploring how to use language models in everyday software, including what people can still do when a model is unavailable.")}</span>
          </div>
        </div>

        <div className="jp-card mc-edu">
          <div className="mc-card-h"><Icon name="book" size={15} /> {t("mission.education", "Education")}</div>
          {profile.education.map((e) => (
            <div key={e.degree} className="mc-edu-row">
              <div className="mc-edu-deg">{e.degree}</div>
              <div className="mc-edu-sch">{e.school}</div>
            </div>
          ))}
        </div>

        <button className="jp-card mc-cta" onClick={() => openModule("assistant")}>
          <div className="mc-cta-ico"><Icon name="ai" size={20} /></div>
          <div>
            <div className="mc-cta-h">{t("mission.askTitle", "Ask the Recruiter Assistant")}</div>
            <div className="mc-cta-s">{t("mission.askSub", "Ask about Jinpeng's software projects, AI applications, games and availability.")}</div>
          </div>
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </div>
  );
}

/* ---------------- LANGUAGES ---------------- */
function LanguagesModule() {
  const { profile } = window.JP;
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  return (
    <div className="jp-mod lang">
      <div className="lang-head">
        <div className="jp-eyebrow"><Icon name="globe" size={13} /> {t("languages.eyebrow", "LANGUAGES")}</div>
        <h1 className="jp-h1">{t("languages.title", "Three languages, one builder.")}</h1>
        <p className="jp-sub">{t("languages.subtitle", "A multilingual working profile shaped by Chinese roots, international education, and daily life in France.")}</p>
      </div>

      <div className="lang-list">
        {profile.languages.map((lang) => (
          <article key={lang.code} className="jp-card lang-card">
            <div className="lang-glyph mono">{lang.code}</div>
            <div className="lang-main">
              <div className="lang-title-row">
                <h2 className="lang-name disp">{lang.name} <em>{lang.nativeName}</em></h2>
                <span className={"lang-level " + (lang.level === "Native" ? "native" : "pro")}>{lang.level}</span>
              </div>
              <p>{lang.blurb}</p>
              <div className="lang-contexts">
                {lang.contexts.map((c) => <span key={c} className="jp-chip">{c}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="lang-footer">
        <Icon name="globe" size={18} />
        <span>{t("languages.footer", "Comfortable working across Chinese, English and French-speaking teams.")}</span>
      </div>
    </div>
  );
}

/* ---------------- EXPERIENCE DATABASE ---------------- */
function ExperienceDB() {
  const { experience, projects } = window.JP;
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  const [sel, setSel] = uS1(experience[0].id);
  const cur = experience.find((e) => e.id === sel);
  const [readingCase, setReadingCase] = uS1(false);
  const project = cur.projectId && projects.find((p) => p.id === cur.projectId);

  if (readingCase && project) {
    return <CaseStudy proj={project} onBack={() => setReadingCase(false)} backLabel={t("experience.back", "Back to experience")} />;
  }

  return (
    <div className="jp-mod exp">
      <div className="exp-head">
        <div className="jp-eyebrow"><Icon name="exp" size={13} /> {t("experience.eyebrow", "EXPERIENCE DATABASE")}</div>
        <div className="exp-query mono">
          <span className="exp-q-prompt">SELECT</span> * <span className="exp-q-prompt">FROM</span> career
          <span className="exp-q-dim"> ORDER BY recency DESC</span>
          <span className="exp-q-count">{experience.length} {t("experience.rows", "rows")}</span>
        </div>
      </div>
      <div className="exp-body">
        <div className="exp-rail">
          {experience.map((e, i) => (
            <button key={e.id} className={"exp-row" + (sel === e.id ? " active" : "")}
              onClick={() => setSel(e.id)} style={{ "--row-ac": e.accent }}>
              <span className="exp-row-line"><span className="exp-row-node" /></span>
              <span className="exp-row-main">
                <span className="exp-row-co">{e.company}</span>
                <span className="exp-row-ti">{e.title}</span>
              </span>
              <span className="exp-row-idx mono">{String(i + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <div className="exp-detail" key={cur.id}>
          <div className="exp-d-kind jp-chip" style={{ borderColor: "var(--line-2)" }}>{cur.kind}</div>
          <h2 className="exp-d-co disp">{cur.company}</h2>
          <div className="exp-d-ti">{cur.title}</div>
          {project && <div className="exp-project-date mono">{cur.period} · {cur.location}</div>}
          <p className="exp-d-sum">{cur.summary}</p>
          <div className="exp-d-points">
            {cur.points.map((p, i) => (
              <div key={i} className="exp-d-point">
                <span className="exp-d-bullet" style={{ background: cur.accent }} />
                <span>{p}</span>
              </div>
            ))}
          </div>
          <div className="exp-d-stack">
            {cur.stack.map((s) => <span key={s} className="jp-chip">{s}</span>)}
          </div>
          {project && (
            <div className="exp-project-actions">
              <button type="button" className="cs-action" onClick={() => setReadingCase(true)}>
                {project.name} <Icon name="arrow" size={16} />
              </button>
              {cur.eventUrl && <a className="jp-link" href={cur.eventUrl} target="_blank" rel="noopener">{t("experience.event", "Event and teams")}</a>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- ABOUT ME ---------------- */
function AboutModule() {
  const { profile } = window.JP;
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  return (
    <div className="jp-mod about">
      <div className="about-hero">
        <div className="jp-eyebrow"><Icon name="book" size={13} /> {t("about.eyebrow", "ABOUT ME.APP")}</div>
        <h1 className="about-title disp">{profile.about.title}</h1>
        <p className="about-short">{profile.about.short}</p>
      </div>

      <div className="about-grid">
        <div className="jp-card about-card about-main">
          {profile.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="jp-card about-card">
          <div className="about-card-h">{t("about.identity", "Core identity")}</div>
          <p>{profile.identity}</p>
        </div>
        <div className="jp-card about-card">
          <div className="about-card-h">{t("about.tags", "Personality tags")}</div>
          <div className="about-tags">
            {profile.about.tags.map((t) => <span key={t} className="jp-chip">{t}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- RESUME PREVIEW ---------------- */
function ResumeModule() {
  const { profile } = window.JP;
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  return (
    <div className="jp-mod resume">
      <div className="resume-head">
        <div className="jp-eyebrow"><Icon name="layers" size={13} /> {t("resume.eyebrow", "RESUME.APP")}</div>
        <h1 className="jp-h1">{profile.resume.title}</h1>
        <p className="jp-sub">{profile.resume.summary}</p>
      </div>

      <div className="resume-grid">
        <div className="jp-card resume-panel resume-main">
          <p>{profile.resume.body}</p>
          <div className="resume-k">{t("resume.strength", "Key strength")}</div>
          <p className="resume-strength">{profile.resume.strength}</p>
          <a className="resume-download" href="/ljpCV.pdf" target="_blank" rel="noreferrer">
            <Icon name="arrow" size={15} /> {profile.resume.downloadLabel}
          </a>
        </div>

        <div className="jp-card resume-panel">
          <div className="resume-k">{t("mission.seeking", "Target roles")}</div>
          <div className="resume-focus">
            {profile.roles.map((role) => <span key={role}>{role}</span>)}
          </div>
        </div>

        <div className="jp-card resume-panel resume-summary">
          <div className="resume-k">{t("resume.summary", "Quick summary")}</div>
          {profile.resume.quickSummary.map((row) => (
            <div key={row.k} className="resume-row">
              <span>{row.k}</span>
              <strong>{row.v}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- EDUCATION ---------------- */
function EducationModule() {
  const { profile } = window.JP;
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  return (
    <div className="jp-mod edu">
      <div className="jp-mod-head">
        <div className="jp-eyebrow"><Icon name="book" size={13} /> {t("education.eyebrow", "EDUCATION.APP")}</div>
        <h1 className="jp-h1">{t("education.title", "Education")}</h1>
        <p className="jp-sub">{t("education.subtitle", "Computer Science foundation, Human-Computer Interaction specialization, and an international academic background.")}</p>
      </div>
      <div className="edu-list">
        {profile.education.map((e, i) => (
          <div key={e.degree} className="jp-card edu-item" style={{ "--edu-i": i + 1 }}>
            <div className="edu-index mono">{String(i + 1).padStart(2, "0")}</div>
            <div>
              <h2 className="edu-degree disp">{e.degree}</h2>
              <div className="edu-school">{e.school}</div>
              <div className="edu-period mono">{e.period}</div>
              <p>{e.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- CONTACT ---------------- */
function ContactModule() {
  const { profile } = window.JP;
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  const links = [
    { icon: "mail", label: "Email", value: profile.contact.email, href: "mailto:" + profile.contact.email },
    { icon: "github", label: "GitHub", value: "github.com/JinpengLiu-6", href: profile.contact.github },
    { icon: "linkedin", label: "LinkedIn", value: "in/jinpeng-liu", href: profile.contact.linkedin },
    { icon: "pin", label: t("contact.location", "Location"), value: profile.status.location },
    { icon: "dot", label: t("contact.phone", "Phone"), value: profile.contact.phone },
  ];
  return (
    <div className="jp-mod contact">
      <div className="contact-hero">
        <div className="jp-eyebrow"><Icon name="mail" size={13} /> {t("contact.eyebrow", "CONTACT.APP")}</div>
        <h1 className="contact-title disp">{t("contact.title", "Get in touch")}</h1>
        <p className="contact-sub">{profile.status.state}</p>
        <div className="contact-targets">
          {profile.roles.map((role) => <span key={role} className="jp-chip">{role}</span>)}
        </div>
      </div>
      <div className="contact-grid">
        {links.map((link) => {
          const Inner = (
            <>
              <Icon name={link.icon} size={18} />
              <span>{link.label}</span>
              <strong>{link.value}</strong>
            </>
          );
          return link.href ? (
            <a key={link.label} className="jp-card contact-link" href={link.href} target={link.href.startsWith("mailto:") ? undefined : "_blank"} rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}>{Inner}</a>
          ) : (
            <div key={link.label} className="jp-card contact-link">{Inner}</div>
          );
        })}
      </div>
    </div>
  );
}

window.JP_MODULES = window.JP_MODULES || {};
window.JP_MODULES.mission = MissionControl;
window.JP_MODULES.about = AboutModule;
window.JP_MODULES.resume = ResumeModule;
window.JP_MODULES.experience = ExperienceDB;
window.JP_MODULES.languages = LanguagesModule;
window.JP_MODULES.education = EducationModule;
window.JP_MODULES.contact = ContactModule;
