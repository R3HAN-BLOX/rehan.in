// app/page.tsx
import Link from "next/link";

export default function Home() {
  const projects = [
    {
      title: "FinTrack Dashboard",
      tags: ["Next.js", "PostgreSQL", "WebSocket"],
      year: "2025",
      type: "FULL-STACK SAAS",
      description: "Dark dashboard interface with financial charts and data grids.",
    },
    {
      title: "Orbit AI Copilot",
      tags: ["Python", "FastAPI", "OpenAI"],
      year: "2025",
      type: "AI / LLM INTEGRATION",
      description: "Intelligent developer copilot powered by large language models.",
    },
    {
      title: "StoreBuild Platform",
      tags: ["React", "Node.js", "Stripe"],
      year: "2024",
      type: "E-COMMERCE",
      description: "High-performance e-commerce product grid and builder interface.",
    },
    {
      title: "DevDocs Generator",
      tags: ["TypeScript", "Node.js", "AST"],
      year: "2024",
      type: "DEVELOPER TOOL",
      description: "Automated documentation generator utilizing abstract syntax trees.",
    },
  ];

  const skills = [
    { name: "React", type: "Frontend", level: "97%" },
    { name: "Next.js", type: "Framework", level: "95%" },
    { name: "TypeScript", type: "Language", level: "93%" },
    { name: "Node.js", type: "Backend", level: "90%" },
    { name: "Python", type: "Language", level: "85%" },
    { name: "PostgreSQL", type: "Database", level: "88%" },
    { name: "TailwindCSS", type: "Styling", level: "98%" },
    { name: "Docker", type: "DevOps", level: "80%" },
    { name: "Git", type: "Version Control", level: "95%" },
    { name: "Figma", type: "Design", level: "78%" },
    { name: "AWS", type: "Cloud", level: "75%" },
    { name: "GraphQL", type: "API", level: "82%" },
  ];

  return (
    <div className="min-h-screen font-[family-name:var(--font-geist-sans)] selection:bg-blue-500/30">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#030712]/80 backdrop-blur-md border-b border-gray-800/50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="#" className="font-mono text-lg font-bold tracking-tight text-blue-400">
            &lt;/&gt; Rehan.dev
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-gray-400">
            <Link href="#projects" className="hover:text-white transition-colors">PROJECTS</Link>
            <Link href="#skills" className="hover:text-white transition-colors">SKILLS</Link>
            <Link href="#about" className="hover:text-white transition-colors">ABOUT</Link>
            <Link href="#contact" className="hover:text-white transition-colors">CONTACT</Link>
          </nav>
          <Link href="#contact" className="px-5 py-2 text-sm font-semibold rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-all duration-200 shadow-lg shadow-blue-600/20">
            HIRE ME
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 pt-40 pb-24">
        <section className="relative min-h-[60vh] flex flex-col justify-center">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[100px] rounded-full -z-10" />
          <span className="font-mono text-xs tracking-[0.2em] text-blue-400 uppercase mb-4">FULL-STACK DEVELOPER</span>
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white mb-6 uppercase">
            Ansari<span className="text-blue-500">.dev</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-2xl font-light leading-relaxed mb-8">
            I build fast, scalable web applications — from pixel-perfect interfaces to robust backend systems.
          </p>
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono tracking-wider uppercase text-gray-400">STATUS: OPEN TO OPPORTUNITIES</span>
          </div>
        </section>

        <hr className="border-gray-800 my-20" />

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-28">
          <span className="font-mono text-xs tracking-wider text-gray-500 uppercase block mb-2">(SELECTED WORK)</span>
          <h2 className="text-4xl font-bold tracking-tight mb-12">Projects That Ship.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative bg-gray-900/40 border border-gray-800 rounded-2xl p-6 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between min-h-[260px]">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-mono tracking-wider text-blue-400">{project.type}</span>
                    <span className="text-xs font-mono text-gray-500">{project.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-400 font-light mb-6">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-xs font-mono px-3 py-1 bg-gray-800 text-gray-300 rounded-md">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-gray-800 my-20" />

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-28">
          <span className="font-mono text-xs tracking-wider text-gray-500 uppercase block mb-2">(TECHNICAL EXPERTISE)</span>
          <h2 className="text-4xl font-bold tracking-tight mb-12">Skills & Technologies</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {skills.map((skill, idx) => (
              <div key={idx} className="bg-gray-900/30 border border-gray-800/60 rounded-xl p-4 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-gray-500 block mb-1">{skill.type}</span>
                  <span className="font-bold text-white block">{skill.name}</span>
                </div>
                <div className="text-right mt-4 font-mono text-sm text-blue-400">{skill.level}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-gray-900/20 border border-gray-800/40 rounded-xl">
            <span className="text-xs font-mono text-gray-500 block mb-3">ALSO COMFORTABLE WITH</span>
            <p className="text-sm font-mono text-gray-400 leading-relaxed">
              Redis · MongoDB · Prisma · tRPC · Zustand · Framer Motion · Jest · Cypress · Nginx · Vercel · Railway · Supabase
            </p>
          </div>
        </section>

        <hr className="border-gray-800 my-20" />

        {/* About Section */}
        <section id="about" className="scroll-mt-28">
          <span className="font-mono text-xs tracking-wider text-gray-500 uppercase block mb-2">(ABOUT ME)</span>
          <h2 className="text-4xl font-bold tracking-tight mb-8">Building the Web, Properly.</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="md:col-span-2 space-y-6 text-gray-300 font-light leading-relaxed">
              <p>
                I&apos;m Rehan Ansari — a full-stack developer who believes that great software is built at the intersection of clean engineering and thoughtful design. I don&apos;t just write code; I craft experiences that users remember.
              </p>
              <p>
                With 4+ years shipping production applications, I&apos;ve worked across the entire stack — from database schema design and REST/GraphQL APIs, to pixel-perfect React interfaces and CI/CD pipelines. My default stack is Next.js + TypeScript + PostgreSQL.
              </p>
              <blockquote className="border-l-2 border-blue-500 pl-4 my-6 font-mono text-sm text-gray-400 italic">
                &ldquo;I write code like I&apos;m the one who has to maintain it at 2am six months from now. Clean, typed, documented.&rdquo;
              </blockquote>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-900/40 border border-gray-800 rounded-xl text-center">
                <span className="block text-3xl font-bold text-white">4+</span>
                <span className="text-xs font-mono text-gray-500">YEARS EXP</span>
              </div>
              <div className="p-4 bg-gray-900/40 border border-gray-800 rounded-xl text-center">
                <span className="block text-3xl font-bold text-white">20+</span>
                <span className="text-xs font-mono text-gray-500">PROJECTS</span>
              </div>
              <div className="p-4 bg-gray-900/40 border border-gray-800 rounded-xl text-center">
                <span className="block text-3xl font-bold text-white">15+</span>
                <span className="text-xs font-mono text-gray-500">REPOS</span>
              </div>
              <div className="p-4 bg-gray-900/40 border border-gray-800 rounded-xl text-center">
                <span className="block text-3xl font-bold text-white">100%</span>
                <span className="text-xs font-mono text-gray-500">SATISFACTION</span>
              </div>
            </div>
          </div>
        </section>

        <hr className="border-gray-800 my-20" />

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-28">
          <span className="font-mono text-xs tracking-wider text-gray-500 uppercase block mb-2">(HIRE ME)</span>
          <h2 className="text-4xl font-bold tracking-tight mb-4">Let&apos;s build something great.</h2>
          <p className="text-gray-400 font-light mb-10 max-w-xl">
            I&apos;m currently available for freelance projects, contract work, and full-time positions. If you have an idea that needs building or a team that needs a developer — let&apos;s talk.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <form className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase">Your Name *</label>
                <input type="text" required className="w-full bg-gray-900/60 border border-gray-800 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 transition-colors" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase">Email Address *</label>
                <input type="email" required className="w-full bg-gray-900/60 border border-gray-800 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-2 uppercase">Message *</label>
                <textarea required rows={4} className="w-full bg-gray-900/60 border border-gray-800 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 transition-colors resize-none" placeholder="Tell me about your project..." />
              </div>
              <button type="submit" className="w-full py-3 font-semibold rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-all duration-200">
                SEND MESSAGE
              </button>
            </form>

            <div className="flex flex-col justify-between space-y-8 md:space-y-0">
              <div className="space-y-4 font-mono text-sm">
                <div>
                  <span className="text-xs text-gray-500 block uppercase mb-1">Email directly</span>
                  <a href="mailto:rehan@rehanansari.dev" className="text-blue-400 hover:underline">rehan@rehanansari.dev</a>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block uppercase mb-1">GitHub</span>
                  <a href="https://github.com/rehanansari" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white transition-colors">github.com/rehanansari</a>
                </div>
                <div>
                  <span className="text-xs text-gray-500 block uppercase mb-1">LinkedIn</span>
                  <a href="https://linkedin.com/in/rehanansari" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white transition-colors">linkedin.com/in/rehanansari</a>
                </div>
              </div>
              
              <div className="text-xs font-mono text-gray-600">
                &copy; {new Date().getFullYear()} Rehan Ansari. All rights reserved.
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}