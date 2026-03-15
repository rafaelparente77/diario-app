// ═══════════════════════════════════════════
// DIÁRIO DE BORDO — App Principal
// Instituto Salto · React + Apps Script
// ═══════════════════════════════════════════
import React, { useState, useEffect, useCallback } from "react";
import "./App.css";
import * as api from "./api";
import { Logo, Illustration, BackIcon, IllustBottle, IllustBookStars } from "./components/Illustrations";

// ═══ COMPETENCY DATA ═══
const COMPETENCIAS = {
  "P1 — Propósito": [
    { value: "1.1", label: "1.1 — Conduz a escola com visão clara e compartilhada" },
    { value: "1.2", label: "1.2 — Coloca a aprendizagem e o desenvolvimento integral no centro" },
    { value: "1.3", label: "1.3 — Age como líder público comprometido com o interesse coletivo" },
    { value: "1.4", label: "1.4 — Sustenta cultura de altas expectativas com acolhimento" },
  ],
  "P2 — Pedagogia": [
    { value: "2.1", label: "2.1 — Observa, acompanha e apoia o trabalho pedagógico" },
    { value: "2.2", label: "2.2 — Usa dados de aprendizagem para orientar decisões" },
    { value: "2.3", label: "2.3 — Promove formação docente contínua e relevante" },
    { value: "2.4", label: "2.4 — Integra currículo, avaliação e metodologias" },
    { value: "2.5", label: "2.5 — Articula inclusão e personalização" },
  ],
  "P3 — Pessoas": [
    { value: "3.1", label: "3.1 — Desenvolve e acompanha profissionais da escola" },
    { value: "3.2", label: "3.2 — Cultiva segurança psicológica e colaboração" },
    { value: "3.3", label: "3.3 — Enfrenta discriminações e conflitos com justiça" },
    { value: "3.4", label: "3.4 — Organiza o trabalho com clareza e respeito" },
    { value: "3.5", label: "3.5 — Promove o bem-estar profissional e o apoio mútuo" },
  ],
};

