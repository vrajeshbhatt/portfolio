const experience = [
  { role: "Team Coordinator, PS Department", company: "CarePartners", place: "Waterloo, ON", period: "Jul 2026 – Present", points: ["Coordinate daily schedules and administrative work for personal support staff in home healthcare.", "Maintain accurate records, handle data updates in internal systems, and communicate with staff and clients."] },
  { role: "AI Automation Engineer", company: "GENIE AI", place: "Remote", period: "Jan – May 2026", points: ["Built agentic AI workflows on the Claude API for the ALBIS Experience Platform.", "Designed workflow steps, prompts, API integrations, and failure logging and retries, reducing maintenance overhead by about 25%."] },
  { role: "AI Developer", company: "SMARTREVIEW", place: "Remote", period: "Dec 2025 – May 2026", points: ["Built a voice AI agent that takes restaurant orders by phone and sends them into the POS system in real time.", "Connected speech, LLM, and POS APIs into one automated process with structured outputs."] },
  { role: "Financial Data Analyst", company: "Moah Appliances", place: "Toronto, ON", period: "", points: ["Built Python, SQL, and Power BI dashboards and pipelines for operational and financial data.", "Reduced manual data transformation work through Python automation. Employee of the Quarter."] },
  { role: "Python Backend Engineer", company: "Getactyv Physio", place: "Bengaluru, India", period: "May 2021 – Mar 2022", points: ["Built Flask REST APIs to serve ML models.", "Optimized SQL queries and backend processing, reducing latency."] },
];
const projects = [
  { title: "Voice AI Agent for Restaurant Orders", text: "Phone orders taken by a voice agent and sent into the POS in real time, connecting speech, LLM, and POS APIs.", tech: "Voice AI · LLM APIs · Webhooks" },
  { title: "Automated Ticket Management System", text: "NLP model that classifies support tickets by category and priority to speed up triage.", tech: "Python · TensorFlow · Flask", link: "https://huggingface.co/spaces/vrajeshbhatt/Automated-Ticket-Management-System" },
  { title: "Job Title Prediction", text: "Machine learning demo that predicts job titles from text.", tech: "Python · Machine Learning", link: "https://huggingface.co/spaces/vrajeshbhatt/Job-Title-Prediction" },
  { title: "Sales Data Dashboard", text: "Power BI dashboard analyzing sales trends and KPIs with forecasting views.", tech: "Power BI · SQL · DAX" },
];
const skills = ["Python", "SQL", "Power BI", "Claude API", "LLM Workflows", "Prompt Engineering", "REST APIs", "Flask", "Pandas", "Scikit-learn", "TensorFlow", "Docker", "Git", "ETL Pipelines", "n8n"];
const link = "text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-slate-900";
export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6">
        <span className="font-semibold tracking-tight">Vrajesh Bhatt</span>
        <nav className="flex gap-5 text-sm">
          <a className={link} href="#work">Work</a><a className={link} href="#projects">Projects</a><a className={link} href="#contact">Contact</a>
        </nav>
      </header>
      <main className="mx-auto max-w-3xl px-6 pb-20">
        <section className="py-14">
          <img src="/profile.jpg" alt="Vrajesh Bhatt" className="mb-6 h-24 w-24 rounded-full object-cover" />
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">AI Engineer & Data Analyst</h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">I build LLM applications, agentic workflows, and voice automation, with about 2.5 years across analytics, automation, and applied AI. Based in Waterloo, Ontario, open to relocate.</p>
          <p className="mt-6 flex flex-wrap gap-5 text-sm">
            <a className={link} href="https://github.com/vrajeshbhatt">GitHub</a>
            <a className={link} href="https://linkedin.com/in/vrajeshbhatt/">LinkedIn</a>
            <a className={link} href="https://huggingface.co/vrajeshbhatt">Hugging Face</a>
            <a className={link} href="mailto:vrajesh.bhatt@outlook.com">Email</a>
          </p>
        </section>
        <section id="work" className="border-t border-slate-200 py-12">
          <h2 className="text-xl font-semibold text-slate-900">Experience</h2>
          <div className="mt-8 space-y-10">
            {experience.map((job) => (
              <article key={job.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-medium text-slate-900">{job.role} · {job.company}</h3>
                  <span className="text-sm text-slate-500">{job.period}</span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{job.place}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed text-slate-600">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section id="projects" className="border-t border-slate-200 py-12">
          <h2 className="text-xl font-semibold text-slate-900">Projects</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-medium text-slate-900">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.text}</p>
                <p className="mt-3 text-xs uppercase tracking-wide text-slate-400">{project.tech}</p>
                {project.link && <a className={`${link} mt-3 inline-block text-sm`} href={project.link}>Live demo</a>}
              </article>
            ))}
          </div>
        </section>
        <section className="border-t border-slate-200 py-12">
          <h2 className="text-xl font-semibold text-slate-900">Skills</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{skill}</span>)}
          </div>
          <p className="mt-8 leading-relaxed text-slate-600">Post-Graduate Certificate in AI & Data Science, Loyalist College. Bachelor of Engineering in Computer Engineering, PP Savani University.</p>
        </section>
        <section id="contact" className="border-t border-slate-200 py-12">
          <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
          <p className="mt-4 text-slate-600">Waterloo, Ontario, Canada · <a className={link} href="mailto:vrajesh.bhatt@outlook.com">vrajesh.bhatt@outlook.com</a></p>
        </section>
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-400">Built by Vrajesh Bhatt</footer>
    </div>
  );
}
