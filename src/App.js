import { useState } from "react";

const LINKEDIN = "https://www.linkedin.com/in/glory-odikagbue/";
const EMAIL = "odiksglory@gmail.com";
const CV = "https://drive.google.com/file/d/1sVs-QMACtsRFOd8CNcR3XaLAM5CBTEL9/view?usp=drive_link";

const projects = [
  {
    num: "01",
    name: "Tiler",
    role: "AI Product Manager · Mar 2024 – Present",
    tagline: "Making work fit into real life",
    kind: "AI-powered scheduling and productivity | Product Management",
    intro: [
      "Tiler is an intelligent productivity platform that helps people organise their work around existing commitments, priorities and available time.",
      "The product goes beyond calendar management. It connects tasks, schedules and context to help users decide what to work on and when to do it.",
    ],
    challenge: [
      "Traditional calendars are good at displaying commitments, but they don't necessarily help people manage the work that needs to happen around them. Tasks compete for time, priorities change and schedules become unrealistic.",
      "I work across the product experience, helping shape how Tiler moves from displaying time to actively helping users organise and execute their work.",
    ],
    contributions: [
      "Drive product discovery, positioning, feature definition and roadmap priorities.",
      "Shape intelligent scheduling workflows involving fixed commitments, flexible tasks, deadlines, priorities and user constraints.",
      "Drive conversational scheduling experiences that translate natural-language requests into actionable tasks and schedule changes.",
      "Define re-optimisation experiences that help users adjust their schedules when priorities or circumstances change.",
      "Drive TileShare, a collaborative task delegation experience with dependency-aware scheduling and conflict visibility that considers recipients' existing commitments and makes shared work realistically achievable.",
      "Turn customer problems into product specifications, user journeys and functional requirements, and partner with engineering on feasibility, integrations, testing and iterative delivery.",
      "Analyse acquisition, activation and conversion funnels, user behaviour and AI feature performance to identify friction and prioritise improvements.",
      "Use Claude and Claude Code to prototype, build and deploy web features, taking product concepts directly into functional implementations.",
      "Build and operate marketing email automation workflows using Claude Code and SendGrid.",
    ],
    impact: [
      "Contributed to a 45% increase in retention within three months.",
      "30% improvement in LLM scheduling accuracy.",
      "35% improvement in task completion.",
      "40% reduction in website development time.",
      "Persona-led landing page experimentation contributed to a 40% increase in adoption within 21 days.",
      "Product used across 30+ countries.",
      "Analysed a funnel of 2,900 landing-page visits, 118 sign-ups and four users reaching the schedule-change acceptance milestone, identifying the need to investigate the gap between acquisition and meaningful product activation.",
    ],
    focus: "AI product development, product strategy, conversational interfaces, intelligent scheduling, task orchestration, product analytics, technical execution and growth experimentation.",
  },
  {
    num: "02",
    name: "WYZA",
    role: "Contract Product Owner, AI · Jan 2025 – Oct 2026",
    tagline: "Making research more accessible and actionable",
    kind: "AI-powered research platform | AI Product Ownership",
    intro: [
      "WYZA is an AI-powered research operating system designed to make research workflows more accessible, efficient and actionable for businesses.",
      "The platform combines conversational AI, campaign generation, survey workflows and research intelligence to help teams move from research questions to usable insights. It also includes the rewards and payments layer for respondents, covering KYC, rewards and withdrawals.",
    ],
    challenge: [
      "Traditional research workflows can be rigid, time-consuming and difficult to operationalise. There was an opportunity to use AI to simplify how research is initiated, conducted and translated into business decisions.",
    ],
    contributions: [
      "Managed product requirements across AI-assisted survey creation, research workflows, respondent management and campaign generation.",
      "Helped shape conversational research experiences that made it easier for users to express research objectives and interact with AI.",
      "Worked on AI campaign-generation workflows, connecting prompt-based generation, human review and campaign execution.",
      "Helped shape WYZA Poll, a research intelligence marketplace connecting businesses and researchers with respondents and research data.",
      "Defined product requirements and worked with engineering on AI interactions, integrations and implementation.",
      "Evaluated payment, verification, rewards and withdrawal workflows, including coin balances and KYC, to find operational bottlenecks and improve reliability.",
      "Improved the internal WYZA Admin portal to strengthen operational management, user visibility and internal workflows.",
      "Worked on API and webhook-driven integrations, system dependencies and workflow automation.",
      "Translated complex operational processes into specifications, user journeys, process maps, acceptance criteria and edge-case documentation.",
      "Used AI-assisted development workflows to accelerate product and administrative feature delivery.",
    ],
    impact: [
      "Payment success improved from 78% to 94%.",
      "Engineering delivery speed improved by 60%.",
      "Contributed to approximately 30% improvement in AI output quality.",
      "Introduced workflow guardrails associated with a 40% improvement in campaign efficiency.",
    ],
    focus: "AI product management, LLM applications, conversational AI, research workflows, payment infrastructure, KYC and rewards, API integrations, automation and operational efficiency.",
  },
  {
    num: "03",
    name: "Aella",
    role: "Product Manager · Lagos · Jun 2022 – Oct 2023",
    tagline: "Building lending, savings and payment products",
    kind: "FinTech, lending and payments | Product Management",
    intro: [
      "Aella is a FinTech company offering digital lending, savings, payment and financial products. I worked across lending, fixed deposits and digital event experiences.",
      "I owned Aella Events, an event ticketing and payment platform, from product definition through to launch. It supported event operations for Mainland Block Parties across Nigeria.",
    ],
    challenge: [],
    contributions: [
      "Managed the redesign and redevelopment of the lending management platform, working with engineering on requirements, system behaviour, technical dependencies and delivery priorities.",
      "Owned requirements and delivery across five credit products on the shared lending system, spanning B2C and B2B lending, including health insurance loans, housing loans and lending API offerings.",
      "Owned the full product development of Aella Events, from product definition and requirements through engineering, integrations and launch.",
      "Managed and shipped the fixed deposit product, coordinating requirements, engineering and business stakeholders.",
      "Worked with the Lead Product Manager on the mobile app revamp, which brought together up to seven financial products, including bill payments, consumer loans, fixed deposits and Safe Lock.",
      "Coordinated with third-party technology providers and engineering on integrations that improved payment workflows and supported new products.",
      "Led product marketing and customer communication automations for engagement, customer education and lifecycle messaging.",
      "Worked across engineering, finance, data, compliance, marketing and business teams to turn commercial and customer needs into delivery priorities.",
    ],
    impact: [
      "Aella Events processed up to ₦25 million in ticketing payments in its first month, supporting a successful launch and a sold-out event.",
      "Contributed to a 56% improvement in product adoption.",
      "The redeveloped lending platform powers five B2C and B2B credit products.",
    ],
    focus: "Digital lending, payments, fixed deposits, event ticketing, third-party integrations, compliance collaboration and cross-functional delivery.",
  },
  {
    num: "04",
    name: "Aimee",
    role: "Product Owner · Independent project · 2026",
    tagline: "A financial management app, built from scratch",
    kind: "AI-powered financial management app | Independent project",
    intro: [
      "Aimee is an AI-powered financial management product I'm building from scratch. I'm defining the product architecture, data models, API integrations and end-to-end workflows.",
    ],
    challenge: [],
    contributions: [],
    impact: [],
    focus: "Product architecture, data models, API integrations and end-to-end workflows across React Native, Node.js, Supabase, Mono Connect, Lovable and the Anthropic Claude API.",
  },
];

