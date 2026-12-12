 "use client";

import { FormEvent, useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Agent = { id: string; name: string; category: string };
type Message = { role: "user" | "assistant"; text: string };

const translations = {
  fa: { eyebrow: "ARCH.WORLD / AI STUDIO", title: "استودیوی هوش مصنوعی", intro: "همکار هوشمند مناسب را انتخاب کنید و گفت‌وگو را آغاز کنید.", choose: "دستیارهای تخصصی", chat: "گفت‌وگو با", placeholder: "پرسش یا شرح مسئله خود را بنویسید…", send: "ارسال", sending: "در حال پردازش…", welcome: "سلام! مسئله یا پرسش خود را مطرح کنید تا با هم بررسی کنیم.", configured: "متصل", notConfigured: "کلید هوش مصنوعی تنظیم نشده", auth: "برای استفاده از ایجنت‌ها ابتدا وارد حساب خود شوید.", failed: "پاسخ دریافت نشد. دوباره تلاش کنید.", empty: "هنوز پیامی ارسال نشده است." },
  en: { eyebrow: "ARCH.WORLD / AI STUDIO", title: "AI Studio", intro: "Choose a specialist assistant and start a conversation.", choose: "Specialist agents", chat: "Chat with", placeholder: "Write your question or describe the challenge…", send: "Send", sending: "Thinking…", welcome: "Hello! Share your question or challenge and we’ll work through it together.", configured: "Connected", notConfigured: "AI API key is not configured", auth: "Please sign in to use the agents.", failed: "No response received. Please try again.", empty: "No messages yet." },
  tr: { eyebrow: "ARCH.WORLD / AI STUDIO", title: "Yapay Zekâ Stüdyosu", intro: "Uzman asistanınızı seçin ve sohbete başlayın.", choose: "Uzman ajanlar", chat: "Sohbet:", placeholder: "Sorunuzu yazın veya konuyu açıklayın…", send: "Gönder", sending: "Düşünüyor…", welcome: "Merhaba! Sorunuzu paylaşın, birlikte inceleyelim.", configured: "Bağlı", notConfigured: "Yapay zekâ API anahtarı ayarlanmamış", auth: "Ajanları kullanmak için lütfen giriş yapın.", failed: "Yanıt alınamadı. Lütfen tekrar deneyin.", empty: "Henüz mesaj yok." },
  ar: { eyebrow: "ARCH.WORLD / AI STUDIO", title: "استوديو الذكاء الاصطناعي", intro: "اختر المساعد المتخصص وابدأ المحادثة.", choose: "الوكلاء المتخصصون", chat: "محادثة مع", placeholder: "اكتب سؤالك أو صف التحدي…", send: "إرسال", sending: "جارٍ التفكير…", welcome: "مرحبًا! اطرح سؤالك أو التحدي لنعمل عليه معًا.", configured: "متصل", notConfigured: "لم يتم إعداد مفتاح الذكاء الاصطناعي", auth: "يرجى تسجيل الدخول لاستخدام الوكلاء.", failed: "لم يتم استلام رد. حاول مرة أخرى.", empty: "لا توجد رسائل بعد." }
} as const;

const agentInfo = {
  fa: [
    ["land-intelligence", "هوش زمین", "GIS، تحلیل سایت و بستر شهری", "⌖"],
    ["architecture-urban-design", "معماری و طراحی شهری", "طراحی، برنامه‌ریزی و فضا", "◇"],
    ["competition-operations", "مدیریت مسابقات", "فراخوان، ثبت‌نام و داوری", "▤"],
    ["research-strategy", "پژوهش و راهبرد", "تحقیق، امکان‌سنجی و استراتژی", "⌕"]
  ],
  en: [
    ["land-intelligence", "Land Intelligence", "GIS, site analysis & urban context", "⌖"],
    ["architecture-urban-design", "Architecture & Urban Design", "Design, planning & spatial thinking", "◇"],
    ["competition-operations", "Competition Operations", "Briefs, submissions & jury workflows", "▤"],
    ["research-strategy", "Research & Strategy", "Research, feasibility & strategy", "⌕"]
  ],
  tr: [
    ["land-intelligence", "Arazi Zekâsı", "CBS, alan analizi ve kentsel bağlam", "⌖"],
    ["architecture-urban-design", "Mimarlık ve Kentsel Tasarım", "Tasarım, planlama ve mekân", "◇"],
    ["competition-operations", "Yarışma Yönetimi", "Şartname, başvuru ve jüri", "▤"],
    ["research-strategy", "Araştırma ve Strateji", "Araştırma, fizibilite ve strateji", "⌕"]
  ],
  ar: [
    ["land-intelligence", "ذكاء الأراضي", "نظم المعلومات وتحليل الموقع", "⌖"],
    ["architecture-urban-design", "العمارة والتصميم الحضري", "التصميم والتخطيط والفراغ", "◇"],
    ["competition-operations", "إدارة المسابقات", "الموجزات والتقديم والتحكيم", "▤"],
    ["research-strategy", "البحث والاستراتيجية", "البحث والجدوى والاستراتيجية", "⌕"]
  ]
} as const;

export default function AgentsPage() {
  const params = useParams<{ locale: string }>();
  const locale = (["fa", "en", "tr", "ar"].includes(params.locale) ? params.locale : "fa") as keyof typeof translations;
  const t = translations[locale];
  const rtl = locale === "fa" || locale === "ar";
  const [selected, setSelected] = useState("land-intelligence");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [error, setError] = useState("");
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<{id:string;title:string;updatedAt:string}[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  async function loadHistory(agentId: string) {
    setHistoryLoading(true);
    try {
      const r = await fetch(`/api/agents/conversations?agentId=${encodeURIComponent(agentId)}`, { cache: "no-store" });
      const d = await r.json().catch(() => ({}));
      if (r.ok) setConversations(d.conversations ?? []);
      else if (r.status === 401) setError(t.auth);
    } catch { setError(t.failed); }
    finally { setHistoryLoading(false); }
  }

  useEffect(() => { void loadHistory(selected); }, [selected]);

  async function openConversation(id: string) {
    if (busy) return;
    try {
      const r = await fetch(`/api/agents/conversations?conversationId=${encodeURIComponent(id)}`, { cache: "no-store" });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) { setError(r.status === 401 ? t.auth : t.failed); return; }
      setConversationId(d.conversation.id);
      setMessages((d.conversation.messages ?? []).map((m: {role:string;content:string}) => ({ role: m.role as "user"|"assistant", text: m.content })));
      setError("");
    } catch { setError(t.failed); }
  }

  function startNewConversation() {
    if (busy) return;
    setConversationId(null);
    setMessages([]);
    setInput("");
    setError("");
  }


  useEffect(() => {
    fetch("/api/agents").then(r => r.json()).then(data => setConfigured(Boolean(data.configured))).catch(() => setConfigured(false));
  }, []);



  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    setMessages(old => [...old, { role: "user", text }]);
    setInput("");
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agentId: selected, message: text, conversationId })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 401) setError(t.auth);
        else if (response.status === 503) setError(t.notConfigured);
        else setError(data.message || t.failed);
        return;
      }
      setConversationId(data.conversationId); setMessages(old => [...old, { role: "assistant", text: data.response || t.failed }]); void loadHistory(selected);
    } catch {
      setError(t.failed);
    } finally {
      setBusy(false);
    }
  }

  const current = agentInfo[locale].find(item => item[0] === selected) ?? agentInfo[locale][0];

  return (
    <main dir={rtl ? "rtl" : "ltr"} lang={locale} style={{ maxWidth: 1240, margin: "0 auto", padding: "42px 22px 76px", color: "var(--aw-text,#20242a)" }}>
      <div style={{ fontSize: 11, letterSpacing: 2, fontWeight: 800, color: "#91a500" }}>{t.eyebrow}</div>
      <h1 style={{ fontSize: "clamp(34px,5vw,58px)", letterSpacing: "-1.5px", margin: "16px 0 8px" }}>{t.title}</h1>
      <p style={{ color: "#69717c", lineHeight: 1.9, margin: "0 0 28px" }}>{t.intro}</p>
      <div style={{ display: "flex", gap: 9, alignItems: "center", marginBottom: 22, fontSize: 12, color: configured ? "#477b35" : "#8a6b22" }}>
        <span style={{ width: 8, height: 8, borderRadius: 20, background: configured ? "#5b9b42" : "#c49a38" }} />
        {configured === null ? "…" : configured ? t.configured : t.notConfigured}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,235px),1fr))", gap: 12, marginBottom: 24 }}>
        {agentInfo[locale].map(item => (
          <button key={item[0]} type="button" onClick={() => { if (selected !== item[0]) { setSelected(item[0]); setConversationId(null); setMessages([]); setError(""); } }} aria-pressed={selected === item[0]} style={{ textAlign: rtl ? "right" : "left", padding: 18, borderRadius: 13, border: selected === item[0] ? "2px solid #91a500" : "1px solid #e1e5e9", background: selected === item[0] ? "#f8faef" : "#fff", cursor: "pointer", minHeight: 112 }}>
            <span style={{ fontSize: 23, color: "#879900" }}>{item[3]}</span>
            <strong style={{ display: "block", margin: "9px 0 5px", fontSize: 15 }}>{item[1]}</strong>
            <span style={{ color: "#707985", fontSize: 12, lineHeight: 1.7 }}>{item[2]}</span>
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: 16, alignItems: "start" }}>
        <aside style={{ border: "1px solid #e1e5e9", borderRadius: 14, background: "#fff", padding: 14 }}>
          <button type="button" onClick={startNewConversation} disabled={busy} style={{ width: "100%", padding: 12, border: 0, borderRadius: 9, background: "#20242a", color: "#fff", fontWeight: 700, cursor: "pointer", marginBottom: 14 }}>{locale === "fa" ? "گفت‌وگوی جدید +" : locale === "ar" ? "محادثة جديدة +" : locale === "tr" ? "Yeni sohbet +" : "New conversation +"}</button>
          <strong style={{ display: "block", fontSize: 13, marginBottom: 10 }}>{locale === "fa" ? "گفت‌وگوهای قبلی" : locale === "ar" ? "المحادثات السابقة" : locale === "tr" ? "Önceki sohbetler" : "Previous conversations"}</strong>
          {historyLoading && <div style={{ fontSize: 12, color: "#89919a", padding: 8 }}>{locale === "fa" ? "در حال بارگذاری…" : locale === "ar" ? "جارٍ التحميل…" : locale === "tr" ? "Yükleniyor…" : "Loading…"}</div>}
          {!historyLoading && conversations.length === 0 && <div style={{ fontSize: 12, color: "#89919a", padding: 8 }}>{locale === "fa" ? "هنوز گفت‌وگویی ندارید." : locale === "ar" ? "لا توجد محادثات بعد." : locale === "tr" ? "Henüz sohbet yok." : "No conversations yet."}</div>}
          {conversations.map(c => <button key={c.id} type="button" onClick={() => void openConversation(c.id)} style={{ display: "block", width: "100%", textAlign: rtl ? "right" : "left", padding: 10, marginBottom: 6, borderRadius: 8, border: conversationId === c.id ? "1px solid #91a500" : "1px solid #edf0f2", background: conversationId === c.id ? "#f8faef" : "#fff", cursor: "pointer", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 12 }}>{c.title}</button>)}
        </aside>      <section style={{ border: "1px solid #e1e5e9", borderRadius: 16, overflow: "hidden", background: "#fff" }}>
        <header style={{ padding: "16px 20px", borderBottom: "1px solid #e8ebee", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div><span style={{ display: "block", color: "#899500", fontSize: 10, letterSpacing: 1.5, marginBottom: 5 }}>ARCH.WORLD AGENT</span><strong>{t.chat} {current[1]}</strong></div>
          <span style={{ fontSize: 11, color: "#7b838c" }}>{current[2]}</span>
        </header>
        <div aria-live="polite" style={{ minHeight: 250, maxHeight: 480, overflowY: "auto", padding: 20, background: "#fbfcfd", display: "flex", flexDirection: "column", gap: 13 }}>
          {messages.length === 0 && <div style={{ alignSelf: "flex-start", maxWidth: "85%", padding: 15, borderRadius: 12, background: "#f0f2e7", lineHeight: 1.9 }}>{t.welcome}<div style={{ color: "#7a838d", fontSize: 10, marginTop: 8 }}>{current[1]}</div></div>}
          {messages.map((message, index) => <div key={index} style={{ alignSelf: message.role === "user" ? (rtl ? "flex-start" : "flex-end") : (rtl ? "flex-end" : "flex-start"), maxWidth: "88%", padding: "12px 15px", borderRadius: 12, background: message.role === "user" ? "#20242a" : "#f0f2e7", color: message.role === "user" ? "#fff" : "#20242a", whiteSpace: "pre-wrap", lineHeight: 1.9, overflowWrap: "anywhere" }}>{message.text}</div>)}
          {busy && <div style={{ color: "#7a838d", fontSize: 13 }}>{t.sending}</div>}
        </div>
        {error && <div role="alert" style={{ padding: "10px 18px", color: "#a12620", background: "#fff1f0", fontSize: 13 }}>{error}</div>}
        <form onSubmit={sendMessage} style={{ display: "flex", gap: 10, padding: 14, borderTop: "1px solid #e8ebee" }}>
          <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} placeholder={t.placeholder} rows={2} maxLength={12000} style={{ flex: 1, resize: "vertical", minWidth: 0, padding: 12, border: "1px solid #dce1e6", borderRadius: 9, font: "inherit", lineHeight: 1.7 }} />
          <button type="submit" disabled={busy || !input.trim()} style={{ alignSelf: "stretch", minWidth: 92, border: 0, borderRadius: 9, padding: "0 18px", background: busy || !input.trim() ? "#9ba1a7" : "#20242a", color: "#fff", fontWeight: 700, cursor: busy || !input.trim() ? "not-allowed" : "pointer" }}>{busy ? "…" : t.send}</button>
        </form>
      </section></div>
      <p style={{ color: "#89919a", fontSize: 11, lineHeight: 1.8, marginTop: 14 }}>{locale === "fa" ? "پاسخ‌ها توسط مدل هوش مصنوعی تولید می‌شوند؛ اطلاعات حساس یا محرمانه را وارد نکنید و نتایج تخصصی را مستقلاً بررسی کنید." : locale === "ar" ? "تُنشأ الردود بواسطة نموذج ذكاء اصطناعي؛ لا تدخل معلومات حساسة أو سرية وتحقق من النتائج المتخصصة." : locale === "tr" ? "Yanıtlar yapay zekâ tarafından oluşturulur; hassas bilgi girmeyin ve uzmanlık gerektiren sonuçları doğrulayın." : "Responses are AI-generated. Do not enter sensitive or confidential information, and independently verify specialist outputs."}</p>
    </main>
  );
}
