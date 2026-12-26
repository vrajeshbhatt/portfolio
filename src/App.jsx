
import { useEffect, useRef, useState } from "react";
const facts = [
  ["voice", "At SMARTREVIEW I built a voice AI agent that takes restaurant orders by phone and sends them into the POS in real time, connecting speech, LLM, and POS APIs."],
  ["genie", "At GENIE AI I built agentic workflows on the Claude API for the ALBIS Experience Platform, reducing maintenance overhead by about 25%."],
  ["claude", "At GENIE AI I built agentic workflows on the Claude API: workflow steps, prompts, API integrations, failure logging and retries."],
  ["carepartners", "I currently work as Team Coordinator, PS Department at CarePartners in Waterloo, coordinating schedules and operations in home healthcare."],
  ["python", "About 2.5 years of Python across analytics, Flask ML APIs, automation, and LLM workflows."],
  ["sql", "SQL and Power BI are core tools from my analytics work at Moah Appliances, dashboards, pipelines, and reporting."],
  ["power bi", "Power BI dashboards and Python/SQL pipelines at Moah Appliances. Employee of the Quarter there."],
  ["project", "Projects: voice AI agent for restaurant orders, automated ticket classification, job title prediction, and a sales dashboard. Live demos are linked below."],
  ["demo", "Live demos: Automated Ticket Management and Job Title Prediction on Hugging Face, linked in Projects."],
  ["skill", "Python, SQL, Power BI, Claude API, LLM workflows, prompt engineering, REST APIs, Flask, Pandas, TensorFlow, Docker, Git, n8n."],
  ["education", "Post-Graduate Certificate in AI & Data Science from Loyalist College, and a Bachelor of Engineering in Computer Engineering from PP Savani University."],
  ["location", "Based in Waterloo, Ontario, Canada. Open to relocate."],
  ["contact", "Email vrajesh.bhatt@outlook.com, or find me on GitHub, LinkedIn, and Hugging Face, links at the top."],
  ["hire", "I build working AI systems, explain trade-offs in plain language, and work independently on fuzzy problems. Email me at vrajesh.bhatt@outlook.com."],
  ["experience", "CarePartners now, GENIE AI and SMARTREVIEW contracts in 2025-2026, data analytics at Moah, Python backend at Getactyv Physio."],
];
function answer(q) {
  const s = q.toLowerCase();
  for (const [key, text] of facts) if (s.includes(key)) return text;
  return "I can answer about my voice agent, GENIE workflows, Python, projects, skills, education, or contact. Try one of the prompts below.";
}
const prompts = ["What did you build with voice AI?", "Tell me about GENIE", "Show your projects", "Why hire you?"];
const experience = [
  ["Team Coordinator, PS Department", "CarePartners", "Waterloo · Jul 2026 – Present", "Coordinate daily schedules and administrative work for personal support staff, maintain accurate records and documentation, handle data entry and updates in internal systems, and communicate with staff and clients by phone and email in a fast-paced healthcare setting."],
  ["AI Automation Engineer", "GENIE AI", "Remote · Jan – May 2026", "Built agentic AI workflows on the Claude API for the ALBIS Experience Platform. Designed workflow steps, prompts, API integrations, and failure logging and retries, reducing maintenance overhead by about 25%. Explained trade-offs to non-technical stakeholders in plain language."],
  ["AI Developer", "SMARTREVIEW", "Remote · Dec 2025 – May 2026", "Built a voice AI agent that takes restaurant orders by phone and sends them into the POS system in real time, connecting speech, LLM, and POS APIs into one automated process with structured outputs and webhook handling."],
  ["Financial Data Analyst", "Moah Appliances", "Toronto", "Built Python, SQL, and Power BI dashboards and ETL pipelines for operational and financial data, automating manual data transformation work. Recognized as Employee of the Quarter."],
  ["Python Backend Engineer", "Getactyv Physio", "Bengaluru · May 2021 – Mar 2022", "Built Flask REST APIs to serve ML models, optimized SQL queries and backend processing pipelines, and reduced latency under load."],
];
const projects = [
  ["Voice AI Agent", "Phone order → speech → LLM → POS, in real time.", "Voice AI · LLM APIs · Webhooks", ""],
  ["Automated Ticket Management", "NLP classification of ticket category and priority.", "Python · TensorFlow · Flask", "https://huggingface.co/spaces/vrajeshbhatt/Automated-Ticket-Management-System"],
  ["Job Title Prediction", "ML demo predicting job titles from text.", "Python · Machine Learning", "https://huggingface.co/spaces/vrajeshbhatt/Job-Title-Prediction"],
  ["Sales Dashboard", "Sales trends, KPIs, and forecasting views.", "Power BI · SQL · DAX", ""],
];
export default function App() {
  const [lines, setLines] = useState([{ from: "agent", text: "Hi, I'm Vrajesh's portfolio agent. Ask me about his work, or tap a prompt." }]);
  const [input, setInput] = useState("");
  const [typed, setTyped] = useState("");
  const boxRef = useRef(null);
  useEffect(() => {
    const words = ["voice agents", "agentic workflows", "data pipelines", "AI that ships"];
    let w = 0, i = 0, del = false, t;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      setTyped(word.slice(0, i));
      if (!del && i === word.length) { del = true; t = setTimeout(tick, 1400); return; }
      if (del && i === 0) { del = false; w = (w + 1) % words.length; }
      t = setTimeout(tick, del ? 35 : 70);
    };
    tick();
    return () => clearTimeout(t);
  }, []);
  useEffect(() => { boxRef.current?.scrollTo({ top: 99999, behavior: "smooth" }); }, [lines]);
  const ask = (q) => {
    if (!q.trim()) return;
    setLines((l) => [...l, { from: "you", text: q }, { from: "agent", text: answer(q) }]);
    setInput("");
  };
  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-800 antialiased">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <span className="font-mono text-sm font-semibold">vrajesh<span className="text-orange-600">.bhatt</span></span>
        <nav className="flex gap-5 font-mono text-xs uppercase tracking-wider text-slate-500">
          <a href="#work" className="hover:text-slate-900">Work</a><a href="#projects" className="hover:text-slate-900">Projects</a><a href="#contact" className="hover:text-slate-900">Contact</a>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-6 pb-20">
        <section className="grid items-center gap-10 py-12 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-orange-600">Waterloo, Ontario · Open to relocate</p>
            <h1 className="mt-4 text-5xl font-bold leading-tight tracking-tight text-slate-900">I build <span className="text-orange-600">{typed}</span><span className="animate-pulse">|</span></h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">AI Engineer and data analyst, about 2.5 years across analytics, automation, and applied AI. This portfolio answers back. Try it.</p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm">
              <a className="rounded-full bg-slate-900 px-4 py-2 text-white hover:bg-slate-700" href="mailto:vrajesh.bhatt@outlook.com">Email me</a>
              <a className="rounded-full border border-slate-300 px-4 py-2 hover:border-slate-900" href="https://github.com/vrajeshbhatt">GitHub</a>
              <a className="rounded-full border border-slate-300 px-4 py-2 hover:border-slate-900" href="https://linkedin.com/in/vrajeshbhatt/">LinkedIn</a>
              <a className="rounded-full border border-slate-300 px-4 py-2 hover:border-slate-900" href="https://huggingface.co/vrajeshbhatt">Hugging Face</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
            <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-2 font-mono text-xs text-slate-400">./vrajesh --interactive</span>
            </div>
            <div ref={boxRef} className="h-64 space-y-3 overflow-y-auto px-4 py-4 text-sm leading-relaxed">
              {lines.map((line, i) => (
                <p key={i} className={line.from === "you" ? "text-right" : ""}>
                  <span className={line.from === "you" ? "inline-block rounded-2xl bg-slate-900 px-3 py-2 text-left text-white" : "inline-block rounded-2xl bg-slate-100 px-3 py-2 text-slate-700"}>{line.text}</span>
                </p>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 px-4 pb-3">
              {prompts.map((p) => <button key={p} onClick={() => ask(p)} className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs text-orange-700 hover:bg-orange-100">{p}</button>)}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex border-t border-slate-100">
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about my work…" className="w-full px-4 py-3 text-sm outline-none" />
              <button className="px-4 font-mono text-sm text-orange-600">send →</button>
            </form>
          </div>
        </section>
        <section className="grid gap-4 py-8 sm:grid-cols-3">
          {[["25%", "maintenance overhead cut, GENIE workflows"], ["Real time", "voice orders into the POS, SMARTREVIEW"], ["2.5 yrs", "analytics, automation, applied AI"]].map(([big, small]) => (
            <div key={small} className="rounded-2xl border border-slate-200 bg-white p-6"><p className="text-3xl font-bold text-slate-900">{big}</p><p className="mt-1 text-sm text-slate-500">{small}</p></div>
          ))}
        </section>
        <section id="work" className="py-12">
          <h2 className="font-mono text-xs uppercase tracking-widest text-orange-600">Experience</h2>
          <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            {experience.map(([role, company, meta, text]) => (
              <article key={company} className="grid gap-1 py-5 md:grid-cols-3">
                <div><h3 className="font-medium text-slate-900">{role}</h3><p className="text-sm text-slate-500">{company} · {meta}</p></div>
                <p className="leading-relaxed text-slate-600 md:col-span-2">{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="projects" className="py-12">
          <h2 className="font-mono text-xs uppercase tracking-widest text-orange-600">Projects</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {projects.map(([title, text, tech, link]) => (
              <article key={title} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200">
                <h3 className="font-medium text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
                <p className="mt-4 font-mono text-xs uppercase tracking-wide text-slate-400">{tech}</p>
                {link && <a href={link} className="mt-3 inline-block text-sm text-orange-600 hover:underline">Live demo →</a>}
              </article>
            ))}
          </div>
        </section>
        <section className="py-12">
          <h2 className="font-mono text-xs uppercase tracking-widest text-orange-600">Skills</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Python", "SQL", "Power BI", "Claude API", "LLM Workflows", "Prompt Engineering", "REST APIs", "Flask", "Pandas", "TensorFlow", "Docker", "Git", "ETL", "n8n"].map((s) => <span key={s} className="rounded-full bg-white px-3 py-1 text-sm text-slate-700 ring-1 ring-slate-200">{s}</span>)}
          </div>
          <p className="mt-8 text-slate-600">Post-Graduate Certificate in AI & Data Science, Loyalist College. Bachelor of Engineering in Computer Engineering, PP Savani University.</p>
        </section>
        <section className="py-12">
          <h2 className="font-mono text-xs uppercase tracking-widest text-orange-600">About</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">I am an AI Engineer and data analyst based in Waterloo, Ontario. My work sits where messy real-world processes meet AI systems: phone orders that must land correctly in a POS, workflows that must fail safely and retry, dashboards people actually act on. I scope fuzzy problems into measurable work, build the system, and explain the trade-offs in plain language.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[["Scope", "Turn a fuzzy problem into a first measurable deliverable."], ["Build", "Python, LLM APIs, and automation with logging, retries, and structured outputs."], ["Explain", "Findings and trade-offs in plain language, for technical and non-technical readers."]].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-medium text-slate-900">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p></div>
            ))}
          </div>
        </section>
        <section id="contact" className="rounded-2xl bg-slate-900 p-8 text-white">
          <h2 className="text-2xl font-bold">Have a fuzzy problem?</h2>
          <p className="mt-2 text-slate-300">I scope it, build the AI system, and explain it in plain language.</p>
          <a href="mailto:vrajesh.bhatt@outlook.com" className="mt-5 inline-block rounded-full bg-orange-600 px-5 py-2 text-sm hover:bg-orange-500">vrajesh.bhatt@outlook.com</a>
        </section>
      </main>
      <footer className="py-6 text-center font-mono text-xs text-slate-400">built by vrajesh · waterloo, ontario</footer>
    </div>
  );
}
