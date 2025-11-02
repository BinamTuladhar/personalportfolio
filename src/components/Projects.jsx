import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration. Built with React, Node.js, and MongoDB.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Real-Time Chat Application',
    description:
      'A real-time messaging platform with group chat functionality, file sharing, and online status indicators. Powered by Firebase and React.',
    tech: ['React', 'Firebase', 'JavaScript'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Task Management Dashboard',
    description:
      'An intuitive project management tool with drag-and-drop functionality, task assignments, and progress tracking. Features a clean, modern interface.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    color: 'from-purple-500 to-pink-500',
  },
];

export default function Projects() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-700 text-slate-200 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
