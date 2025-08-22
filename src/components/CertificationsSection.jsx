import { Award, Book } from 'lucide-react';

function CertificationsSection({ certifications, education }) {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <section className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-500 hover:scale-105">
        <h2 className="text-2xl font-bold text-purple-300 mb-6 flex items-center gap-3">
          <Award className="w-6 h-6 text-purple-400" />
          Certifications
        </h2>
        <div className="space-y-3">
          {certifications.map((cert, idx) => (
            <div className="flex items-center gap-3" key={idx}>
              <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"></div>
              <span className="text-gray-300">{cert}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-500 hover:scale-105">
        <h2 className="text-2xl font-bold text-purple-300 mb-6 flex items-center gap-3">
          <Book className="w-6 h-6 text-purple-400" />
          Education & Languages
        </h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-cyan-300">{education.degree}</h3>
            <p className="text-gray-400">{education.field}</p>
          </div>
          <div>
            <h3 className="font-semibold text-cyan-300 mb-2">Languages</h3>
            <div className="space-y-1">
              {education.languages.map((lang, idx) => (
                <p className="text-gray-300" key={idx}>
                  {lang}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CertificationsSection;
