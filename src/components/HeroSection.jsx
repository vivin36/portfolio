import { ChevronRight, Code, Download } from 'lucide-react';
import iconMap from '../iconMap';

function HeroSection({ scrollY, isVisible, contact, resumeUrl, images, summary }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20"></div>
      <div
        className="absolute inset-0 opacity-20"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <img src={images.hero} alt="Developer workspace" className="w-full h-full object-cover" />
      </div>

      <div
        className={`relative z-10 text-center px-6 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100 animate-fade-in' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="animate-pulse mb-6">
          <div className="w-32 h-32 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full mx-auto flex items-center justify-center animate-scale-bounce">
            <Code className="w-16 h-16 text-white animate-bounce" />
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-4 animate-text-glow glow">
          {summary.name}
        </h1>
        <p className="text-2xl md:text-3xl text-gray-300 mb-6 font-light animate-fade-in">
          {summary.title}
        </p>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8 animate-fade-in">
          {summary.description}
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-8 text-gray-300">
          {contact.map((item, idx) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.text || item.link}
                className={`flex items-center gap-2 hover:text-purple-400 transition-colors duration-300 animate-fade-in-up`}
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                <span>
                  <Icon className="w-5 h-5 hover:animate-spin-fast" />
                </span>
                <span className="transition-transform duration-300 group-hover:scale-105">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-cyan-400 transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    item.text
                  )}
                </span>
              </div>
            );
          })}
        </div>

        <a
          href={resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-4 py-2 rounded-full flex items-center gap-2 mx-auto text-base hover:scale-110 transform transition-all duration-300 shadow-2xl hover:shadow-purple-500/25 w-1/2 justify-center animate-fade-in hover:animate-scale-bounce"
        >
          <Download className="w-4 h-4" />
          Download Resume
        </a>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronRight className="w-6 h-6 text-purple-400 rotate-90" />
      </div>
    </section>
  );
}

export default HeroSection;