const stages = [
  ["Opportunity identification", "Understand the market, business context and customer needs to identify meaningful product opportunities."],
  ["Market and problem validation", "Use research, customer feedback, behavioural insights and available evidence to establish whether the problem is worth solving."],
  ["Product framing", "Define the problem, intended users, value proposition, product outcomes and success measures."],
  ["Solution design", "Explore possible solutions, map user journeys, define workflows and evaluate technical feasibility and trade-offs."],
  ["Build and delivery", "Translate decisions into actionable specifications, collaborate with engineering, validate implementations and use AI-assisted development to prototype and build where appropriate."],
  ["Measurement and iteration", "Evaluate performance, study user behaviour and feedback, identify gaps and improve the product based on evidence."],
];

const bring = [
  ["Product strategy and ownership", ["Product vision and roadmap development", "Opportunity identification and prioritisation", "Customer discovery and problem validation", "Product positioning and value propositions", "End-to-end product lifecycle management"]],
  ["FinTech and payments", ["Digital lending and fixed-deposit products", "Payment processing, transaction flows and reliability", "KYC, verification, rewards and withdrawals", "Third-party payment and banking integrations", "Compliance, finance and operations collaboration"]],
  ["AI and technical product development", ["LLM-powered applications and conversational AI", "AI agents and intelligent workflows", "API integrations, REST APIs and webhooks", "Automation and connected systems", "Technical specifications and system workflows", "AI-assisted prototyping and implementation"]],
  ["Product growth and performance", ["Product analytics and funnel analysis", "Activation, adoption and retention", "Growth experimentation and GTM", "User behaviour and performance evaluation", "Continuous product improvement"]],
];

