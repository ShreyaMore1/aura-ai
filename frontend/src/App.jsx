import { useState, useEffect, useRef } from "react";

/* ─────────────────────────── CONSTANTS ─────────────────────────── */
const API_KEY = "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";
const API_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "google/gemini-2.0-flash-001";

const PLATFORMS = ["Instagram", "LinkedIn", "Twitter/X", "Facebook", "TikTok"];
const TONES = ["Professional", "Casual", "Witty", "Inspirational", "Promotional", "Educational"];
const CONTENT_TYPES = [
  "Caption",
  "LinkedIn Post",
  "Twitter/X Thread",
  "Hashtag Set",
  "Carousel Text",
  "Short Marketing Copy",
  "Campaign Idea",
  "Reel Script",
];
const PLATFORM_COLORS = {
  Instagram:   { bg: "#2a1030", color: "#e879f9", border: "#7e22ce" },
  LinkedIn:    { bg: "#0f1e2a", color: "#38bdf8", border: "#0369a1" },
  "Twitter/X": { bg: "#0f1f30", color: "#60a5fa", border: "#1d4ed8" },
  Facebook:    { bg: "#101828", color: "#818cf8", border: "#4338ca" },
  TikTok:      { bg: "#1a0f20", color: "#f472b6", border: "#9d174d" },
};
const EMOJIS = ["🚀","💼","🌟","📣","🎯","💡","🔥","✨","🎨","📱","🧠","⚡"];
function getEmoji(name) { return EMOJIS[name.charCodeAt(0) % EMOJIS.length]; }

