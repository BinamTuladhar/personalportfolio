import { Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-20 px-6 bg-slate-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Get In Touch
        </h2>

        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-8 md:p-12">
          <p className="text-lg text-slate-300 mb-10 text-center">
            I'm always open to discussing new projects, creative ideas, or opportunities
            to be part of your vision.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-10">
            <a
              href="mailto:binam@example.com"
              className="flex items-center gap-4 p-4 bg-slate-700 rounded-xl hover:bg-slate-600 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="bg-blue-600 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Email</p>
                <p className="text-white font-medium">binam.tuladhar@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:+1234567890"
              className="flex items-center gap-4 p-4 bg-slate-700 rounded-xl hover:bg-slate-600 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="bg-green-600 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Phone</p>
                <p className="text-white font-medium">+91 7204774732</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-slate-700 rounded-xl">
              <div className="bg-purple-600 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Location</p>
                <p className="text-white font-medium">Available for Remote</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-slate-700 rounded-xl">
              <div className="flex gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-600 p-3 rounded-lg hover:bg-slate-500 transition-colors"
                >
                  <Github className="w-6 h-6 text-white" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-600 p-3 rounded-lg hover:bg-slate-500 transition-colors"
                >
                  <Linkedin className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>
          </div>

          <div className="text-center">
            <a
              href="mailto:binam@example.com"
              className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all duration-300 hover:scale-105"
            >
              Send Me a Message
            </a>
          </div>
        </div>

        <footer className="mt-12 text-center text-slate-400">
          <p>© 2025 Binam Ratna Tuladhar. Built with React & Tailwind CSS.</p>
        </footer>
      </div>
    </section>
  );
}