const tools = ["Claude", "Claude Code", "Codex", "ChatGPT", "GitHub", "Linear", "Jira", "Notion", "Figma", "Postman", "Supabase", "n8n", "Mono Connect", "React Native", "Node.js", "Mixpanel", "Google Analytics", "Sentry", "SendGrid", "Basic SQL"];

const menu = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Approach", "#approach"],
  ["Contact", "#contact"],
];

function Project({ p }) {
  const [open, setOpen] = useState(false);
  const hasMore = p.challenge.length > 0 || p.contributions.length > 0;
  return (
    <article className="card project">
      <div className="project-top">
        <span className="num">{p.num}</span>
        <span className="kind">{p.kind}</span>
      </div>
      <h3>{p.name}</h3>
      <p className="tagline">{p.tagline}</p>
      <p className="role">{p.role}</p>
      {p.intro.map((t, i) => (
        <p className="body" key={i}>{t}</p>
      ))}

      {p.impact.length > 0 && (
        <div className="block">
          <h4>Selected impact</h4>
          <ul>
            {p.impact.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
      )}

      {open && hasMore && (
        <>
          {p.challenge.length > 0 && (
            <div className="block">
              <h4>The product challenge</h4>
              {p.challenge.map((t, i) => <p className="body" key={i}>{t}</p>)}
            </div>
          )}
          {p.contributions.length > 0 && (
            <div className="block">
              <h4>My contributions</h4>
              <ul>
                {p.contributions.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
        </>
      )}

      <div className="block">
        <h4>Areas of focus</h4>
        <p className="body">{p.focus}</p>
      </div>

      {hasMore && (
        <button className="more" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? "Show less" : "Read the full story"}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      )}
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="page">
      <style>{css}</style>

      <div className="shell">
        {/* TOP BAR */}
        <header className="topbar">
          <div className="topbar-left">
            <span className="logo-ring" aria-hidden="true" />
            <span className="logo-name">Glory</span>
            <span className="status">
              <span className="dot" aria-hidden="true" />
              Open to opportunities
            </span>
          </div>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
            {menuOpen ? "Close" : "Menu"}
          </button>
          {menuOpen && (
            <nav className="menu" aria-label="Main">
              {menu.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
              ))}
            </nav>
          )}
        </header>

        {/* HERO */}
        <section className="card hero" id="top">
          <div className="who">
            <img className="avatar" src="/glory.jpg" alt="" />
            <div>
              <div className="who-name">Glory Odikagbue</div>
              <div className="who-role">Product Manager</div>
            </div>
          </div>
          <h1>Hi, I'm Glory:<br />Product Manager</h1>
          <p className="lead">
            I work at the intersection of customer problems, business objectives and technology, helping teams identify valuable opportunities and turn them into products that work.
          </p>
          <p className="sub">AI, FinTech &amp; Technical Product Development</p>
        </section>

        {/* PHOTO */}
        <figure className="photo">
          <img src="/glory.jpg" alt="Portrait of Glory Odikagbue" />
          <figcaption>Glory Odikagbue</figcaption>
        </figure>

        {/* ABOUT */}
        <section className="card" id="about">
          <h2>About</h2>
          <p className="body big">
            I'm a technically hands-on Product Manager with 4+ years of experience across AI, FinTech and B2B SaaS. I've worked on products involving intelligent workflows, lending and payment systems, conversational AI, productivity and business automation.
          </p>
          <p className="body">
            My work spans the product lifecycle: understanding users and markets, framing problems, evaluating opportunities, defining product direction, working through technical requirements and driving delivery. I'm also hands-on with AI-assisted development, using tools such as Claude Code and Codex to prototype, implement and ship web experiences.
          </p>
          <p className="body">
            My FinTech grounding comes from Aella, where I worked across lending, fixed deposits and event ticketing payments, and I've carried that into payment, KYC and rewards workflows at WYZA. I'm particularly interested in products that simplify complex processes, improve how people work and create measurable value for businesses and their customers.
          </p>
        </section>

        {/* WORK */}
        <section id="work" className="section-head">
          <h2>Selected Work</h2>
          <p className="body">A selection of products I've helped shape, develop and improve across different problem spaces.</p>
        </section>
        {projects.map((p) => <Project key={p.num} p={p} />)}

        {/* APPROACH */}
        <section className="card" id="approach">
          <h2>How I Approach Product Management</h2>
          <p className="body big">
            I believe good product management starts with understanding the problem, not rushing towards a feature.
          </p>
          <p className="body">
            My approach is to establish where the opportunity exists, understand who experiences the problem and determine whether solving it creates meaningful value.
          </p>
          <p className="body">I generally work through six stages:</p>
          <ol className="stages">
            {stages.map(([title, desc], i) => (
              <li key={title}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* WHAT I BRING */}
        <section className="card">
          <h2>What I Bring to a Product Team</h2>
          <div className="groups">
            {bring.map(([title, items]) => (
              <div key={title} className="group">
                <h4>{title}</h4>
                <ul>
                  {items.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="group tools">
            <h4>Tools and technologies</h4>
            <div className="chips">
              {tools.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
          </div>
        </section>

        {/* PERSPECTIVE */}
        <section className="card">
          <h2>My Perspective</h2>
          <p className="body big">
            I see product management as the discipline of making good decisions about what to build, why it matters and how to deliver it.
          </p>
          <p className="body">
            I'm interested in the space between identifying an opportunity and making it real: understanding customers, navigating business and technical constraints, working with different disciplines and taking responsibility for outcomes.
          </p>
          <p className="body">
            I'm particularly interested in teams building useful technology, intelligent systems and products that make complex work simpler.
          </p>
        </section>

        {/* CONTACT */}
        <section className="card contact" id="contact">
          <h2>Let's Connect</h2>
          <p className="body big">
            I'm always interested in conversations about product opportunities, interesting problems, technology and building better products.
          </p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${EMAIL}`}>Email me</a>
            <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="btn" href={CV} target="_blank" rel="noreferrer">View CV</a>
          </div>
        </section>

        <footer className="footer">
          © 2026 Glory Odikagbue · Lagos, Nigeria
        </footer>
      </div>
    </div>
  );
}

const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: #d9d6d0; }

  .page {
    min-height: 100vh;
    padding: 28px 16px 56px;
    font-family: 'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    color: #1c1c1c;
    background: linear-gradient(160deg, #cfccc6 0%, #ebe9e5 45%, #c9c6c0 100%);
    -webkit-font-smoothing: antialiased;
  }

  .shell {
    max-width: 780px;
    margin: 0 auto;
    background: #ffffff;
    border-radius: 30px;
    padding: 14px;
    box-shadow: 0 30px 80px rgba(0,0,0,0.12);
  }

  /* TOP BAR */
  .topbar {
    position: sticky; top: 8px; z-index: 20;
    display: flex; align-items: center; justify-content: space-between;
    background: rgba(255,255,255,0.94);
    backdrop-filter: blur(10px);
    border-radius: 18px;
    padding: 10px 14px;
    margin-bottom: 12px;
  }
  .topbar-left { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  .logo-ring { width: 18px; height: 18px; border: 5px solid #111; border-radius: 50%; display: inline-block; }
  .logo-name { font-weight: 600; font-size: 17px; }
  .status {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 13px; color: #1f9d55; font-weight: 500;
  }
  .dot { width: 9px; height: 9px; border-radius: 50%; background: #22c55e; display: inline-block; }
  .menu-btn {
    background: none; border: none; font: inherit; font-size: 15px; font-weight: 500;
    cursor: pointer; padding: 8px 6px; color: #1c1c1c;
  }
  .menu-btn:hover { opacity: 0.65; }
  .menu {
    position: absolute; right: 8px; top: calc(100% + 6px);
    background: #fff; border-radius: 16px; padding: 8px;
    box-shadow: 0 16px 40px rgba(0,0,0,0.14);
    display: flex; flex-direction: column; min-width: 180px;
  }
  .menu a {
    padding: 11px 14px; border-radius: 10px; color: #1c1c1c; text-decoration: none; font-size: 15px;
  }
  .menu a:hover { background: #f3f3f2; }

  /* CARDS */
  .card {
    background: #f5f5f4;
    border-radius: 24px;
    padding: 44px 40px;
    margin-top: 12px;
  }
  .card h2 {
    font-size: clamp(28px, 4.2vw, 38px);
    font-weight: 300; letter-spacing: -0.02em; line-height: 1.15;
    margin-bottom: 22px;
  }
  .body { font-size: 16px; line-height: 1.7; color: #666; margin-bottom: 14px; }
  .body.big { font-size: 18px; color: #3d3d3d; }
  .card .body:last-child { margin-bottom: 0; }

  /* HERO */
  .hero { padding: 44px 40px 48px; }
  .who { display: flex; align-items: center; gap: 16px; margin-bottom: 64px; }
  .avatar {
    width: 56px; height: 56px; border-radius: 50%;
    object-fit: cover; object-position: 50% 18%;
  }
  .who-name { font-size: 18px; font-weight: 500; }
  .who-role { font-size: 15px; color: #8a8a8a; margin-top: 2px; }
  .hero h1 {
    font-size: clamp(36px, 6.4vw, 56px);
    font-weight: 300; letter-spacing: -0.03em; line-height: 1.08;
    margin-bottom: 22px;
  }
  .lead { font-size: 18px; line-height: 1.65; color: #6a6a6a; max-width: 560px; }
  .sub { margin-top: 18px; font-size: 14px; color: #999; letter-spacing: 0.02em; }

  /* PHOTO */
  .photo {
    position: relative; margin-top: 12px; border-radius: 24px; overflow: hidden;
    background: #14352a; line-height: 0;
  }
  .photo img {
    width: 100%; height: auto; max-height: 640px; object-fit: cover; object-position: 50% 20%; display: block;
  }
  .photo figcaption {
    position: absolute; right: 0; bottom: 0;
    background: #fff; color: #1c1c1c; font-size: 14px; line-height: 1.2;
    padding: 12px 20px 12px 22px; border-top-left-radius: 20px;
  }

  /* SECTION HEAD */
  .section-head { padding: 52px 28px 16px; }
  .section-head h2 { font-size: clamp(28px, 4.2vw, 38px); font-weight: 300; letter-spacing: -0.02em; margin-bottom: 12px; }
  .section-head .body { max-width: 520px; }

  /* PROJECTS */
  .project { margin-top: 12px; }
  .project-top { display: flex; align-items: center; gap: 14px; margin-bottom: 26px; flex-wrap: wrap; }
  .num { font-size: 13px; color: #999; font-variant-numeric: tabular-nums; }
  .kind {
    font-size: 12.5px; color: #666; background: #fff;
    border-radius: 999px; padding: 6px 14px;
  }
  .project h3 { font-size: clamp(30px, 4.6vw, 42px); font-weight: 300; letter-spacing: -0.02em; line-height: 1.1; }
  .tagline { font-size: 18px; color: #8a8a8a; margin: 8px 0 6px; }
  .role { font-size: 13.5px; color: #9a9a9a; margin: 0 0 24px; }
  .block { margin-top: 28px; padding-top: 24px; border-top: 1px solid #e4e3e1; }
  .block h4, .group h4 {
    font-size: 12px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase;
    color: #8a8a8a; margin-bottom: 14px;
  }
  ul { list-style: none; }
  li {
    font-size: 15.5px; line-height: 1.6; color: #555;
    padding: 7px 0 7px 20px; position: relative;
  }
  li::before {
    content: ""; position: absolute; left: 0; top: 16px;
    width: 6px; height: 6px; border-radius: 50%; background: #1c1c1c;
  }
  .more {
    margin-top: 30px; display: inline-flex; align-items: center; gap: 12px;
    background: #fff; border: none; border-radius: 999px;
    font: inherit; font-size: 15px; font-weight: 500; color: #1c1c1c;
    padding: 12px 14px 12px 22px; cursor: pointer;
    transition: background 0.2s;
  }
  .more:hover { background: #ececea; }
  .more span {
    width: 26px; height: 26px; border-radius: 50%; background: #1c1c1c; color: #fff;
    display: inline-flex; align-items: center; justify-content: center; font-size: 17px; line-height: 1;
  }

  /* STAGES */
  .stages { list-style: none; margin-top: 8px; }
  .stages li {
    display: flex; gap: 20px; padding: 20px 0; border-top: 1px solid #e4e3e1;
    font-size: inherit; color: inherit;
  }
  .stages li::before { display: none; }
  .stages strong { font-size: 17px; font-weight: 500; display: block; margin-bottom: 4px; }
  .stages p { font-size: 15.5px; line-height: 1.65; color: #666; }
  .stages .num { padding-top: 4px; min-width: 24px; }

  /* BRING */
  .groups { display: grid; grid-template-columns: 1fr; gap: 30px; }
  .group + .group { }
  .tools { margin-top: 34px; padding-top: 26px; border-top: 1px solid #e4e3e1; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip { background: #fff; border-radius: 999px; padding: 8px 16px; font-size: 14px; color: #444; }

  /* CONTACT */
  .actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 30px; }
  .btn {
    display: inline-block; text-decoration: none; font-size: 15px; font-weight: 500;
    padding: 13px 26px; border-radius: 999px; background: #fff; color: #1c1c1c;
    transition: background 0.2s, opacity 0.2s;
  }
  .btn:hover { background: #ececea; }
  .btn.primary { background: #1c1c1c; color: #fff; }
  .btn.primary:hover { background: #000; opacity: 0.92; }

  .footer { text-align: center; font-size: 13px; color: #999; padding: 28px 0 12px; }

  a:focus-visible, button:focus-visible { outline: 2px solid #1c1c1c; outline-offset: 3px; }

  @media (min-width: 720px) {
    .groups { grid-template-columns: repeat(2, 1fr); gap: 34px 28px; }
  }
  @media (max-width: 560px) {
    .page { padding: 10px 8px 40px; }
    .shell { border-radius: 24px; padding: 10px; }
    .card { padding: 32px 24px; border-radius: 20px; }
    .hero { padding: 32px 24px 36px; }
    .who { margin-bottom: 44px; }
    .section-head { padding: 40px 18px 12px; }
    .status { font-size: 12px; }
    .logo-name { font-size: 16px; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }
`;
