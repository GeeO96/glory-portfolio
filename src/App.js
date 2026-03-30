import { useState, useEffect } from "react";

const products = [
  {
    name: "WonderLabs",
    role: "Product Owner",
    company: "AI Marketing Suite — 4 Products",
    url: "thewonderlabs.xyz",
    color: "#FF6B35",
    tagline: "AI-powered marketing and consumer intelligence suite — Wyza (research), Lusion (creative production), Brandstation (brand experiences), and WonderAds (digital advertising). Serving 500+ enterprise clients including Kellogg's, MTN, Glovo, and Tolaram Group.",
    impact: ["Research cycles from weeks → under 1 hour (Wyza)", "Multi-modal AI: text, audio, video feedback processing", "Real-time AI interviews with adaptive follow-ups", "Brand-compliant creative outputs across 6+ markets", "40% improvement in campaign efficiency", "40,000+ data points captured in single brand activation", "500+ enterprise clients across emerging markets"],
    technical: "My deepest technical work has been on Wyza — building an NLP pipeline that processes 3 input modalities (text, audio, video). Designed the system prompt architecture for an autonomous AI interviewer with multi-turn context management, dynamic question branching, and sentiment detection from voice tone. Built evaluation frameworks using golden datasets to measure insight accuracy and generation quality. Across the suite, I defined n8n automation workflows connecting AI outputs to CRM and delivery systems via webhook triggers and API orchestration. Established prompt-tuning cycles using performance data to continuously improve AI generation quality.",
    myRole: "Full lifecycle ownership across the portfolio — product vision, MVP scoping (Wyza started text-only, then layered audio and video), user stories and acceptance criteria in Linear, sprint planning with engineering, and client demos with enterprise teams. I manage 2 Junior PMs and built the team's operating handbook from scratch (SDLC phases, standup formats, Slack structure, report templates)."
  },
  {
    name: "Tiler",
    role: "AI Product Manager",
    company: "Tiler AI",
    url: "tiler.app",
    color: "#10B981",
    tagline: "AI-powered productivity platform — scheduling agents, copilots, and automation serving 30+ countries.",
    impact: ["35% improvement in task completion", "30% LLM accuracy improvement", "30% faster engineering iteration", "Serving users across 30+ countries", "Built production website solo with Claude Code"],
    technical: "Architected AI scheduling agent with calendar API integration, conflict detection, and travel-time awareness. Tuned LLM temperature per task type (low for scheduling precision, higher for creative suggestions). Built evaluation frameworks with expectation stories as golden datasets. Defined API triggers, webhook automations, and n8n workflows connecting agents to notification infrastructure.",
    myRole: "Hands-on AI builder — shipped Tiler's production website using Claude Code. Own full product lifecycle, Mixpanel analytics (daily session monitoring, bug hunting), developer partner program, and community growth via Reddit and Discord."
  },
  {
    name: "Aimee",
    role: "Founder & Product Lead",
    company: "Independent",
    url: "Side project",
    color: "#F59E0B",
    tagline: "AI-powered financial assistant for Nigerians — bank aggregation, hidden charges detection, and smart savings.",
    impact: ["Full-stack build from scratch", "AI spending nudges and goal-based savings", "Bank aggregation via Mono (open banking)", "Hidden charges tracker across accounts", "5 goal types with automated savings logic"],
    technical: "React Native (Expo), Node.js/Express, Supabase for cloud DB and auth, Mono Connect for bank data aggregation, Anthropic Claude API for AI orchestration layer. Designed proactive nudge system: AI analyzes aggregated transaction data, detects patterns, and generates personalized financial guidance.",
    myRole: "End-to-end ownership — problem discovery, user research, system architecture, data models, API integrations, UI design, and hands-on development. Demonstrates full founder-level product and engineering fluency."
  }
];

const tools = [
  { name: "Claude Code", category: "AI Building" },
  { name: "Cursor", category: "AI Building" },
  { name: "Postman", category: "Technical" },
  { name: "n8n", category: "Automation" },
  { name: "Linear", category: "Product" },
  { name: "GitHub", category: "Engineering" },
  { name: "Mixpanel", category: "Analytics" },
  { name: "Figma", category: "Design" },
  { name: "Notion", category: "Product" },
  { name: "Jira", category: "Product" },
  { name: "Supabase", category: "Technical" },
  { name: "Anthropic API", category: "AI Building" },
];