/* ─────────────────────────── STYLES ─────────────────────────── */
const S = {
  root: { fontFamily: "'DM Sans', -apple-system, sans-serif", background: "#080810", minHeight: "100vh", color: "#e2e2f0", margin: 0, padding: 0 },
  /* auth */
  authWrap: { display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "2rem", background: "radial-gradient(ellipse 80% 60% at 50% 0%, #1a0a3a 0%, #080810 70%)" },
  authCard: { background: "#10101c", border: "1px solid #1e1e32", borderRadius: "24px", padding: "2.5rem", width: "100%", maxWidth: "420px", boxShadow: "0 40px 80px rgba(0,0,0,0.6)" },
  logo: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "2rem" },
  logoIcon: { width: "38px", height: "38px", background: "linear-gradient(135deg, #6d28d9, #a855f7)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" },
  logoText: { fontSize: "19px", fontWeight: "700", color: "#e2e2f0", letterSpacing: "-0.5px" },
  authTitle: { fontSize: "23px", fontWeight: "700", color: "#f0f0ff", margin: "0 0 6px", letterSpacing: "-0.5px" },
  authSub: { fontSize: "14px", color: "#5a5a78", margin: "0 0 2rem" },
  label: { display: "block", fontSize: "12px", fontWeight: "600", color: "#7070a0", marginBottom: "6px", letterSpacing: "0.3px", textTransform: "uppercase" },
  input: { width: "100%", background: "#080810", border: "1px solid #1e1e32", borderRadius: "10px", padding: "11px 14px", fontSize: "14px", color: "#e2e2f0", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" },
  inputGroup: { marginBottom: "1rem" },
  btnPrimary: { width: "100%", background: "linear-gradient(135deg, #6d28d9, #9333ea)", border: "none", borderRadius: "10px", padding: "13px", fontSize: "14px", fontWeight: "700", color: "#fff", cursor: "pointer", transition: "opacity 0.15s, transform 0.1s", marginBottom: "10px", letterSpacing: "0.2px" },
  btnSecondary: { width: "100%", background: "transparent", border: "1px solid #1e1e32", borderRadius: "10px", padding: "12px", fontSize: "14px", fontWeight: "500", color: "#7070a0", cursor: "pointer", transition: "border-color 0.15s, color 0.15s" },
  divider: { height: "1px", background: "#1e1e32", margin: "1.5rem 0" },
  /* nav */
  nav: { background: "#10101c", borderBottom: "1px solid #1e1e32", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: "60px", position: "sticky", top: 0, zIndex: 100 },
  navTabs: { display: "flex", gap: "4px", alignItems: "center" },
  navTab: { background: "transparent", border: "none", padding: "7px 14px", fontSize: "13px", fontWeight: "500", color: "#5a5a78", cursor: "pointer", borderRadius: "8px", transition: "color 0.15s, background 0.15s" },
  navTabActive: { background: "#1a1a2e", color: "#a78bfa" },
  userChip: { background: "#1a1a2e", border: "1px solid #1e1e32", borderRadius: "8px", padding: "6px 12px", fontSize: "13px", color: "#7070a0" },
  btnLogout: { background: "transparent", border: "1px solid #1e1e32", borderRadius: "8px", padding: "6px 12px", fontSize: "13px", color: "#7070a0", cursor: "pointer" },
  /* main */
  main: { maxWidth: "1200px", margin: "0 auto", padding: "2.5rem 2rem" },
  sectionTitle: { fontSize: "11px", fontWeight: "700", color: "#4a4a68", textTransform: "uppercase", letterSpacing: "1.2px", marginBottom: "1rem" },
  /* workspace */
  wsRow: { display: "flex", gap: "10px", marginBottom: "1.5rem", flexWrap: "wrap" },
  wsInput: { flex: 1, minWidth: "180px", background: "#10101c", border: "1px solid #1e1e32", borderRadius: "10px", padding: "10px 14px", fontSize: "14px", color: "#e2e2f0", outline: "none", boxSizing: "border-box" },
  btnCreate: { background: "linear-gradient(135deg, #6d28d9, #9333ea)", border: "none", borderRadius: "10px", padding: "10px 18px", fontSize: "13px", fontWeight: "700", color: "#fff", cursor: "pointer", whiteSpace: "nowrap" },
  wsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "12px", marginBottom: "2.5rem" },
  wsCard: { background: "#10101c", border: "1px solid #1e1e32", borderRadius: "14px", padding: "1.2rem", cursor: "pointer", transition: "border-color 0.15s, background 0.15s" },
  wsCardActive: { background: "#14102a", border: "1px solid #7c3aed" },
  wsIcon: { width: "36px", height: "36px", background: "#1a1a2e", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px", marginBottom: "10px" },
  wsName: { fontSize: "14px", fontWeight: "600", color: "#e2e2f0", margin: "0 0 4px" },
  wsMeta: { fontSize: "12px", color: "#4a4a68", margin: 0 },
  /* generator */
  twoCol: { display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "20px", alignItems: "start" },
  card: { background: "#10101c", border: "1px solid #1e1e32", borderRadius: "16px", padding: "1.5rem" },
  cardTitle: { fontSize: "15px", fontWeight: "700", color: "#f0f0ff", margin: "0 0 1.25rem", display: "flex", alignItems: "center", gap: "8px" },
  textarea: { width: "100%", background: "#080810", border: "1px solid #1e1e32", borderRadius: "10px", padding: "12px 14px", fontSize: "14px", color: "#e2e2f0", outline: "none", resize: "vertical", minHeight: "100px", fontFamily: "inherit", boxSizing: "border-box", lineHeight: "1.6", marginBottom: "12px" },
  select: { width: "100%", background: "#080810", border: "1px solid #1e1e32", borderRadius: "10px", padding: "10px 14px", fontSize: "14px", color: "#e2e2f0", outline: "none", cursor: "pointer", marginBottom: "12px", boxSizing: "border-box" },
  btnGenerate: { width: "100%", background: "linear-gradient(135deg, #6d28d9, #9333ea)", border: "none", borderRadius: "10px", padding: "13px", fontSize: "14px", fontWeight: "700", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "4px", letterSpacing: "0.2px" },
  btnImgGen: { width: "100%", background: "linear-gradient(135deg, #0f766e, #0d9488)", border: "none", borderRadius: "10px", padding: "12px", fontSize: "13px", fontWeight: "700", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginTop: "10px" },
  /* posts */
  postsPanel: { display: "flex", flexDirection: "column", gap: "14px" },
  postCard: { background: "#10101c", border: "1px solid #1e1e32", borderRadius: "14px", padding: "1.25rem", transition: "border-color 0.15s" },
  postHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" },
  platformBadge: { fontSize: "11px", fontWeight: "700", padding: "3px 10px", borderRadius: "20px", letterSpacing: "0.4px" },
  postActions: { display: "flex", gap: "6px", flexWrap: "wrap" },
  actionBtn: { background: "transparent", border: "1px solid #1e1e32", borderRadius: "7px", padding: "5px 10px", fontSize: "12px", color: "#7070a0", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" },
  postTextArea: { width: "100%", background: "#080810", border: "1px solid #1e1e32", borderRadius: "8px", padding: "10px 12px", fontSize: "14px", color: "#e2e2f0", lineHeight: "1.65", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box", outline: "none" },
  postTextStatic: { fontSize: "14px", color: "#c0c0d8", lineHeight: "1.65", margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" },
  emptyState: { textAlign: "center", padding: "3rem 1rem", color: "#4a4a68" },
  /* generated image */
  genImg: { width: "100%", borderRadius: "10px", marginTop: "10px", border: "1px solid #1e1e32" },
  /* schedule */
  scheduleFlex: { display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "flex-end" },
  /* export */
  exportRow: { display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "1.5rem" },
  exportBtn: { background: "#1a1a2e", border: "1px solid #2a2a48", borderRadius: "10px", padding: "10px 18px", fontSize: "13px", fontWeight: "600", color: "#a78bfa", cursor: "pointer", transition: "background 0.15s" },
  /* toast */
  toast: { position: "fixed", bottom: "2rem", right: "2rem", background: "#0f2a1a", border: "1px solid #166534", borderRadius: "10px", padding: "12px 18px", fontSize: "13px", color: "#4ade80", fontWeight: "600", zIndex: 999 },
  errMsg: { fontSize: "13px", color: "#f87171", margin: "0 0 10px" },
  dot: { width: "7px", height: "7px", background: "rgba(255,255,255,0.7)", borderRadius: "50%", display: "inline-block", animation: "bounce 1.2s ease-in-out infinite" },
  /* history tab */
  historyGrid: { display: "flex", flexDirection: "column", gap: "14px" },
  /* analytics */
  analyticsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "14px", marginBottom: "2rem" },
  statCard: { background: "#10101c", border: "1px solid #1e1e32", borderRadius: "14px", padding: "1.25rem" },
  statNum: { fontSize: "32px", fontWeight: "700", color: "#a78bfa", margin: "0 0 4px", letterSpacing: "-1px" },
  statLabel: { fontSize: "13px", color: "#5a5a78", margin: 0 },
  /* templates */
  templateGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "12px" },
  templateCard: { background: "#10101c", border: "1px solid #1e1e32", borderRadius: "12px", padding: "1rem", cursor: "pointer", transition: "border-color 0.15s" },
  templateName: { fontSize: "14px", fontWeight: "600", color: "#e2e2f0", margin: "0 0 4px" },
  templateDesc: { fontSize: "12px", color: "#5a5a78", margin: 0 },
  /* calendar */
  calGrid: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" },
  calDay: { background: "#10101c", border: "1px solid #1e1e32", borderRadius: "8px", minHeight: "72px", padding: "6px", fontSize: "12px", color: "#7070a0" },
  calDayHead: { fontSize: "11px", fontWeight: "700", color: "#4a4a68", textAlign: "center", padding: "6px 0", letterSpacing: "0.8px", textTransform: "uppercase" },
  calEvent: { background: "#1a1228", border: "1px solid #6d28d9", borderRadius: "4px", padding: "2px 5px", fontSize: "10px", color: "#a78bfa", marginTop: "3px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
};

/* ─────────────────────────── AI HELPERS ─────────────────────────── */
async function callAI(systemPrompt, userPrompt, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000); // 30s timeout
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${API_KEY}`, "HTTP-Referer": "https://aura-ai.app", "X-Title": "Aura AI" },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1200,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
        }),
      });
      clearTimeout(timeout);
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `HTTP ${res.status} — please try again`);
      }
      const data = await res.json();
      if (data.error) throw new Error(data.error.message || "API error");
      const content = data.choices?.[0]?.message?.content || "";
      if (!content) throw new Error("Empty response from AI — please retry");
      return content;
    } catch (e) {
      clearTimeout(timeout);
      if (e.name === "AbortError") {
        if (attempt < retries) continue; // retry on timeout
        throw new Error("Request timed out after 30s. Check your internet connection and try again.");
      }
      if (attempt < retries && (e.message.includes("fetch") || e.message.includes("network"))) continue;
      throw e;
    }
  }
}

async function generatePost({ brandDetails, topic, platform, tone, contentType }) {
  const system = `You are an expert social media content strategist. Generate highly engaging ${platform} content. Be creative, platform-native, and optimized for engagement. Follow platform-specific best practices strictly.`;
  const user = `Brand/Business Details: ${brandDetails || "A modern tech startup"}
Topic/Prompt: ${topic}
Platform: ${platform}
Tone: ${tone}
Content Type: ${contentType}

Generate a complete ${contentType} for ${platform}. Include relevant emojis, hashtags (5-10), and a clear CTA. Format appropriately for ${platform}.`;
  return callAI(system, user);
}

async function generateHashtags({ topic, platform, tone }) {
  const system = "You are a hashtag research expert. Generate highly relevant, trending hashtags.";
  const user = `Generate 15 highly relevant hashtags for a ${platform} post about: "${topic}". Tone: ${tone}. Mix of popular and niche hashtags. Return only hashtags separated by spaces.`;
  return callAI(system, user);
}

async function generateCampaignIdea({ brandDetails, platform, tone }) {
  const system = "You are a creative marketing campaign strategist.";
  const user = `Create a complete social media campaign idea for: ${brandDetails}. Platform: ${platform}. Tone: ${tone}. Include: Campaign Name, Objective, Content Pillars (3), Posting Frequency, Key Messages, KPIs to track.`;
  return callAI(system, user);
}

async function generateReelScript({ topic, niche, platform }) {
  const system = "You are a viral short-form video scriptwriter.";
  const user = `Create a viral reel/short-form video script for: "${topic}". Niche: ${niche || "general"}. Platform: ${platform}. Include: Hook (first 3 seconds), Main Script (with scene directions), CTA, suggested background music vibe, estimated duration.`;
  return callAI(system, user);
}

/* ─────────────────────────── EXPORT HELPERS ─────────────────────── */
function exportMarkdown(posts) {
  let md = "# AI Generated Social Media Content\n\n";
  posts.forEach((p, i) => {
    md += `## Post ${i + 1} — ${p.platform} | ${p.tone} | ${p.contentType}\n`;
    md += `_Generated: ${new Date(p.createdAt).toLocaleString()}_\n\n`;
    md += `${p.content}\n\n---\n\n`;
  });
  const blob = new Blob([md], { type: "text/markdown" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "aura-content.md"; a.click();
}

function exportJSON(posts) {
  const blob = new Blob([JSON.stringify(posts, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "aura-content.json"; a.click();
}

async function exportPDF(posts) {
  let html = `<html><head><style>
    body{font-family:sans-serif;max-width:800px;margin:40px auto;color:#111}
    h1{color:#6d28d9} h2{color:#333;border-bottom:1px solid #ddd;padding-bottom:6px}
    .meta{color:#888;font-size:13px} .content{white-space:pre-wrap;background:#f5f5f5;padding:16px;border-radius:8px;margin:12px 0}
    .badge{display:inline-block;background:#ede9fe;color:#6d28d9;padding:3px 10px;border-radius:20px;font-size:12px;margin-bottom:8px}
  </style></head><body>
  <h1>🚀 Aura AI — Generated Content</h1>`;
  posts.forEach((p, i) => {
    html += `<h2>Post ${i + 1}</h2>
    <span class="badge">${p.platform}</span> <span class="badge">${p.tone}</span> <span class="badge">${p.contentType}</span>
    <div class="meta">Generated: ${new Date(p.createdAt).toLocaleString()}</div>
    <div class="content">${p.content.replace(/</g,"&lt;")}</div>`;
  });
  html += `</body></html>`;
  const blob = new Blob([html], { type: "text/html" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "aura-content.html"; a.click();
}

/* ─────────────────────────── PROMPT TEMPLATES ─────────────────────── */
const TEMPLATES = [
  { name: "Product Launch", desc: "Announce a new product or feature", prompt: "We just launched [Product Name] — a [brief description]. Key benefit: [main benefit].", platform: "LinkedIn", tone: "Professional", contentType: "LinkedIn Post" },
  { name: "Behind the Scenes", desc: "Show your team/process", prompt: "Take a behind-the-scenes look at how our team [activity/process].", platform: "Instagram", tone: "Casual", contentType: "Caption" },
  { name: "Customer Win", desc: "Celebrate a customer success", prompt: "Our customer [Company/Name] achieved [result] using our product in just [timeframe].", platform: "LinkedIn", tone: "Inspirational", contentType: "LinkedIn Post" },
  { name: "Viral Hook", desc: "Engagement-driven opener", prompt: "Most people don't know that [surprising fact about your industry].", platform: "Twitter/X", tone: "Witty", contentType: "Twitter/X Thread" },
  { name: "Flash Sale", desc: "Limited-time promotional post", prompt: "We're running a [X]% off sale on [product/service] for the next [duration]. Don't miss it!", platform: "Instagram", tone: "Promotional", contentType: "Short Marketing Copy" },
  { name: "Educational Tip", desc: "Teach your audience something", prompt: "Here are [X] things most people get wrong about [topic in your industry].", platform: "LinkedIn", tone: "Educational", contentType: "Carousel Text" },
];

/* ─────────────────────────── CALENDAR HELPERS ─────────────────────── */
function getDaysInMonth(year, month) { return new Date(year, month + 1, 0).getDate(); }
function getFirstDay(year, month) { return new Date(year, month, 1).getDay(); }

/* ─────────────────────────── MAIN APP ─────────────────────────── */
export default function App() {
  // Auth
  const [view, setView] = useState("auth");
  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  // Nav
  const [tab, setTab] = useState("generate");
  // Workspaces
  const [workspaces, setWorkspaces] = useState([
    { id: 1, name: "Brand Awareness", posts: 3 },
    { id: 2, name: "Product Launch", posts: 1 },
  ]);
  const [newWs, setNewWs] = useState("");
  const [activeWs, setActiveWs] = useState(1);
  // Generator form
  const [brandDetails, setBrandDetails] = useState("");
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("Professional");
  const [contentType, setContentType] = useState("Caption");
  const [genMode, setGenMode] = useState("post"); // post | hashtags | campaign | reel
  const [reelNiche, setReelNiche] = useState("");
  // Generation state
  const [loading, setLoading] = useState(false);
  const [genError, setGenError] = useState("");
  const [currentPosts, setCurrentPosts] = useState([]); // currently generated
  // History
  const [history, setHistory] = useState([
    { id: 1, platform: "Instagram", tone: "Casual", contentType: "Caption", content: "✨ Behind every great product is a team that genuinely cares. We've been heads-down building something special for you — and it's almost ready.\n\nDrop a 🔥 if you want early access!\n\n#BehindTheScenes #StartupLife #ComingSoon #Innovation #ProductLaunch", createdAt: Date.now() - 86400000, wsId: 1 },
    { id: 2, platform: "LinkedIn", tone: "Professional", contentType: "LinkedIn Post", content: "🚀 Excited to share that our team hit 10,000 users this month!\n\nIt's been an incredible journey — from a scrappy idea to a product that real people rely on every day.\n\nKey lessons learned:\n1. Listen to your users obsessively\n2. Ship fast, iterate faster\n3. Culture compounds like interest\n\nThank you to everyone who believed in us from day one. The best is yet to come.\n\n#Startup #Milestone #Growth #TeamWork #B2B", createdAt: Date.now() - 172800000, wsId: 1 },
    { id: 3, platform: "Twitter/X", tone: "Witty", contentType: "Twitter/X Thread", content: "Hot take: Most SaaS products have too many features and not enough soul. 🧵\n\n1/ Users don't want features. They want outcomes. Big difference.\n\n2/ The best products solve one thing really, really well before trying to solve everything.\n\n3/ Stop building what your competitors have. Start building what your users dream about.\n\n#ProductBuilding #StartupAdvice #SaaS #BuildInPublic", createdAt: Date.now() - 259200000, wsId: 2 },
  ]);
  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  // Copy state
  const [copiedId, setCopiedId] = useState(null);
  // Toast
  const [toast, setToast] = useState("");
  // Schedule
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [scheduledPosts, setScheduledPosts] = useState([
    { id: 1, content: "Product launch post", date: "2026-05-20", time: "09:00", platform: "Instagram" },
    { id: 2, content: "Weekly tip thread", date: "2026-05-22", time: "11:00", platform: "Twitter/X" },
  ]);
  // Calendar
  const now = new Date();
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());
  // Generated image placeholder
  const [generatedImage, setGeneratedImage] = useState(null);
  const [imgLoading, setImgLoading] = useState(false);

  // Inject CSS
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
      * { box-sizing: border-box; }
      body { margin: 0; }
      @keyframes bounce { 0%,80%,100%{transform:scale(0);opacity:0.4} 40%{transform:scale(1);opacity:1} }
      @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      input:focus,textarea:focus,select:focus { border-color: #7c3aed !important; }
      input::placeholder,textarea::placeholder { color: #2a2a40; }
      button:active { transform: scale(0.97); }
      ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: #2a2a48; border-radius: 4px; }
      select option { background: #10101c; }
    `;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(""), 2500); }

  /* ── AUTH ── */
  function handleAuth() {
    if (!email || !password) { setAuthError("Please fill in all fields."); return; }
    if (password.length < 6) { setAuthError("Password must be at least 6 characters."); return; }
    setAuthError(""); setView("dashboard");
  }
  function handleLogout() { setView("auth"); setEmail(""); setPassword(""); setCurrentPosts([]); }

  /* ── WORKSPACES ── */
  function handleCreateWs() {
    if (!newWs.trim()) return;
    const ws = { id: Date.now(), name: newWs.trim(), posts: 0 };
    setWorkspaces(p => [...p, ws]); setNewWs(""); setActiveWs(ws.id);
  }
  function deleteWs(id) { setWorkspaces(p => p.filter(w => w.id !== id)); if (activeWs === id) setActiveWs(null); }

  /* ── GENERATE ── */
  async function handleGenerate() {
    if (!prompt.trim()) { setGenError("Please enter a topic or prompt."); return; }
    setGenError(""); setLoading(true); setCurrentPosts([]); setGeneratedImage(null);
    try {
      let content = "";
      if (genMode === "hashtags") content = await generateHashtags({ topic: prompt, platform, tone });
      else if (genMode === "campaign") content = await generateCampaignIdea({ brandDetails, platform, tone });
      else if (genMode === "reel") content = await generateReelScript({ topic: prompt, niche: reelNiche, platform });
      else content = await generatePost({ brandDetails, topic: prompt, platform, tone, contentType });

      const newPost = { id: Date.now(), platform, tone, contentType: genMode === "campaign" ? "Campaign Idea" : genMode === "reel" ? "Reel Script" : genMode === "hashtags" ? "Hashtag Set" : contentType, content, createdAt: Date.now(), wsId: activeWs };
      setCurrentPosts([newPost]);
      setHistory(prev => [newPost, ...prev]);
      setWorkspaces(prev => prev.map(w => w.id === activeWs ? { ...w, posts: w.posts + 1 } : w));
    } catch (e) {
      setGenError("Generation failed: " + e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGenImage() {
    setImgLoading(true);
    try {
      // Generate a detailed image prompt using AI, then use placeholder since image gen isn't available on this API
      const imgPrompt = await callAI(
        "You are an image prompt engineer. Create a detailed, vivid image generation prompt.",
        `Create a social media image prompt for: "${prompt}" on ${platform}. Make it visually striking and platform-appropriate.`
      );
      // Show the AI-generated prompt as a styled placeholder
      setGeneratedImage({ prompt: imgPrompt });
      showToast("Image prompt generated!");
    } catch (e) {
      setGenError("Image generation failed: " + e.message);
    } finally {
      setImgLoading(false);
    }
  }

  /* ── COPY ── */
  function handleCopy(text, id) {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id); showToast("Copied to clipboard!");
      setTimeout(() => setCopiedId(null), 2000);
    });
  }

  /* ── EDIT ── */
  function startEdit(p) { setEditingId(p.id); setEditText(p.content); }
  function saveEdit(id) {
    const update = p => p.id === id ? { ...p, content: editText } : p;
    setHistory(prev => prev.map(update));
    setCurrentPosts(prev => prev.map(update));
    setEditingId(null); showToast("Post updated!");
  }

  /* ── DELETE ── */
  function deletePost(id) {
    setHistory(prev => prev.filter(p => p.id !== id));
    setCurrentPosts(prev => prev.filter(p => p.id !== id));
    showToast("Post deleted.");
  }

  /* ── REGEN ── */
  async function regenPost(p) {
    setLoading(true);
    try {
      const content = await generatePost({ brandDetails, topic: prompt || p.content.substring(0, 80), platform: p.platform, tone: p.tone, contentType: p.contentType });
      const updated = { ...p, content, createdAt: Date.now() };
      const update = prev => prev.map(x => x.id === p.id ? updated : x);
      setHistory(update); setCurrentPosts(update);
      showToast("Post regenerated!");
    } catch (e) { setGenError(e.message); }
    finally { setLoading(false); }
  }

  /* ── SCHEDULE ── */
  function handleSchedule() {
    if (!scheduleDate || !scheduleTime) { alert("Please pick both date and time."); return; }
    const sel = currentPosts[0];
    const entry = { id: Date.now(), content: sel ? sel.content.substring(0, 60) + "…" : "New post", date: scheduleDate, time: scheduleTime, platform: sel ? sel.platform : platform };
    setScheduledPosts(prev => [...prev, entry]);
    showToast(`Post scheduled for ${scheduleDate} at ${scheduleTime}!`);
  }

  /* ── TEMPLATE SELECT ── */
  function applyTemplate(t) {
    setPrompt(t.prompt); setPlatform(t.platform); setTone(t.tone); setContentType(t.contentType); setTab("generate");
    showToast("Template applied!");
  }

  /* ── FILTERED HISTORY ── */
  const filteredHistory = activeWs ? history.filter(p => p.wsId === activeWs) : history;

  /* ── ANALYTICS ── */
  const platformCounts = PLATFORMS.reduce((acc, p) => { acc[p] = history.filter(h => h.platform === p).length; return acc; }, {});
  const toneCounts = TONES.reduce((acc, t) => { acc[t] = history.filter(h => h.tone === t).length; return acc; }, {});

  /* ── CALENDAR ── */
  const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDay(calYear, calMonth);
  const calCells = [];
  for (let i = 0; i < firstDay; i++) calCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) calCells.push(d);

  /* ── POST CARD ── */
  function PostCard({ p, showRegen = false }) {
    const colors = PLATFORM_COLORS[p.platform] || { bg: "#1a1a2e", color: "#a78bfa", border: "#4a3a8a" };
    const isEditing = editingId === p.id;
    return (
      <div style={{ ...S.postCard, borderColor: copiedId === p.id ? "#4ade80" : "#1e1e32", animation: "fadeIn 0.3s ease" }}>
        <div style={S.postHeader}>
          <span style={{ ...S.platformBadge, background: colors.bg, color: colors.color, border: `1px solid ${colors.border}` }}>{p.platform} · {p.contentType}</span>
          <div style={S.postActions}>
            {isEditing ? (
              <>
                <button style={{ ...S.actionBtn, color: "#4ade80", borderColor: "#166534" }} onClick={() => saveEdit(p.id)}>✓ Save</button>
                <button style={S.actionBtn} onClick={() => setEditingId(null)}>✕</button>
              </>
            ) : (
              <>
                <button style={{ ...S.actionBtn, color: copiedId === p.id ? "#4ade80" : undefined }} onClick={() => handleCopy(p.content, p.id)}>{copiedId === p.id ? "✓ Copied" : "⎘ Copy"}</button>
                <button style={S.actionBtn} onClick={() => startEdit(p)}>✎ Edit</button>
                {showRegen && <button style={S.actionBtn} onClick={() => regenPost(p)}>↺ Regen</button>}
                <button style={{ ...S.actionBtn, color: "#f87171", borderColor: "#3a1a1a" }} onClick={() => deletePost(p.id)}>✕</button>
              </>
            )}
          </div>
        </div>
        {isEditing ? (
          <textarea style={{ ...S.postTextArea, minHeight: "120px" }} value={editText} onChange={e => setEditText(e.target.value)} autoFocus />
        ) : (
          <p style={S.postTextStatic}>{p.content}</p>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
          <span style={{ fontSize: "11px", color: "#3a3a58" }}>{p.tone}</span>
          <span style={{ fontSize: "11px", color: "#3a3a58" }}>{new Date(p.createdAt).toLocaleString()}</span>
        </div>
      </div>
    );
  }

  /* ═══════════════════════════════════════════ AUTH SCREEN ═══════════════════════════════════════════ */
  if (view === "auth") return (
    <div style={S.root}>
      <div style={S.authWrap}>
        <div style={S.authCard}>
          <div style={S.logo}>
            <div style={S.logoIcon}>✦</div>
            <span style={S.logoText}>Aura AI</span>
          </div>
          <h1 style={S.authTitle}>{authMode === "login" ? "Welcome back" : "Create account"}</h1>
          <p style={S.authSub}>{authMode === "login" ? "Sign in to your workspace" : "Start generating content in seconds"}</p>
          <div style={S.inputGroup}>
            <label style={S.label}>Email address</label>
            <input style={S.input} type="email" placeholder="you@company.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handleAuth()} />
          </div>
          <div style={S.inputGroup}>
            <label style={S.label}>Password</label>
            <input style={S.input} type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && handleAuth()} />
          </div>
          {authError && <p style={{ ...S.errMsg, marginBottom: "1rem" }}>{authError}</p>}
          <button style={S.btnPrimary} onClick={handleAuth}>{authMode === "login" ? "Sign in →" : "Create account →"}</button>
          <div style={S.divider} />
          <button style={S.btnSecondary} onClick={() => { setAuthMode(m => m === "login" ? "signup" : "login"); setAuthError(""); }}>
            {authMode === "login" ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </div>
  );

  /* ═══════════════════════════════════════════ DASHBOARD ═══════════════════════════════════════════ */
  const TABS = [
    { id: "generate", label: "✦ Generate" },
    { id: "history", label: "⊟ History" },
    { id: "schedule", label: "🗓 Schedule" },
    { id: "calendar", label: "📅 Calendar" },
    { id: "templates", label: "⊞ Templates" },
    { id: "analytics", label: "📊 Analytics" },
  ];

  return (
    <div style={S.root}>
      {/* NAV */}
      <nav style={S.nav}>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ ...S.logoIcon, width: "30px", height: "30px", fontSize: "14px" }}>✦</div>
            <span style={{ ...S.logoText, fontSize: "15px" }}>Aura AI</span>
          </div>
          <div style={S.navTabs}>
            {TABS.map(t => (
              <button key={t.id} style={{ ...S.navTab, ...(tab === t.id ? S.navTabActive : {}) }} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={S.userChip}>{email}</span>
          <button style={S.btnLogout} onClick={handleLogout}>Sign out</button>
        </div>
      </nav>

      <main style={S.main}>

        {/* ── WORKSPACES (always visible) ── */}
        <p style={S.sectionTitle}>Workspaces</p>
        <div style={S.wsRow}>
          <input style={S.wsInput} placeholder="New workspace name…" value={newWs} onChange={e => setNewWs(e.target.value)} onKeyDown={e => e.key === "Enter" && handleCreateWs()} />
          <button style={S.btnCreate} onClick={handleCreateWs}>+ Create</button>
        </div>
        <div style={S.wsGrid}>
          {workspaces.map(ws => (
            <div key={ws.id} style={{ ...S.wsCard, ...(activeWs === ws.id ? S.wsCardActive : {}) }} onClick={() => setActiveWs(ws.id)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={S.wsIcon}>{getEmoji(ws.name)}</div>
                <button style={{ ...S.actionBtn, fontSize: "11px", padding: "2px 6px" }} onClick={e => { e.stopPropagation(); deleteWs(ws.id); }}>✕</button>
              </div>
              <p style={S.wsName}>{ws.name}</p>
              <p style={S.wsMeta}>{ws.posts} posts · Active</p>
            </div>
          ))}
        </div>

        {/* ══════════════════ GENERATE TAB ══════════════════ */}
        {tab === "generate" && (
          <>
            <p style={S.sectionTitle}>AI Content Generator</p>
            <div style={S.twoCol}>
              {/* LEFT: Form */}
              <div style={S.card}>
                <h2 style={S.cardTitle}><span>✦</span> Generate Content</h2>

                {/* Gen mode tabs */}
                <div style={{ display: "flex", gap: "6px", marginBottom: "16px", flexWrap: "wrap" }}>
                  {[["post","Post"],["hashtags","Hashtags"],["campaign","Campaign"],["reel","Reel Script"]].map(([id, label]) => (
                    <button key={id} onClick={() => setGenMode(id)} style={{ background: genMode === id ? "#1a1228" : "transparent", border: `1px solid ${genMode === id ? "#7c3aed" : "#1e1e32"}`, borderRadius: "8px", padding: "6px 12px", fontSize: "12px", fontWeight: "600", color: genMode === id ? "#a78bfa" : "#4a4a68", cursor: "pointer" }}>{label}</button>
                  ))}
                </div>

                <label style={S.label}>Brand / Business Details</label>
                <input style={{ ...S.input, marginBottom: "12px" }} placeholder="e.g. A SaaS startup for remote teams…" value={brandDetails} onChange={e => setBrandDetails(e.target.value)} />

                <label style={S.label}>{genMode === "reel" ? "Reel Topic" : genMode === "campaign" ? "Campaign Goal" : genMode === "hashtags" ? "Topic for Hashtags" : "What to post about"}</label>
                <textarea style={S.textarea} placeholder={genMode === "reel" ? "e.g. 5 productivity hacks for remote workers" : "e.g. We just launched a new feature that…"} value={prompt} onChange={e => setPrompt(e.target.value)} />

                {genMode === "reel" && (
                  <>
                    <label style={S.label}>Niche / Category</label>
                    <input style={{ ...S.input, marginBottom: "12px" }} placeholder="e.g. Productivity, Tech, Fitness…" value={reelNiche} onChange={e => setReelNiche(e.target.value)} />
                  </>
                )}

                <label style={S.label}>Platform</label>
                <select style={S.select} value={platform} onChange={e => setPlatform(e.target.value)}>
                  {PLATFORMS.map(p => <option key={p}>{p}</option>)}
                </select>

                <label style={S.label}>Tone / Style</label>
                <select style={S.select} value={tone} onChange={e => setTone(e.target.value)}>
                  {TONES.map(t => <option key={t}>{t}</option>)}
                </select>

                {genMode === "post" && (
                  <>
                    <label style={S.label}>Content Type</label>
                    <select style={S.select} value={contentType} onChange={e => setContentType(e.target.value)}>
                      {CONTENT_TYPES.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </>
                )}

                {genError && <p style={S.errMsg}>{genError}</p>}

                <button style={{ ...S.btnGenerate, opacity: loading ? 0.7 : 1 }} onClick={handleGenerate} disabled={loading}>
                  {loading ? (<><span style={{ ...S.dot, animationDelay: "0s" }} /><span style={{ ...S.dot, animationDelay: "0.2s" }} /><span style={{ ...S.dot, animationDelay: "0.4s" }} /></>) : "✦ Generate Content"}
                </button>

                <button style={{ ...S.btnImgGen, opacity: imgLoading ? 0.7 : 1 }} onClick={handleGenImage} disabled={imgLoading}>
                  {imgLoading ? "Generating image prompt…" : "🖼 Generate Image Prompt"}
                </button>

                {generatedImage && (
                  <div style={{ marginTop: "12px", background: "#080810", border: "1px solid #1e1e32", borderRadius: "10px", padding: "14px" }}>
                    <p style={{ fontSize: "11px", fontWeight: "700", color: "#4a4a68", textTransform: "uppercase", letterSpacing: "0.8px", margin: "0 0 8px" }}>AI Image Prompt</p>
                    <p style={{ fontSize: "13px", color: "#a78bfa", lineHeight: "1.6", margin: 0 }}>{generatedImage.prompt}</p>
                  </div>
                )}
              </div>

              {/* RIGHT: Output */}
              <div>
                {currentPosts.length === 0 && !loading ? (
                  <div style={{ ...S.card, ...S.emptyState }}>
                    <div style={{ fontSize: "32px", marginBottom: "12px", opacity: 0.4 }}>✦</div>
                    <p style={{ fontSize: "15px", fontWeight: "600", color: "#3a3a58", marginBottom: "6px" }}>No posts yet</p>
                    <p style={{ fontSize: "14px", color: "#3a3a58", margin: 0 }}>Fill in the form and hit Generate.</p>
                  </div>
                ) : loading ? (
                  <div style={{ ...S.card, ...S.emptyState }}>
                    <div style={{ display: "flex", gap: "6px", justifyContent: "center", marginBottom: "12px" }}>
                      {[0, 0.2, 0.4].map((d, i) => <span key={i} style={{ ...S.dot, animationDelay: `${d}s` }} />)}
                    </div>
                    <p style={{ fontSize: "14px", color: "#5a5a78" }}>Generating your content…</p>
                  </div>
                ) : (
                  <div style={S.postsPanel}>
                    {currentPosts.map(p => <PostCard key={p.id} p={p} showRegen />)}

                    {/* Export buttons */}
                    <div style={{ ...S.card, paddingTop: "1.25rem", paddingBottom: "1.25rem" }}>
                      <p style={{ ...S.sectionTitle, margin: "0 0 12px" }}>Export Generated Content</p>
                      <div style={S.exportRow}>
                        <button style={S.exportBtn} onClick={() => exportMarkdown(currentPosts)}>⬇ Markdown</button>
                        <button style={S.exportBtn} onClick={() => exportJSON(currentPosts)}>⬇ JSON</button>
                        <button style={S.exportBtn} onClick={() => exportPDF(currentPosts)}>⬇ PDF/HTML</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* ══════════════════ HISTORY TAB ══════════════════ */}
        {tab === "history" && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <p style={{ ...S.sectionTitle, margin: 0 }}>Generated History {activeWs ? `— ${workspaces.find(w => w.id === activeWs)?.name}` : ""}</p>
              <div style={{ display: "flex", gap: "8px" }}>
                <button style={S.exportBtn} onClick={() => exportMarkdown(filteredHistory)}>⬇ Export MD</button>
                <button style={S.exportBtn} onClick={() => exportJSON(filteredHistory)}>⬇ Export JSON</button>
                <button style={S.exportBtn} onClick={() => exportPDF(filteredHistory)}>⬇ Export PDF</button>
              </div>
            </div>
            {filteredHistory.length === 0 ? (
              <div style={{ ...S.card, ...S.emptyState }}>
                <p style={{ fontSize: "14px", color: "#3a3a58" }}>No posts in this workspace yet. Generate some content!</p>
              </div>
            ) : (
              <div style={S.historyGrid}>
                {filteredHistory.map(p => <PostCard key={p.id} p={p} showRegen={false} />)}
              </div>
            )}
          </>
        )}

        {/* ══════════════════ SCHEDULE TAB ══════════════════ */}
        {tab === "schedule" && (
          <>
            <p style={S.sectionTitle}>Schedule Posts</p>
            <div style={S.card}>
              <h2 style={S.cardTitle}>🗓 Pick a date & time</h2>
              <div style={S.scheduleFlex}>
                <div style={{ flex: 1, minWidth: "160px" }}>
                  <label style={S.label}>Date</label>
                  <input type="date" style={{ ...S.input, display: "block" }} value={scheduleDate} onChange={e => setScheduleDate(e.target.value)} />
                </div>
                <div style={{ flex: 1, minWidth: "140px" }}>
                  <label style={S.label}>Time</label>
                  <input type="time" style={{ ...S.input, display: "block" }} value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} />
                </div>
                <div style={{ flex: 1, minWidth: "140px" }}>
                  <label style={S.label}>Platform</label>
                  <select style={{ ...S.select, marginBottom: 0 }} value={platform} onChange={e => setPlatform(e.target.value)}>
                    {PLATFORMS.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <button style={{ ...S.btnCreate, height: "44px", alignSelf: "flex-end" }} onClick={handleSchedule}>Schedule</button>
              </div>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <p style={S.sectionTitle}>Scheduled Posts</p>
              {scheduledPosts.length === 0 ? (
                <div style={{ ...S.card, ...S.emptyState }}><p style={{ fontSize: "14px", color: "#3a3a58" }}>No scheduled posts yet.</p></div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {scheduledPosts.map(sp => {
                    const colors = PLATFORM_COLORS[sp.platform] || { bg: "#1a1a2e", color: "#a78bfa", border: "#4a3a8a" };
                    return (
                      <div key={sp.id} style={{ ...S.card, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem 1.25rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span style={{ ...S.platformBadge, background: colors.bg, color: colors.color, border: `1px solid ${colors.border}` }}>{sp.platform}</span>
                          <span style={{ fontSize: "14px", color: "#c0c0d8" }}>{sp.content}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span style={{ fontSize: "13px", color: "#5a5a78" }}>{sp.date} · {sp.time}</span>
                          <button style={{ ...S.actionBtn, color: "#f87171", borderColor: "#3a1a1a" }} onClick={() => setScheduledPosts(prev => prev.filter(s => s.id !== sp.id))}>✕</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}

        {/* ══════════════════ CALENDAR TAB ══════════════════ */}
        {tab === "calendar" && (
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <p style={{ ...S.sectionTitle, margin: 0 }}>Content Calendar</p>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <button style={S.actionBtn} onClick={() => { if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); } else setCalMonth(m => m - 1); }}>‹</button>
                <span style={{ fontSize: "14px", fontWeight: "600", color: "#e2e2f0", minWidth: "140px", textAlign: "center" }}>{MONTH_NAMES[calMonth]} {calYear}</span>
                <button style={S.actionBtn} onClick={() => { if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); } else setCalMonth(m => m + 1); }}>›</button>
              </div>
            </div>
            <div style={S.calGrid}>
              {DAY_NAMES.map(d => <div key={d} style={S.calDayHead}>{d}</div>)}
              {calCells.map((day, i) => {
                const dateStr = day ? `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` : null;
                const dayScheduled = scheduledPosts.filter(s => s.date === dateStr);
                return (
                  <div key={i} style={{ ...S.calDay, background: day ? "#10101c" : "transparent", border: day ? "1px solid #1e1e32" : "1px solid transparent", opacity: day ? 1 : 0 }}>
                    {day && <>
                      <span style={{ fontSize: "12px", fontWeight: day === now.getDate() && calMonth === now.getMonth() && calYear === now.getFullYear() ? "700" : "400", color: day === now.getDate() && calMonth === now.getMonth() && calYear === now.getFullYear() ? "#a78bfa" : "#5a5a78" }}>{day}</span>
                      {dayScheduled.map(s => <div key={s.id} style={S.calEvent}>{s.platform} {s.time}</div>)}
                    </>}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ══════════════════ TEMPLATES TAB ══════════════════ */}
        {tab === "templates" && (
          <>
            <p style={S.sectionTitle}>Prompt Templates</p>
            <div style={S.templateGrid}>
              {TEMPLATES.map((t, i) => (
                <div key={i} style={S.templateCard} onClick={() => applyTemplate(t)}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "#7c3aed"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e32"}>
                  <div style={{ fontSize: "20px", marginBottom: "8px" }}>{EMOJIS[i % EMOJIS.length]}</div>
                  <p style={S.templateName}>{t.name}</p>
                  <p style={S.templateDesc}>{t.desc}</p>
                  <div style={{ display: "flex", gap: "6px", marginTop: "10px", flexWrap: "wrap" }}>
                    <span style={{ ...S.platformBadge, background: "#1a1228", color: "#a78bfa", border: "1px solid #3a2a5a", fontSize: "10px" }}>{t.platform}</span>
                    <span style={{ ...S.platformBadge, background: "#1a1a28", color: "#818cf8", border: "1px solid #2a2a58", fontSize: "10px" }}>{t.tone}</span>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "2rem" }}>
              <p style={{ fontSize: "13px", color: "#4a4a68" }}>Click any template to pre-fill the generator. You can customize the prompt before generating.</p>
            </div>
          </>
        )}

        {/* ══════════════════ ANALYTICS TAB ══════════════════ */}
        {tab === "analytics" && (
          <>
            <p style={S.sectionTitle}>Analytics Dashboard</p>
            <div style={S.analyticsGrid}>
              <div style={S.statCard}>
                <p style={S.statNum}>{history.length}</p>
                <p style={S.statLabel}>Total Posts Generated</p>
              </div>
              <div style={S.statCard}>
                <p style={S.statNum}>{workspaces.length}</p>
                <p style={S.statLabel}>Active Workspaces</p>
              </div>
              <div style={S.statCard}>
                <p style={S.statNum}>{scheduledPosts.length}</p>
                <p style={S.statLabel}>Scheduled Posts</p>
              </div>
              <div style={S.statCard}>
                <p style={{ ...S.statNum, fontSize: "22px" }}>{history[0]?.platform || "—"}</p>
                <p style={S.statLabel}>Most Used Platform</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              <div style={S.card}>
                <h3 style={{ ...S.cardTitle, marginBottom: "1rem" }}>Posts by Platform</h3>
                {PLATFORMS.map(p => {
                  const count = platformCounts[p] || 0;
                  const pct = history.length ? Math.round((count / history.length) * 100) : 0;
                  const colors = PLATFORM_COLORS[p] || { color: "#a78bfa", border: "#4a3a8a" };
                  return (
                    <div key={p} style={{ marginBottom: "12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <span style={{ fontSize: "13px", color: "#c0c0d8" }}>{p}</span>
                        <span style={{ fontSize: "13px", color: "#5a5a78" }}>{count}</span>
                      </div>
                      <div style={{ height: "6px", background: "#1a1a2e", borderRadius: "3px", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: colors.color, borderRadius: "3px", transition: "width 0.5s ease" }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={S.card}>
                <h3 style={{ ...S.cardTitle, marginBottom: "1rem" }}>Posts by Tone</h3>
                {TONES.map((t, i) => {
                  const count = toneCounts[t] || 0;
                  const pct = history.length ? Math.round((count / history.length) * 100) : 0;
                  const hues = ["#a78bfa", "#38bdf8", "#4ade80", "#fb923c", "#f472b6", "#facc15"];
                  return (
                    <div key={t} style={{ marginBottom: "12px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                        <span style={{ fontSize: "13px", color: "#c0c0d8" }}>{t}</span>
                        <span style={{ fontSize: "13px", color: "#5a5a78" }}>{count}</span>
                      </div>
                      <div style={{ height: "6px", background: "#1a1a2e", borderRadius: "3px", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: hues[i], borderRadius: "3px", transition: "width 0.5s ease" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

      </main>

      {toast && <div style={S.toast}>{toast}</div>}
    </div>
  );
}