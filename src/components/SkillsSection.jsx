import { Code } from 'lucide-react';

function SkillsSection({ skills }) {
  return (
    <section>
      <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-12 text-center flex items-center justify-center gap-3">
        <Code className="w-8 h-8 text-purple-400" />
        Technical Arsenal
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(skills).map(([category, techs], idx) => (
          <div
            key={category}
            className={`group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/60 transition-all duration-500 hover:scale-105 animate-fade-in-up`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <h3 className="font-bold text-xl text-purple-300 mb-4 group-hover:text-cyan-300 transition-colors">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {techs.map((tech, techIdx) => (
                <span
                  key={tech}
                  className={`bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-200 px-3 py-1 rounded-full text-sm border border-purple-500/30 hover:border-purple-400 transition-all duration-300 hover:scale-110`}
                  style={{ animationDelay: `${techIdx * 50}ms` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