function CompetenciaSelect({ value, onChange, id }) {
  return (
    <select className="form-input" value={value || ""} onChange={e => onChange(e.target.value)} id={id}>
      <option value="">Qual competência quer desenvolver?</option>
      {Object.entries(COMPETENCIAS).map(([group, items]) => (
        <optgroup label={group} key={group}>
          {items.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </optgroup>
      ))}
    </select>
  );
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}

function getInitials(name) {
  return (name || "?").split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

// ═══ MAIN APP ═══
export default function App() {
  // Global state
  const [screen, setScreen] = useState("loading");
  const [user, setUser] = useState(null);
  const [entries, setEntries] = useState([]);
  const [prompts, setPrompts] = useState({ chapter: null, module: null });
  const [dailyMessage, setDailyMessage] = useState(null);
  const [showMessage, setShowMessage] = useState(false);
  const [milestone, setMilestone] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

    // ═══ SESSION CHECK ═══
  useEffect(() => {
    (async () => {
      const msgRes = await api.getDailyMessage();
      if (msgRes.ok && msgRes.message) {
        setDailyMessage(msgRes.message);
      }

      const res = await api.validateSession();
      if (res.ok) {
        setUser(res.user);
        setScreen("timeline");
      } else {
        setScreen("welcome");
      }
    })();
  }, []);

  // ═══ LOAD DATA (when user changes) ═══
  const loadData = useCallback(async () => {
    if (!user) return;
    const [entriesRes, promptsRes, msgRes] = await Promise.all([
      api.getEntries(),
      api.getPrompts(),
      api.getDailyMessage(),
    ]);
    if (entriesRes.ok) setEntries(entriesRes.entries);
    if (promptsRes.ok) setPrompts({ chapter: promptsRes.chapter, module: promptsRes.module });
    if (msgRes.ok && msgRes.message) setDailyMessage(msgRes.message);
  }, [user]);

  useEffect(() => { loadData(); }, [loadData]);

  // ═══ MILESTONE DISPLAY ═══
  function showMilestone(milestoneData) {
  setMilestone(milestoneData);
  setTimeout(() => setMilestone(null), 6500);
}

function checkMilestones(res) {
  if (res.milestones && res.milestones.length > 0) {
    res.milestones.forEach((m, i) => {
      setTimeout(() => showMilestone(m), i * 7000);
    });
  }
}

  // ═══ NAVIGATE ═══
  function go(s) { setError(""); setScreen(s); window.scrollTo(0, 0); }

  // ═══════════════════════════════════════
  // SCREENS
  // ═══════════════════════════════════════

  // ── LOADING ──
  if (screen === "loading") {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <div className="loading-text">Preparando seu Diário...</div>
      </div>
    );
  }

  // ── WELCOME ──
  if (screen === "welcome") {
    return (
      <>
        <div className="welcome">
          <div className="welcome-waves">
            <svg viewBox="0 0 1200 180" preserveAspectRatio="none" style={{height:180,opacity:0.12}}>
              <path d="M0 80Q150 40 300 80Q450 120 600 80Q750 40 900 80Q1050 120 1200 80L1200 180L0 180Z" fill="rgba(250,246,238,0.3)"/>
            </svg>
          </div>
          <div className="welcome-bottle" onClick={() => setShowMessage(true)}>
            <div className="glow" />
            <IllustBottle size={100} color="var(--parchment)" />
          </div>
          <h1>Diário de <em>Bordo</em></h1>
          <div className="welcome-sub">Instituto Salto</div>
          <div className="welcome-cta">Clique na garrafa para ler a mensagem<br/>que a maré te trouxe hoje</div>
          <div className="welcome-actions">
            <button className="btn btn-primary btn-full" style={{marginBottom:12}} onClick={() => go("register")}>Criar minha conta</button>
            <button className="btn btn-ghost btn-full" onClick={() => go("login")}>Já tenho conta</button>
          </div>
        </div>
        {showMessage && dailyMessage && (
          <div className="message-overlay" onClick={() => setShowMessage(false)}>
            <div className="message-card" onClick={e => e.stopPropagation()}>
              <div className="message-illust">
                <Illustration name={dailyMessage.ilustracao} size={64} />
              </div>
              <div className="message-text">{dailyMessage.texto}</div>
              <div className="message-author">— {dailyMessage.autor}</div>
              <button className="message-close" onClick={() => setShowMessage(false)}>Fechar e continuar →</button>
            </div>
          </div>
        )}
      </>
    );
  }

  // ── REGISTER ──
  if (screen === "register") {
    return <RegisterScreen onDone={(u) => { setUser(u); go("first-entry"); }} onBack={() => go("welcome")} />;
  }

  // ── LOGIN ──
  if (screen === "login") {
    return <LoginScreen onDone={(u) => { setUser(u); go("timeline"); loadData(); }} onBack={() => go("welcome")} />;
  }

  // ── FIRST ENTRY ──
  if (screen === "first-entry") {
    return (
      <FirstEntryScreen
        onDone={async (entry) => {
          setLoading(true);
          const res = await api.createEntry(entry);
          setLoading(false);
          if (res.ok) {
            checkMilestones(res);
            await loadData();
            go("aha");
          }
        }}
        loading={loading}
        isPublic={entries.some(e => e.publico)}
      />
    );
  }

  // ── AHA MOMENT ──
  if (screen === "aha") {
    const lastEntry = entries[0];
    const isPublic = lastEntry?.publico;
    return (
      <div className="aha-screen">
        <div className="anim-scale">
          <IllustBookStars size={80} color="var(--purple)" />
          <h2 style={{marginTop:24}}>Sua jornada começou</h2>
          <p>{isPublic
            ? "Sua primeira reflexão já está no seu Portfólio de Liderança Escolar. Sua prática virou evidência."
            : "Sua primeira reflexão está salva. Quando quiser, marque entradas como públicas para construir seu Portfólio."
          }</p>
          <button className="btn btn-primary btn-full" style={{marginBottom:12}} onClick={() => go("timeline")}>Abrir meu Diário</button>
          {isPublic && <button className="btn btn-outline btn-full" onClick={() => go("portfolio")}>Ver meu Portfólio de Liderança</button>}
        </div>
      </div>
    );
  }

  // ── TIMELINE ──
  if (screen === "timeline") {
    return (
      <>
        <div className="app-header">
          <div className="app-logo">
            <Logo size={28} color="var(--purple)" />
            <span className="app-logo-text">Diário de Bordo</span>
          </div>
          <div className="app-avatar" onClick={() => go("profile")}>{getInitials(user?.nome)}</div>
        </div>
        <div className="app-content">
  {dailyMessage && (
    <div className="daily-message-card">
      <div className="daily-message-top">
        <div className="daily-message-icon">
          <Illustration name={dailyMessage.ilustracao} size={42} />
        </div>
        <div className="daily-message-meta">
          <div className="daily-message-label">Mensagem da garrafa de hoje</div>
          <div className="daily-message-date">
            {new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long" })}
          </div>
        </div>
      </div>
      <div className="daily-message-text">“{dailyMessage.texto}”</div>
      <div className="daily-message-author">— {dailyMessage.autor}</div>
    </div>
  )}

  {/* Progression banner */}
          {(prompts.chapter || prompts.module) ? (
            <div className="prog-banner">
              <div className="prog-banner-label">Sua trilha de desenvolvimento</div>
              {prompts.chapter && (
                <div className="prog-track">
                  <span className="prog-icon">📖</span>
                  <div className="prog-info">
                    <div className="prog-title">{prompts.chapter.label}</div>
                    <div className="prog-detail">Pergunta {prompts.chapter.num} de {prompts.chapter.total}</div>
                    <div className="prog-bar"><div className="prog-bar-fill purple" style={{width: `${((prompts.chapter.num-1)/prompts.chapter.total)*100}%`}} /></div>
                  </div>
                </div>
              )}
              {prompts.module && (
                <div className="prog-track">
                  <span className="prog-icon">🎓</span>
                  <div className="prog-info">
                    <div className="prog-title">{prompts.module.label}</div>
                    <div className="prog-detail">Pergunta {prompts.module.num} de {prompts.module.total}</div>
                    <div className="prog-bar"><div className="prog-bar-fill orange" style={{width: `${((prompts.module.num-1)/prompts.module.total)*100}%`}} /></div>
                  </div>
                </div>
              )}
            </div>
          ) : user?.competenciaFoco ? (
            <div className="prog-banner" style={{borderLeft:"3px solid var(--teal)"}}>
              <div className="prog-banner-label" style={{color:"var(--teal)"}}>✅ Todas as perguntas respondidas</div>
              <p style={{fontFamily:"var(--font-serif)",fontSize:"0.92rem",color:"var(--ink-muted)",fontStyle:"italic",marginTop:6}}>Continue registrando reflexões livres sobre sua prática.</p>
            </div>
          ) : null}

          {/* New entry */}
          <button className="new-entry-btn" onClick={() => go("editor")}>
            <div className="plus">+</div>
            <div className="label">
              <div className="label-main">Nova entrada</div>
              <div className="label-sub">Registre uma reflexão, desafio ou evidência</div>
            </div>
          </button>

          {/* Entries */}
          {entries.length === 0 ? (
            <div className="empty-state">
              <IllustBookStars size={64} color="var(--ink-faint)" />
              <h3>Seu Diário está em branco</h3>
              <p>Comece registrando algo simples. Não precisa ser perfeito.</p>
            </div>
          ) : entries.map((e, i) => (
            <div key={e.id} className="entry-card" style={{animationDelay: `${i*0.06}s`}}
              onClick={async () => {
                const res = await api.toggleEntry(e.id);
                if (res.ok) await loadData();
              }}>
              <div className="entry-card-top">
                <span className="entry-card-date">{formatDate(e.data_criacao)}</span>
                {e.publico
                  ? <span className="badge badge-public">🌐 Público</span>
                  : <span className="badge badge-private">🔒 Privado</span>}
              </div>
              {e.titulo && <div className="entry-card-title">{e.titulo}</div>}
              <div className="entry-card-text">{e.texto}</div>
              <div className="entry-card-footer">
                {e.competencias && <span className="entry-card-comp">{e.competencias}</span>}
              </div>
            </div>
          ))}
        </div>
        <NavBar active="timeline" onNav={(s) => go(s)} />
        {milestone && <MilestoneToast message={milestone} />}

        {/* Daily message overlay */}
        {showMessage && dailyMessage && (
          <div className="message-overlay" onClick={() => setShowMessage(false)}>
            <div className="message-card" onClick={e => e.stopPropagation()}>
              <div className="message-illust"><Illustration name={dailyMessage.ilustracao} size={64} /></div>
              <div className="message-text">{dailyMessage.texto}</div>
              <div className="message-author">— {dailyMessage.autor}</div>
              <button className="message-close" onClick={() => setShowMessage(false)}>Fechar →</button>
            </div>
          </div>
        )}
      </>
    );
  }

  // ── EDITOR ──
  if (screen === "editor") {
    return (
      <EditorScreen
        prompts={prompts}
        onSave={async (entry) => {
          setLoading(true);
          const res = await api.createEntry(entry);
          setLoading(false);
          if (res.ok) {
            checkMilestones(res);
            await loadData();
            go("timeline");
          }
        }}
        onAdvanceTrack={async (track) => {
          await api.advanceTrack(track);
          const res = await api.getPrompts();
          if (res.ok) setPrompts({ chapter: res.chapter, module: res.module });
        }}
        onBack={() => go("timeline")}
        loading={loading}
      />
    );
  }

  // ── PROFILE ──
  if (screen === "profile") {
    return (
      <ProfileScreen
        user={user}
        onBack={() => go("timeline")}
        onUpdate={async (data) => {
          await api.updateProfile(data);
          const res = await api.validateSession();
          if (res.ok) setUser(res.user);
        }}
        onUpdateComp={async (c) => {
          await api.updateCompetenciaFoco(c);
          const res = await api.validateSession();
          if (res.ok) setUser(res.user);
          const p = await api.getPrompts();
          if (p.ok) setPrompts({ chapter: p.chapter, module: p.module });
        }}
        onSaveMentor={async (data) => {
          const res = await api.saveMentor(data);
          if (res) {
            const v = await api.validateSession();
            if (v.ok) setUser(v.user);
          }
        }}
        onLogout={() => { api.logout(); setUser(null); setEntries([]); go("welcome"); }}
      />
    );
  }

  // ── PORTFOLIO ──
  if (screen === "portfolio") {
    return <PortfolioScreen user={user} onBack={() => go("timeline")} />;
  }

  return null;
}

// ═══════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════

// ── REGISTER ──
function RegisterScreen({ onDone, onBack }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [username, setUsername] = useState("");
  const [comp, setComp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setError("");
    if (!nome || !email || senha.length < 8 || username.length < 4) {
      setError("Preencha todos os campos. Senha: mínimo 8. Username: mínimo 4.");
      return;
    }
    setLoading(true);
    const res = await api.register({ nome, email, senha, username: username.toLowerCase().replace(/[^a-z0-9._]/g, ""), competencia_foco: comp });
    setLoading(false);
    if (res.ok) onDone(res.user);
    else setError(res.error || "Erro no cadastro.");
  }

  return (
    <div className="auth-screen">
      <button className="auth-back" onClick={onBack}><BackIcon /></button>
      <div className="auth-top">
        <Logo size={40} color="var(--purple)" />
        <h2>Crie sua conta</h2>
        <p>Cinco campos. O resto vem depois.</p>
      </div>
      <div className="auth-body">
        {error && <div className="form-error">{error}</div>}
        <div className="form-group">
          <label className="form-label">Nome completo</label>
          <input className="form-input" value={nome} onChange={e => setNome(e.target.value)} placeholder="Como você quer ser chamado(a)" />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" />
        </div>
        <div className="form-group">
          <label className="form-label">Senha</label>
          <input className="form-input" type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder="Mínimo 8 caracteres" />
        </div>
        <div className="form-group">
          <label className="form-label">Username</label>
          <input className="form-input" value={username} onChange={e => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ""))} placeholder="seuusername" />
          <div className="username-preview">diariodebordo.salto/{username || "..."}</div>
        </div>
        <div className="form-group">
          <label className="form-label">Competência-foco deste trimestre</label>
          <CompetenciaSelect value={comp} onChange={setComp} />
          <div className="form-hint">Escolheu na Bússola? Use a mesma. Se não, escolha a que mais quer desenvolver.</div>
        </div>
        <button className="btn btn-primary btn-full" onClick={submit} disabled={loading}>
          {loading ? "Criando..." : "Começar a escrever"}
        </button>
      </div>
    </div>
  );
}

