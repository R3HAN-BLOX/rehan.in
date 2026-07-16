"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon, Plus } from "lucide-react";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch between server and client
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen font-[family-name:var(--font-geist-sans)]">
      {/* HEADER / NAVIGATION */}
      <nav className="sticky top-0 z-50 flex items-center justify-between p-4 bg-white/30 dark:bg-slate-950/30 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="font-bold text-xl text-slate-900 dark:text-white">&lt;/&gt; Rehan.dev</div>
        
        <div className="flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#projects" className="hover:text-slate-900 dark:hover:text-white transition-colors">PROJECTS</a>
          <a href="#skills" className="hover:text-slate-900 dark:hover:text-white transition-colors">SKILLS</a>
          <a href="#about" className="hover:text-slate-900 dark:hover:text-white transition-colors">ABOUT</a>
          <a href="#contact" className="hover:text-slate-900 dark:hover:text-white transition-colors">CONTACT</a>
        </div>

        {/* CONTROLS: Glassmorphic Add Project Button & Theme Switcher */}
        <div className="flex items-center gap-3">
          {/* Glassmorphic Add Project Button */}
          <button
            onClick={() => console.log("Create new project template triggered")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium tracking-wide
                       transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]
                       bg-white/40 dark:bg-white/5 backdrop-blur-xl 
                       border border-slate-300/40 dark:border-white/10
                       shadow-[0_4px_20px_0_rgba(0,0,0,0.05)]
                       text-slate-800 dark:text-slate-200
                       hover:bg-white/60 dark:hover:bg-white/10"
          >
            <Plus className="w-4 h-4 text-slate-700 dark:text-slate-300" />
            <span>Add Project</span>
          </button>

          {/* Light/Dark Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-xl transition-all duration-300 
                         bg-white/40 dark:bg-white/5 backdrop-blur-md 
                         border border-slate-300/40 dark:border-white/10
                         hover:bg-white/60 dark:hover:bg-white/10 text-slate-800 dark:text-slate-200 shadow-sm"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-yellow-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-4xl mx-auto px-6 py-20 text-center md:text-left">
        <span className="text-xs font-semibold tracking-widest text-blue-600 dark:text-blue-400 uppercase">Full-Stack Developer</span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-2 mb-6">
          ANSARI.DEV
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          I build fast, scalable web applications — from pixel-perfect interfaces to robust backend systems.
        </p>
        <div className="mt-8 flex items-center justify-center md:justify-start gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Status: Open to Opportunities</span>
        </div>
      </header>

      {/* PROJECTS SECTION */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-16 border-t border-slate-200/60 dark:border-slate-800/60">
        <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">(Selected Work)</span>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-1 mb-10">Projects That Ship.</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Project 1 */}
          <div className="group border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-white/50 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start text-xs text-slate-400 mb-4">
              <span>FULL-STACK SAAS</span>
              <span>2025</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">FinTrack Dashboard</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">Dark dashboard interface with financial charts and data grids.</p>
            <div className="flex flex-wrap gap-2">
              {["Next.js", "PostgreSQL", "WebSocket"].map((tech) => (
                <span key={tech} className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">{tech}</span>
              ))}
            </div>
          </div>

          {/* Project 2 */}
          <div className="group border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-white/50 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start text-xs text-slate-400 mb-4">
              <span>AI / LLM INTEGRATION</span>
              <span>2025</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">Orbit AI Copilot</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">Intelligent developer copilot powered by large language models.</p>
            <div className="flex flex-wrap gap-2">
              {["Python", "FastAPI", "OpenAI"].map((tech) => (
                <span key={tech} className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">{tech}</span>
              ))}
            </div>
          </div>

          {/* Project 3 */}
          <div className="group border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-white/50 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start text-xs text-slate-400 mb-4">
              <span>E-COMMERCE</span>
              <span>2024</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">StoreBuild Platform</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">High-performance e-commerce product grid and builder interface.</p>
            <div className="flex flex-wrap gap-2">
              {["React", "Node.js", "Stripe"].map((tech) => (
                <span key={tech} className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">{tech}</span>
              ))}
            </div>
          </div>

          {/* Project 4 */}
          <div className="group border border-slate-200 dark:border-slate-800 rounded-2xl p-6 bg-white/50 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start text-xs text-slate-400 mb-4">
              <span>DEVELOPER TOOL</span>
              <span>2024</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">DevDocs Generator</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">Automated documentation generator utilizing abstract syntax trees.</p>
            <div className="flex flex-wrap gap-2">
              {["TypeScript", "Node.js", "AST"].map((tech) => (
                <span key={tech} className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-16 border-t border-slate-200/60 dark:border-slate-800/60">
        <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">(Technical Expertise)</span>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-1 mb-8">Skills & Technologies</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[
            { name: "React", level: "97%" },
            { name: "Next.js", level: "95%" },
            { name: "TypeScript", level: "93%" },
            { name: "TailwindCSS", level: "98%" },
            { name: "Node.js", level: "90%" },
            { name: "Python", level: "85%" },
            { name: "PostgreSQL", level: "88%" },
            { name: "Docker", level: "80%" }
          ].map((skill) => (
            <div key={skill.name} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/30 dark:bg-slate-900/30">
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{skill.name}</div>
              <div className="text-xs text-slate-400 mt-1">{skill.level} proficiency</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-16 border-t border-slate-200/60 dark:border-slate-800/60">
        <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">(About Me)</span>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-1 mb-6">Building the Web, Properly.</h2>
        <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed text-base">
          <p>I'm Rehan Ansari — a full-stack developer who believes that great software is built at the intersection of clean engineering and thoughtful design. I don't just write code; I craft experiences that users remember.</p>
          <p>With 4+ years shipping production applications, I've worked across the entire stack — from database schema design and REST/GraphQL APIs, to pixel-perfect React interfaces and CI/CD pipelines. My default stack is Next.js + TypeScript + PostgreSQL.</p>
          <blockquote className="border-l-2 border-blue-500 pl-4 italic my-6 text-slate-800 dark:text-slate-200">
            “I write code like I'm the one who has to maintain it at 2am six months from now. Clean, typed, documented.”
          </blockquote>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-16 border-t border-slate-200/60 dark:border-slate-800/60">
        <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">(Hire Me)</span>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-1 mb-6">Let's build something great.</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">I'm currently available for freelance projects, contract work, and full-time positions.</p>
        
        <form className="space-y-4 max-w-xl" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Your Name</label>
            <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Email Address</label>
            <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-slate-400 mb-2">Message</label>
            <textarea placeholder="Tell me about your project..." rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:border-blue-500"></textarea>
          </div>
          <button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">SEND MESSAGE</button>
        </form>
      </section>
      
      {/* FOOTER */}
      <footer className="max-w-6xl mx-auto px-6 py-8 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
        <div>© 2026 Rehan Ansari. All rights reserved.</div>
        <div className="flex gap-4">
          <a href="mailto:rehan@rehanansari.dev" className="hover:text-slate-600 dark:hover:text-white">EMAIL</a>
          <a href="https://github.com/rehanansari" className="hover:text-slate-600 dark:hover:text-white">GITHUB</a>
          <a href="https://linkedin.com/in/rehanansari" className="hover:text-slate-600 dark:hover:text-white">LINKEDIN</a>
        </div>
      </footer>
    </div>
  );
}
