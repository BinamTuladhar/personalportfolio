import { Code, Server, Database, Flame, Lightbulb, Users, MessageSquare, Target, Rocket } from 'lucide-react';

const technicalSkills = [
  { name: 'React', icon: Code, color: 'bg-cyan-600' },
  { name: 'Node.js', icon: Server, color: 'bg-green-600' },
  { name: 'Express', icon: Server, color: 'bg-slate-600' },
  { name: 'MongoDB', icon: Database, color: 'bg-emerald-600' },
  { name: 'Firebase', icon: Flame, color: 'bg-orange-600' },
  { name: 'JavaScript', icon: Code, color: 'bg-yellow-600' },
  { name: 'Python', icon: Code, color: 'bg-blue-600' },
];

const softSkills = [
  { name: 'Problem Solving', icon: Lightbulb },
  { name: 'Team Collaboration', icon: Users },
  { name: 'Communication', icon: MessageSquare },
  { name: 'Critical Thinking', icon: Target },
  { name: 'Adaptability', icon: Rocket },
];

export default function Skills() {
  return (
    <section className="py-20 px-6 bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Skills & Expertise
        </h2>

        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">
            Technical Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {technicalSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 text-center"
                >
                  <div className={`${skill.color} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-slate-200 font-medium">{skill.name}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">
            Soft Skills
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {softSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 text-center"
                >
                  <div className="bg-slate-700 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <p className="text-slate-200 font-medium text-sm">{skill.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