// ── LOGIN ──
function LoginScreen({ onDone, onBack }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setError("");
    if (!email || !senha) { setError("Preencha email e senha."); return; }
    setLoading(true);
    const res = await api.login({ email, senha });
    setLoading(false);
    if (res.ok) onDone(res.user);
    else setError(res.error || "Erro no login.");
  }

  return (
    <div className="auth-screen">
      <button className="auth-back" onClick={onBack}><BackIcon /></button>
      <div className="auth-top">
        <Logo size={40} color="var(--purple)" />
        <h2>Bem-vindo(a) de volta</h2>
        <p>Seu Diário está aqui quando você quiser. Sem pressa.</p>
      </div>
      <div className="auth-body">
        {error && <div className="form-error">{error}</div>}
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" />
        </div>
        <div className="form-group">
          <label className="form-label">Senha</label>
          <input className="form-input" type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder="Sua senha"
            onKeyDown={e => e.key === "Enter" && submit()} />
        </div>
        <button className="btn btn-primary btn-full" onClick={submit} disabled={loading}>
          {loading ? "Entrando..." : "Entrar"}
        </button>
        <button className="btn-subtle btn-full" style={{marginTop:12,textAlign:"center"}}>Esqueci minha senha</button>
      </div>
    </div>
  );
}

