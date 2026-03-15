// ═══════════════════════════════════════════
// API — Comunicação com o Apps Script
// ═══════════════════════════════════════════
// Cada função aqui corresponde a uma "action"
// no backend. O frontend chama api.register(),
// api.login(), etc., e recebe os dados prontos.

import CONFIG from "./config";

async function call(action, data = {}) {
  try {
    const session = localStorage.getItem("diario_session");
    const response = await fetch(CONFIG.API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        token: CONFIG.APP_TOKEN,
        action,
        session,
        ...data,
      }),
    });
    // Apps Script redirects on POST — we need to follow
    const result = await response.json();
    return result;
  } catch (err) {
    console.error("API error:", err);
    return { error: "Erro de conexão. Tente novamente." };
  }
}

// ═══ AUTH ═══

export async function register({ nome, email, senha, username, competencia_foco }) {
  const res = await call("register", { nome, email, senha, username, competencia_foco });
  if (res.ok && res.session) {
    localStorage.setItem("diario_session", res.session);
  }
  return res;
}

export async function login({ email, senha }) {
  const res = await call("login", { email, senha });
  if (res.ok && res.session) {
    localStorage.setItem("diario_session", res.session);
  }
  return res;
}

export async function validateSession() {
  const session = localStorage.getItem("diario_session");
  if (!session) return { error: "Sem sessão", expired: true };
  return await call("validate");
}

export function logout() {
  localStorage.removeItem("diario_session");
}

// ═══ ENTRIES ═══

export async function createEntry({ titulo, texto, competencias, evidencias, publico, pergunta_origem, trilha_origem }) {
  return await call("create-entry", { titulo, texto, competencias, evidencias, publico, pergunta_origem, trilha_origem });
}

export async function getEntries() {
  return await call("get-entries");
}

export async function toggleEntry(entry_id) {
  return await call("toggle-entry", { entry_id });
}

export async function deleteEntry(entry_id) {
  return await call("delete-entry", { entry_id });
}

// ═══ PROFILE ═══

export async function updateProfile({ escola, municipio, rede, resumo, foto_url, links_permanentes }) {
  return await call("update-profile", { escola, municipio, rede, resumo, foto_url, links_permanentes });
}

export async function updateCompetenciaFoco(competencia_foco) {
  return await call("update-comp", { competencia_foco });
}

export async function saveMentor({ mentor_nome, mentor_texto }) {
  return await call("save-mentor", { mentor_nome, mentor_texto });
}

// ═══ PROMPTS (TRILHAS) ═══

export async function getPrompts() {
  return await call("get-prompts");
}

export async function advanceTrack(track) {
  return await call("advance-track", { track });
}

// ═══ PORTFOLIO ═══

export async function getPortfolio() {
  return await call("get-portfolio");
}

// Portfolio público (sem autenticação — usa GET)
export async function getPublicPortfolio(username) {
  try {
    const res = await fetch(CONFIG.API_URL + "?username=" + encodeURIComponent(username));
    return await res.json();
  } catch (err) {
    return { error: "Erro de conexão." };
  }
}

// ═══ MESSAGE ═══

export async function getDailyMessage() {
  return await call("get-message");
}

// ═══ MILESTONES ═══

export async function getMilestones() {
  return await call("get-milestones");
}
