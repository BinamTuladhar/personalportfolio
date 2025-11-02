import { GraduationCap, Code2, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-blue-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Education</h3>
            <p className="text-slate-300">
              Currently pursuing BTech (4th Year), building a strong foundation in
              computer science and software engineering principles.
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-green-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Code2 className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Development</h3>
            <p className="text-slate-300">
              Experienced in full-stack development with modern technologies,
              creating responsive and user-friendly applications.
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105">
            <div className="bg-purple-600 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">Problem Solver</h3>
            <p className="text-slate-300">
              Passionate about tackling complex challenges and delivering efficient,
              scalable solutions that make a real impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