// ── FIRST ENTRY ──
function FirstEntryScreen({ onDone, loading }) {
  const [titulo, setTitulo] = useState("");
  const [texto, setTexto] = useState("");
  const [pub, setPub] = useState(false);

  return (
    <div style={{background:"var(--parchment)",minHeight:"100dvh"}}>
      <div className="editor-header">
        <span style={{fontFamily:"var(--font-serif)",fontSize:"1rem",color:"var(--ink)",fontWeight:500}}>Sua primeira entrada</span>
        <button className="btn btn-sm btn-primary" onClick={() => { if(texto.trim()) onDone({titulo,texto,publico:pub}); }} disabled={loading}>
          {loading ? "Salvando..." : "Salvar"}
        </button>
      </div>
      <div className="editor-body">
        <p style={{fontFamily:"var(--font-serif)",fontSize:"1.05rem",color:"var(--ink-muted)",lineHeight:1.6,marginBottom:28,fontStyle:"italic"}}>
          Que tal começar com algo simples? Conte sobre um momento recente na sua escola que te fez pensar.
        </p>
        <input className="editor-title" value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Título (opcional)" />
        <textarea className="editor-textarea" value={texto} onChange={e => setTexto(e.target.value)} placeholder="Não precisa estar perfeito. Registre como aconteceu." />
        <div className="editor-visibility">
          <div className="vis-left">
            <span style={{fontSize:"1.2rem"}}>{pub ? "🌐" : "🔒"}</span>
            <div>
              <div className="vis-label">{pub ? "Entrada pública" : "Entrada privada"}</div>
              <div className="vis-hint">{pub ? "Visível no seu Portfólio" : "Só você pode ver"}</div>
            </div>
          </div>
          <div className={`toggle ${pub ? "on" : ""}`} onClick={() => setPub(!pub)} />
        </div>
      </div>
    </div>
  );
}

