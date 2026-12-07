/* ============================================================
   Module: Project Laboratory + Case Study
   ============================================================ */
const { useState: uSW, useEffect: uEW, useRef: uRW } = React;

function ProjectHero({ project, accent, big }) {
  const hero = project.images && project.images[0];
  return (
    <div className={"pl-hero-art" + (big ? " big" : "")} style={{ "--p-ac": accent }}>
      {hero ? (
        <img className="pl-hero-img" src={hero.src} alt={hero.label || project.name} />
      ) : (
        <>
          <div className="pl-hero-grid" />
          <div className="pl-hero-orb" />
          <div className="pl-hero-rings"><span /><span /><span /></div>
        </>
      )}
    </div>
  );
}

function ProjectLab() {
  const { projects } = window.JP;
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  const [openId, setOpenId] = uSW(null);
  const proj = projects.find((p) => p.id === openId);

  if (proj) return <CaseStudy proj={proj} onBack={() => setOpenId(null)} />;

  return (
    <div className="jp-mod pl">
      <div className="jp-mod-head">
        <div className="jp-eyebrow"><Icon name="lab" size={13} /> {t("projects.eyebrow", "PROJECT LABORATORY")}</div>
        <h1 className="jp-h1">{t("projects.title", "Games & selected projects")}</h1>
        <p className="jp-sub">{t("projects.subtitle", "Puzzle levels, social deduction and co-op play, alongside earlier work in product design and engineering.")}</p>
      </div>
      <div className="pl-gallery">
        {projects.map((p) => (
          <button key={p.id} className="pl-item" onClick={() => setOpenId(p.id)} style={{ "--p-ac": p.accent }}>
            <ProjectHero project={p} accent={p.accent} />
            <div className="pl-item-body">
              <div className="pl-item-top">
                <span className="pl-item-kind mono">{p.kind}</span>
                <span className="pl-item-year mono">{p.year}</span>
              </div>
              <h3 className="pl-item-name disp">{p.name}</h3>
              <p className="pl-item-one">{p.oneliner}</p>
              <div className="pl-item-tags">
                {p.tags.slice(0, 4).map((t) => <span key={t} className="pl-tag">{t}</span>)}
              </div>
              <span className="pl-item-open">{t("projects.open", "Open case study")} <Icon name="arrow" size={14} /></span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function CaseStudy({ proj, onBack, backLabel }) {
  const t = window.JP_I18N ? window.JP_I18N.t : (key, fallback) => fallback || key;
  const rootRef = uRW(null);

  uEW(() => {
    const frame = requestAnimationFrame(() => {
      const scroller = rootRef.current && rootRef.current.closest(".jp-ios-app-body, .jp-win-body");
      if (scroller) scroller.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
    return () => cancelAnimationFrame(frame);
  }, [proj.id]);

  return (
    <div ref={rootRef} className="jp-mod cs" data-screen-format={proj.screenFormat} style={{ "--p-ac": proj.accent }}>
      <div className="cs-bar">
        <button className="cs-back" onClick={onBack}><Icon name="arrowL" size={16} /> {backLabel || t("case.back", "Laboratory")}</button>
        <div className="cs-bar-tags">
          {proj.tags.map((t) => <span key={t} className="pl-tag">{t}</span>)}
        </div>
        {proj.playUrl && (
          <a className="cs-action" href={proj.playUrl}>{proj.playLabel} <Icon name="arrow" size={16} /></a>
        )}
      </div>

      <div className="cs-hero">
        <ProjectHero project={proj} accent={proj.accent} big />
        <div className="cs-hero-meta">
          <span className="pl-item-kind mono">{proj.kind} · {proj.year}</span>
          <h1 className="cs-title disp">{proj.name}</h1>
          <p className="cs-one">{proj.oneliner}</p>
        </div>
      </div>

      <div className="cs-flow">
        <section className="cs-sec">
          <div className="cs-sec-h"><span className="cs-sec-n mono">01</span> {t("case.problem", "Problem")}</div>
          <p className="cs-text">{proj.problem}</p>
        </section>

        <section className="cs-sec">
          <div className="cs-sec-h"><span className="cs-sec-n mono">02</span> {t("case.solution", "Solution")}</div>
          <p className="cs-text accent">{proj.solution}</p>
        </section>

        <section className="cs-sec">
          <div className="cs-sec-h"><span className="cs-sec-n mono">03</span> {t("case.architecture", "Architecture")}</div>
          <div className="cs-arch">
            {proj.architecture.map((a, i) => (
              <div key={a.label} className="cs-arch-node">
                <div className="cs-arch-i mono">{String(i + 1).padStart(2, "0")}</div>
                <div className="cs-arch-label">{a.label}</div>
                <div className="cs-arch-desc">{a.desc}</div>
                {i < proj.architecture.length - 1 && <span className="cs-arch-conn" />}
              </div>
            ))}
          </div>
        </section>

        <section className="cs-sec">
          <div className="cs-sec-h"><span className="cs-sec-n mono">04</span> {t("case.challenges", "Technical challenges")}</div>
          <div className="cs-chal">
            {proj.challenges.map((c, i) => (
              <div key={i} className="cs-chal-row">
                <Icon name="bolt" size={15} style={{ color: "var(--p-ac)", flex: "none", marginTop: 2 }} />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="cs-sec">
          <div className="cs-sec-h"><span className="cs-sec-n mono">05</span> {t("case.screens", "Screens")}</div>
          <div className="cs-screens">
            {(proj.images && proj.images.length ? proj.images.slice(1) : proj.screens.map((s) => ({ label: s }))).map((s) => (
              s.src ? (
                <figure key={s.src} className="cs-screen">
                  {proj.screenFormat ? (
                    <a className="cs-full-image" href={s.src} target="_blank" rel="noopener"
                      aria-label={t("case.fullImage", "View full image") + " · " + s.label}>
                      <img src={s.src} alt={s.label} loading="lazy" />
                      <span className="cs-enlarge" aria-hidden="true"><Icon name="max" size={14} /></span>
                    </a>
                  ) : <img src={s.src} alt={s.label} />}
                  <figcaption>{s.label}</figcaption>
                </figure>
              ) : (
                <Placeholder key={s.label} label={s.label} tone={proj.accent} ratio="4/3" />
              )
            ))}
          </div>
          <p className="cs-screens-note mono">{t("case.note", "selected product screens from the project")}</p>
        </section>

        <section className="cs-sec">
          <div className="cs-sec-h"><span className="cs-sec-n mono">06</span> {t("case.lessons", "Lessons learned")}</div>
          <div className="cs-lesson">
            <Icon name="spark" size={18} style={{ color: "var(--p-ac)", flex: "none" }} />
            <p className="cs-text">{proj.lessons}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

window.JP_MODULES = window.JP_MODULES || {};
window.JP_MODULES.projects = ProjectLab;
