import { Award } from 'lucide-react';
import iconMap from '../iconMap';

function AccomplishmentsSection({ accomplishments }) {
  return (
    <section>
      <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-12 text-center flex items-center justify-center gap-3">
        <Award className="w-8 h-8 text-purple-400" />
        Key Achievements
      </h2>
      <div className="grid md:grid-cols-2 gap-6">
        {accomplishments.map(({ text, icon }, idx) => {
          const Icon = iconMap[icon];
          return (
            <div
              key={idx}
              className={`group flex items-start gap-4 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-500 hover:scale-105 animate-fade-in-up`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <div className="bg-gradient-to-r from-purple-500 to-cyan-500 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300 animate-pulse">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-gray-300 group-hover:text-white transition-colors animate-fade-in">
                {text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default AccomplishmentsSection;
