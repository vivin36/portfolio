import { Zap, Star } from 'lucide-react';

function ExperienceSection({ experience }) {
  return (
    <section>
      <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-12 text-center flex items-center justify-center gap-3 animate-fade-in">
        <Zap className="w-8 h-8 text-purple-400 animate-spin-slow" />
        Professional Journey
      </h2>
      <div className="space-y-12">
        {experience.map((job, idx) => (
          <div
            key={idx}
            className={`group relative animate-fade-in-left`}
            style={{ animationDelay: `${idx * 200}ms` }}
          >
            <div
              className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${job.color} rounded-full group-hover:w-2 transition-all duration-300`}
            ></div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg rounded-2xl p-8 ml-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-500 hover:scale-105">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-purple-300 group-hover:text-cyan-300 transition-colors">
                  {job.title}
                </h3>
                <span className="text-gray-400 bg-slate-700/50 px-3 py-1 rounded-full text-sm">
                  {job.period}
                </span>
              </div>
              <p className="text-gray-300 mb-6 text-lg">
                {job.company} - {job.location}
              </p>
              <div className="space-y-6">
                {job.projects.map((project, pidx) => (
                  <div
                    key={pidx}
                    className="bg-gradient-to-r from-slate-700/30 to-slate-800/30 rounded-xl p-6 hover:from-purple-500/10 hover:to-cyan-500/10 transition-all duration-300"
                  >
                    <h4 className="font-bold text-xl text-cyan-300 mb-3 flex items-center gap-2">
                      <Star className="w-5 h-5" />
                      {project.name}
                    </h4>
                    <p className="text-gray-300 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 px-3 py-1 rounded-full text-sm border border-green-500/30 hover:scale-110 transition-transform duration-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExperienceSection;