// ── EDITOR ──
function EditorScreen({ prompts, onSave, onAdvanceTrack, onBack, loading }) {
  const [titulo, setTitulo] = useState("");
  const [texto, setTexto] = useState("");
  const [pub, setPub] = useState(false);
  const [comp, setComp] = useState("");
  const [showComp, setShowComp] = useState(false);
  const [evUrl, setEvUrl] = useState("");
  const [evDesc, setEvDesc] = useState("");
  const [showEv, setShowEv] = useState(false);
  const [trackUsed, setTrackUsed] = useState(null);

  function useTrack(track) {
    const q = track === "capitulo" ? prompts.chapter : prompts.module;
    if (!q) return;
    setTexto(prev => (prev ? prev + "\n\n" : "") + q.text + "\n");
    setTrackUsed(track);
    onAdvanceTrack(track);
  }

  function save() {
    if (!texto.trim()) return;
    onSave({
      titulo, texto, publico: pub,
      competencias: comp || "",
      evidencias: evUrl ? JSON.stringify([{ url: evUrl, desc: evDesc }]) : "",
      pergunta_origem: trackUsed ? (trackUsed === "capitulo" ? prompts.chapter?.text : prompts.module?.text) : "",
      trilha_origem: trackUsed || "livre",
    });
  }

  return (
    <div style={{background:"var(--parchment)",minHeight:"100dvh"}}>
      <div className="editor-header">
        <button className="btn-subtle" onClick={onBack} style={{padding:8}}><BackIcon /></button>
        <span style={{fontFamily:"var(--font-serif)",fontSize:"1rem",color:"var(--ink)",fontWeight:500}}>Nova entrada</span>
        <button className="btn btn-sm btn-primary" onClick={save} disabled={loading}>
          {loading ? "Salvando..." : "Salvar"}
        </button>
      </div>
      <div className="editor-body">
        <input className="editor-title" value={titulo} onChange={e => setTitulo(e.target.value)} placeholder="Título (opcional)" />
        <textarea className="editor-textarea" value={texto} onChange={e => setTexto(e.target.value)} placeholder="Não precisa estar perfeito. Registre como aconteceu." />

        {/* Dual tracks */}
        {(prompts.chapter || prompts.module) && (
          <div className="editor-tracks">
            {prompts.chapter && (
              <div className="editor-track" onClick={() => useTrack("capitulo")}>
                <div className="editor-track-header">
                  <span className="editor-track-icon">📖</span>
                  <span className="editor-track-label">Capítulo digital</span>
                  <span className="editor-track-progress">{prompts.chapter.num} de {prompts.chapter.total}</span>
                </div>
                <div className="editor-track-question">{prompts.chapter.text}</div>
                <div className="prog-bar" style={{marginTop:10}}>
                  <div className="prog-bar-fill purple" style={{width:`${((prompts.chapter.num-1)/prompts.chapter.total)*100}%`}} />
                </div>
              </div>
            )}
            {prompts.module && (
              <div className="editor-track" onClick={() => useTrack("modulo")}>
                <div className="editor-track-header">
                  <span className="editor-track-icon">🎓</span>
                  <span className="editor-track-label">Módulo formativo</span>
                  <span className="editor-track-progress">{prompts.module.num} de {prompts.module.total}</span>
                </div>
                <div className="editor-track-question">{prompts.module.text}</div>
                <div className="prog-bar" style={{marginTop:10}}>
                  <div className="prog-bar-fill orange" style={{width:`${((prompts.module.num-1)/prompts.module.total)*100}%`}} />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="editor-tools">
          <button className="editor-tool" onClick={() => setShowComp(!showComp)}>🏷️ Competência</button>
          <button className="editor-tool" onClick={() => setShowEv(!showEv)}>🔗 Evidência</button>
        </div>

        {showComp && (
          <div style={{marginTop:12}}>
            <CompetenciaSelect value={comp} onChange={setComp} />
          </div>
        )}
        {showEv && (
          <div style={{marginTop:12}}>
            <input className="form-input" value={evUrl} onChange={e => setEvUrl(e.target.value)} placeholder="URL da evidência" style={{marginBottom:8}} />
            <input className="form-input" value={evDesc} onChange={e => setEvDesc(e.target.value)} placeholder="Descrição breve" />
          </div>
        )}

        <div className="editor-visibility" style={{marginTop:20}}>
          <div className="vis-left">
            <span style={{fontSize:"1.2rem"}}>{pub ? "🌐" : "🔒"}</span>
            <div>
              <div className="vis-label">{pub ? "Entrada pública" : "Entrada privada"}</div>
              <div className="vis-hint">{pub ? "Visível no seu Portfólio" : "Só você pode ver"}</div>
            </div>
          </div>
          <div className={`toggle ${pub ? "on" : ""}`} onClick={() => setPub(!pub)} />
        </div>
      </div>
    </div>
  );
}

// ── PROFILE ──
function ProfileScreen({ user, onBack, onUpdate, onUpdateComp, onSaveMentor, onLogout }) {
  const [escola, setEscola] = useState(user?.escola || "");
  const [municipio, setMunicipio] = useState(user?.municipio || "");
  const [resumo, setResumo] = useState(user?.resumo || "");
  const [comp, setComp] = useState(user?.competenciaFoco || "");
  const [mentorNome, setMentorNome] = useState(user?.mentorNome || "");
  const [mentorTexto, setMentorTexto] = useState(user?.mentorTexto || "");
  const [saved, setSaved] = useState("");

  useEffect(() => {
  setEscola(user?.escola || "");
  setMunicipio(user?.municipio || "");
  setResumo(user?.resumo || "");
  setComp(user?.competenciaFoco || "");
  setMentorNome(user?.mentorNome || "");
  setMentorTexto(user?.mentorTexto || "");
}, [user]);

  function flash(msg) { setSaved(msg); setTimeout(() => setSaved(""), 2000); }

  return (
    <div style={{background:"var(--parchment)",minHeight:"100dvh"}}>
      <div className="app-header">
        <button className="btn-subtle" onClick={onBack} style={{padding:8}}><BackIcon /></button>
        <span style={{fontFamily:"var(--font-serif)",fontSize:"1rem",color:"var(--ink)",fontWeight:500}}>Meu perfil</span>
        <div style={{width:36}} />
      </div>
      <div className="app-content">
        {saved && <div style={{background:"var(--teal-whisper)",color:"var(--teal)",padding:"10px 16px",borderRadius:"var(--radius-sm)",marginBottom:16,fontSize:"0.85rem",fontWeight:500,textAlign:"center"}}>{saved}</div>}

        <div className="profile-card">
          <h3>Competência-foco</h3>
          <CompetenciaSelect
  value={comp}
  onChange={(c) => {
    console.log("competência escolhida:", c);
    setComp(c);
    flash("Competência atualizada!");
    onUpdateComp(c);
  }}
/>
          <div className="form-hint">As perguntas do capítulo digital seguem esta competência.</div>
        </div>

        <div className="profile-card">
          <h3>Complete seu perfil</h3>
          <p style={{fontSize:"0.82rem",color:"var(--ink-faint)",marginBottom:16,marginTop:-8,fontWeight:300}}>Preencha quando quiser. Aparece no seu Portfólio.</p>
          <div className="form-group"><label className="form-label">Escola</label><input className="form-input" value={escola} onChange={e => setEscola(e.target.value)} placeholder="Nome da sua escola" /></div>
          <div className="form-group"><label className="form-label">Município / Rede</label><input className="form-input" value={municipio} onChange={e => setMunicipio(e.target.value)} placeholder="Ex: Capão da Canoa / RS" /></div>
          <div className="form-group"><label className="form-label">Resumo pessoal</label><textarea className="form-input" value={resumo} onChange={e => setResumo(e.target.value)} placeholder="2-3 frases sobre você e sua escola" style={{minHeight:80}} /></div>
          <button className="btn btn-outline btn-full btn-sm" onClick={() => { onUpdate({escola,municipio,resumo}); flash("Perfil salvo!"); }}>Salvar perfil</button>
        </div>

        <div className="mentor-card">
          <h3>✍️ Palavra do mentor</h3>
          <p>Registre aqui um testemunho do seu mentor — uma mensagem que recebeu por WhatsApp, email ou na conversa de mentoria.</p>
          <div className="form-group"><input className="form-input" value={mentorNome} onChange={e => setMentorNome(e.target.value)} placeholder="Nome do mentor" /></div>
          <div className="form-group"><textarea className="form-input" value={mentorTexto} onChange={e => setMentorTexto(e.target.value)} placeholder="Cole aqui a mensagem" style={{minHeight:80}} /></div>
          <button className="btn btn-outline btn-full btn-sm" style={{borderColor:"var(--orange)",color:"var(--orange)"}} onClick={() => { onSaveMentor({mentor_nome:mentorNome,mentor_texto:mentorTexto}); flash("Testemunho salvo!"); }}>Salvar testemunho</button>
        </div>

        <div className="profile-card">
          <h3>Minha conta</h3>
          <p style={{fontSize:"0.85rem",color:"var(--ink-muted)"}}>{user?.email}</p>
          <p style={{fontSize:"0.85rem",color:"var(--purple)",marginTop:4}}>diariodebordo.salto/{user?.username}</p>
          <button className="btn-subtle btn-full" onClick={onLogout} style={{marginTop:12,color:"#b33a3a",textAlign:"center"}}>Sair da conta</button>
        </div>
      </div>
    </div>
  );
}

// ── PORTFOLIO ──
function PortfolioScreen({ user, onBack }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const res = await api.getPortfolio();
      if (res.ok) setData(res.portfolio);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner" /><div className="loading-text">Carregando Portfólio...</div></div>;
  if (!data) return <div className="loading-screen"><div className="loading-text">Erro ao carregar.</div></div>;

  return (
    <div style={{background:"var(--pure-white)",minHeight:"100dvh"}}>
      <div className="portfolio-hero">
        <button className="portfolio-back" onClick={onBack}><BackIcon size={16} /> Voltar ao Diário</button>
        <div style={{textAlign:"center",marginBottom:12}}><Logo size={32} color="rgba(250,246,238,0.2)" /></div>
        <div className="portfolio-tag">Portfólio de Liderança Escolar</div>
        <div className="portfolio-divider" />
        <div className="portfolio-name">{data.nome}</div>
        <div className="portfolio-school">{[data.escola, data.municipio].filter(Boolean).join(" · ") || ""}</div>
        {data.resumo && <div className="portfolio-bio">{data.resumo}</div>}
      </div>
      <div className="portfolio-body">
        {data.mentorTexto && (
          <div className="portfolio-section">
            <div className="portfolio-section-title">Palavra do Mentor</div>
            <div className="portfolio-mentor">
              <div className="portfolio-mentor-text">{data.mentorTexto}</div>
              <div className="portfolio-mentor-name">— {data.mentorNome}</div>
            </div>
          </div>
        )}
        <div className="portfolio-section">
          <div className="portfolio-section-title">Entradas Públicas</div>
          {data.entries.length === 0 ? (
            <div className="empty-state">
              <IllustBottle size={48} color="var(--ink-faint)" />
              <h3>Nenhuma entrada pública</h3>
              <p>Quando marcar entradas como públicas, elas aparecerão aqui.</p>
            </div>
          ) : data.entries.map((e, i) => (
            <div key={i} className="portfolio-entry">
              <div className="portfolio-entry-date">{formatDate(e.data_criacao)}</div>
              {e.titulo && <div className="portfolio-entry-title">{e.titulo}</div>}
              <div className="portfolio-entry-text">{e.texto}</div>
              {e.competencias && <div className="portfolio-entry-comp">{e.competencias}</div>}
            </div>
          ))}
        </div>
      </div>
      <div className="portfolio-footer">
        <Logo size={18} color="var(--ink-faint)" />
        <span>Diário de Bordo · Instituto Salto</span>
      </div>
    </div>
  );
}

// ── NAV BAR ──
function NavBar({ active, onNav }) {
  return (
    <div className="nav-bar">
      <button className={`nav-item ${active === "timeline" ? "active" : ""}`} onClick={() => onNav("timeline")}><span className="nav-icon">📖</span>Diário</button>
      <button className={`nav-item ${active === "portfolio" ? "active" : ""}`} onClick={() => onNav("portfolio")}><span className="nav-icon">🌐</span>Portfólio</button>
      <button className={`nav-item ${active === "profile" ? "active" : ""}`} onClick={() => onNav("profile")}><span className="nav-icon">👤</span>Perfil</button>
    </div>
  );
}

// ── MILESTONE TOAST ──
function MilestoneToast({ message }) {
  const titulo = message?.title || message?.titulo || "Marco alcançado";
  const texto = message?.message || message?.mensagem || "";

  return (
    <div className="milestone-toast show">
      <span className="star">⭐</span>
      <div className="msg-wrap">
        <div className="msg-title">{titulo}</div>
        <div className="msg">{texto}</div>
      </div>
    </div>
  );
}
