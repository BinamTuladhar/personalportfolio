import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Binam Ratna Tuladhar
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-2">
            Full Stack Developer
          </p>
          <p className="text-lg text-slate-400">
            4th Year BTech Student
          </p>
        </div>

        <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Passionate about building scalable web applications and solving complex problems
          through clean, efficient code.
        </p>

        <div className="flex gap-6 justify-center mb-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-700 hover:bg-slate-600 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Github className="w-6 h-6 text-white" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-700 hover:bg-slate-600 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Linkedin className="w-6 h-6 text-white" />
          </a>
          <a
            href="mailto:binam@example.com"
            className="p-3 bg-slate-700 hover:bg-slate-600 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Mail className="w-6 h-6 text-white" />
          </a>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all duration-300 hover:scale-105"
        >
          Explore My Work
          <ChevronDown className="w-5 h-5" />
        </a>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-slate-400" />
      </div>
    </section>
  );
}