export default function App() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hoveredTool, setHoveredTool] = useState(null);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  const p = products[activeProduct];

  return (
    <div style={{
      fontFamily: "'Instrument Serif', 'Georgia', serif",
      background: "#0A0A0A", color: "#E8E4DF", minHeight: "100vh",
      overflowX: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        ::selection { background: rgba(255,107,53,0.3); }
        
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -10%); }
          30% { transform: translate(3%, -15%); }
          50% { transform: translate(12%, 9%); }
          70% { transform: translate(9%, 4%); }
          90% { transform: translate(-1%, 7%); }
        }
        
        .grain::before {
          content: "";
          position: fixed;
          top: -50%; left: -50%;
          width: 200%; height: 200%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          animation: grain 8s steps(10) infinite;
          pointer-events: none;
          z-index: 1000;
        }

        .product-tab { 
          cursor: pointer; padding: 12px 20px; border-radius: 8px; transition: all 0.3s;
          font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
          border: 1px solid transparent; white-space: nowrap;
        }
        .product-tab:hover { border-color: rgba(255,255,255,0.15); }
        .product-tab.active { border-color: rgba(255,255,255,0.25); }

        .impact-item {
          padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.06);
          font-family: 'DM Sans', sans-serif; font-size: 14px; color: #B8B4AF;
          display: flex; align-items: flex-start; gap: 10px;
        }
        .impact-item:last-child { border-bottom: none; }

        .tool-chip {
          padding: 8px 16px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.1);
          font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #B8B4AF;
          cursor: default; transition: all 0.25s;
        }
        .tool-chip:hover { border-color: rgba(255,107,53,0.4); color: #FF6B35; background: rgba(255,107,53,0.05); }
      `}</style>

      <div className="grain" />

      {/* NAV */}
      <nav style={{
        padding: "24px 48px", display: "flex", justifyContent: "space-between", alignItems: "center",
        borderBottom: "1px solid rgba(255,255,255,0.06)", position: "sticky", top: 0,
        background: "rgba(10,10,10,0.9)", backdropFilter: "blur(20px)", zIndex: 50
      }}>
        <span style={{ fontFamily: "'Instrument Serif'", fontSize: "22px", letterSpacing: "-0.5px" }}>Glory<span style={{ color: "#FF6B35" }}>.</span></span>
        <div style={{ display: "flex", gap: "32px", fontFamily: "'DM Sans'", fontSize: "13px", fontWeight: 400, color: "#888" }}>
          <a href="#work" style={{ color: "inherit", textDecoration: "none" }}>Work</a>
          <a href="#about" style={{ color: "inherit", textDecoration: "none" }}>About</a>
          <a href="#stack" style={{ color: "inherit", textDecoration: "none" }}>Stack</a>
          <a href="mailto:odiksglory@gmail.com" style={{ color: "#FF6B35", textDecoration: "none" }}>Get in touch</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        padding: "120px 48px 80px", maxWidth: "1100px", margin: "0 auto",
        opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
      }}>
        <div style={{ fontFamily: "'DM Sans'", fontSize: "12px", fontWeight: 500, color: "#FF6B35", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "24px" }}>
          Product Manager · AI Builder · Lagos, Nigeria
        </div>
        <h1 style={{ fontSize: "clamp(42px, 5.5vw, 72px)", lineHeight: 1.05, letterSpacing: "-2px", marginBottom: "32px", maxWidth: "900px" }}>
          I build AI products<br />
          <span style={{ fontStyle: "italic", color: "#FF6B35" }}>from the inside out.</span>
        </h1>
        <p style={{ fontFamily: "'DM Sans'", fontSize: "17px", lineHeight: 1.7, color: "#888", maxWidth: "640px" }}>
          Not formally CS-trained. Deeply technical by obsession. I don't just write PRDs and wait — I architect AI systems, tune LLM parameters, test endpoints in Postman, build production websites with Claude Code, and ship full-stack prototypes. Currently owning product across a 4-product AI marketing suite and an AI scheduling platform simultaneously.
        </p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: "48px", marginTop: "56px", paddingTop: "32px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {[
            { num: "4+", label: "Years shipping AI products" },
            { num: "6", label: "Products owned across 2 companies" },
            { num: "500+", label: "Enterprise clients served" },
            { num: "30+", label: "Countries reached" },
          ].map((s, i) => (
            <div key={i} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: `all 0.6s ${0.3 + i * 0.1}s cubic-bezier(0.16,1,0.3,1)` }}>
              <div style={{ fontSize: "36px", fontWeight: 300, letterSpacing: "-1px", color: "#E8E4DF" }}>{s.num}</div>
              <div style={{ fontFamily: "'DM Sans'", fontSize: "12px", color: "#666", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT PORTFOLIO */}
      <section id="work" style={{ padding: "80px 48px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ fontFamily: "'DM Sans'", fontSize: "12px", fontWeight: 500, color: "#666", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "16px" }}>
          Product Portfolio
        </div>
        <h2 style={{ fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-1px", marginBottom: "48px" }}>
          Two companies. One side build.<br />
          <span style={{ color: "#666" }}>All running at the same time.</span>
        </h2>

        {/* Product tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "40px", overflowX: "auto", paddingBottom: "4px" }}>
          {products.map((prod, i) => (
            <div
              key={i}
              className={`product-tab ${i === activeProduct ? 'active' : ''}`}
              onClick={() => setActiveProduct(i)}
              style={{
                background: i === activeProduct ? `${prod.color}15` : "transparent",
                color: i === activeProduct ? prod.color : "#888",
                borderColor: i === activeProduct ? `${prod.color}40` : "transparent",
              }}
            >
              {prod.name}
              <span style={{ fontSize: "11px", color: "#555", marginLeft: "6px" }}>{prod.company}</span>
            </div>
          ))}
        </div>

        {/* Active product detail */}
        <div key={activeProduct} style={{ animation: "slideIn 0.4s ease-out" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                <h3 style={{ fontSize: "32px", letterSpacing: "-0.5px" }}>{p.name}</h3>
                <span style={{
                  fontFamily: "'JetBrains Mono'", fontSize: "11px", padding: "4px 10px",
                  borderRadius: "4px", background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}30`
                }}>{p.role}</span>
              </div>
              <p style={{ fontFamily: "'DM Sans'", fontSize: "16px", color: "#888", maxWidth: "560px", lineHeight: 1.6 }}>
                {p.tagline}
              </p>
            </div>
            <span style={{ fontFamily: "'JetBrains Mono'", fontSize: "12px", color: "#555" }}>{p.url}</span>
          </div>

          {/* Three columns */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", gap: "32px" }}>
            {/* Impact */}
            <div>
              <div style={{ fontFamily: "'DM Sans'", fontSize: "11px", fontWeight: 600, color: "#555", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "16px" }}>
                Impact
              </div>
              {p.impact.map((item, i) => (
                <div key={i} className="impact-item">
                  <span style={{ color: p.color, fontSize: "16px", lineHeight: 1 }}>→</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Technical depth */}
            <div>
              <div style={{ fontFamily: "'DM Sans'", fontSize: "11px", fontWeight: 600, color: "#555", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "16px" }}>
                Technical Depth
              </div>
              <p style={{
                fontFamily: "'DM Sans'", fontSize: "14px", lineHeight: 1.8, color: "#999",
                padding: "20px", background: "rgba(255,255,255,0.02)", borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.04)"
              }}>
                {p.technical}
              </p>
            </div>

            {/* My role */}
            <div>
              <div style={{ fontFamily: "'DM Sans'", fontSize: "11px", fontWeight: 600, color: "#555", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "16px" }}>
                My Role
              </div>
              <p style={{ fontFamily: "'DM Sans'", fontSize: "14px", lineHeight: 1.8, color: "#999" }}>
                {p.myRole}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW I THINK */}
      <section id="about" style={{ padding: "80px 48px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'DM Sans'", fontSize: "12px", fontWeight: 500, color: "#666", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "16px" }}>
            How I Operate
          </div>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-1px", marginBottom: "56px" }}>
            I don't stay in the strategy lane.<br />
            <span style={{ color: "#666" }}>I cross into engineering daily.</span>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {[
              {
                icon: "🤖",
                title: "AI-Native PM",
                desc: "I work with LLMs hands-on — writing system prompts, tuning temperature, evaluating model outputs against golden datasets, and building AI agent orchestration systems. Not just managing AI products — building them."
              },
              {
                icon: "⚡",
                title: "Hands-On Builder",
                desc: "I shipped Tiler's production website single-handedly using Claude Code. I prototype with React Native, Node.js, and the Anthropic API. I test endpoints in Postman and build automation workflows in n8n."
              },
              {
                icon: "📊",
                title: "Data-Obsessed",
                desc: "I live in Mixpanel — monitoring sessions daily, hunting bugs from behavioral data, tracking adoption funnels, and identifying drop-offs before they become churn. Every product decision starts with what the data shows."
              },
              {
                icon: "🏗️",
                title: "Full Lifecycle",
                desc: "From product vision to user stories to sprint planning to release management to client demos. I own the whole chain — strategy through execution — across multiple products simultaneously."
              },
              {
                icon: "👥",
                title: "Team Builder",
                desc: "I manage Junior PMs, write operating handbooks, define SDLC processes, and establish team rhythms. I've built the playbook at WonderLabs from scratch — standups, Slack structure, report templates, and all."
              },
              {
                icon: "🌍",
                title: "Global Operator",
                desc: "4+ years working with distributed teams across the US, EU, and Africa. I run client demos, manage developer partner programs, and drive adoption through Reddit, Discord, and content strategy across time zones."
              },
            ].map((card, i) => (
              <div key={i} style={{
                padding: "28px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.015)", transition: "all 0.3s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,107,53,0.2)"; e.currentTarget.style.background = "rgba(255,107,53,0.03)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.background = "rgba(255,255,255,0.015)"; }}
              >
                <div style={{ fontSize: "24px", marginBottom: "16px" }}>{card.icon}</div>
                <div style={{ fontFamily: "'DM Sans'", fontSize: "15px", fontWeight: 600, color: "#E8E4DF", marginBottom: "10px" }}>{card.title}</div>
                <p style={{ fontFamily: "'DM Sans'", fontSize: "13px", lineHeight: 1.7, color: "#777" }}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TOOLS & STACK */}
      <section id="stack" style={{ padding: "80px 48px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ fontFamily: "'DM Sans'", fontSize: "12px", fontWeight: 500, color: "#666", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "16px" }}>
            Daily Stack
          </div>
          <h2 style={{ fontSize: "clamp(28px, 3.5vw, 44px)", letterSpacing: "-1px", marginBottom: "40px" }}>
            Tools I use <span style={{ fontStyle: "italic", color: "#FF6B35" }}>every single day.</span>
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {tools.map((t, i) => (
              <div
                key={i}
                className="tool-chip"
                onMouseEnter={() => setHoveredTool(i)}
                onMouseLeave={() => setHoveredTool(null)}
                style={{
                  borderColor: hoveredTool === i ? "rgba(255,107,53,0.4)" : "rgba(255,255,255,0.1)",
                  color: hoveredTool === i ? "#FF6B35" : "#B8B4AF",
                  background: hoveredTool === i ? "rgba(255,107,53,0.05)" : "transparent",
                }}
              >
                {t.name}
                <span style={{ fontSize: "10px", color: "#555", marginLeft: "8px" }}>{t.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / FOOTER */}
      <section style={{
        padding: "100px 48px", borderTop: "1px solid rgba(255,255,255,0.06)",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(32px, 4vw, 52px)", letterSpacing: "-1px", marginBottom: "20px" }}>
            Let's build <span style={{ fontStyle: "italic", color: "#FF6B35" }}>something.</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans'", fontSize: "16px", color: "#666", lineHeight: 1.7, marginBottom: "36px" }}>
            I'm open to remote roles globally and relocation. If you need a PM who ships — not just specs — let's talk.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
            <a href="mailto:odiksglory@gmail.com" style={{
              fontFamily: "'DM Sans'", fontSize: "14px", fontWeight: 600, padding: "14px 32px",
              borderRadius: "8px", background: "#FF6B35", color: "white", textDecoration: "none",
              transition: "all 0.3s", border: "none"
            }}>odiksglory@gmail.com</a>
            <a href="https://www.linkedin.com/in/glory-odikagbue/" style={{
              fontFamily: "'DM Sans'", fontSize: "14px", fontWeight: 500, padding: "14px 32px",
              borderRadius: "8px", background: "transparent", color: "#888", textDecoration: "none",
              transition: "all 0.3s", border: "1px solid rgba(255,255,255,0.1)"
            }}>LinkedIn</a>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: "80px", fontFamily: "'DM Sans'", fontSize: "12px", color: "#444" }}>
          Glory Odikagbue · Lagos, Nigeria · Built with care (and Claude Code, obviously)
        </div>
      </section>
    </div>
  );
}
