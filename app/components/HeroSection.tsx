import { Search } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-yellow-600/10 rounded-full blur-[120px] opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-900/10 rounded-full blur-[100px] opacity-30"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
            Live Supreme Court Updates
          </span>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium text-white tracking-tight mb-8 leading-tight">
          Legal Clarity, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-700">
            Delivered.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
          Access the most comprehensive database of Indian case law, statutes, and legal insights alongside advanced AI-powered analysis.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto group">
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 to-yellow-400 rounded-full opacity-30 group-hover:opacity-50 blur transition duration-500"></div>
          <div className="relative flex items-center bg-zinc-950 rounded-full border border-zinc-800 p-2 shadow-2xl">
            <div className="pl-6 text-zinc-500">
              <Search size={22} />
            </div>
            <input
              type="text"
              placeholder="Search by Case Name, Citation, or Legal Question..."
              className="w-full bg-transparent text-white px-4 py-3 focus:outline-none placeholder-zinc-600 text-lg"
            />
            <button className="bg-white text-black hover:bg-zinc-200 transition-colors px-8 py-3 rounded-full font-medium text-sm tracking-wide">
              Search
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm text-zinc-500">
          <span className="text-zinc-600">Trending:</span>
          <a href="#" className="hover:text-yellow-400 transition-colors border-b border-transparent hover:border-yellow-400/50">#Article370</a>
          <a href="#" className="hover:text-yellow-400 transition-colors border-b border-transparent hover:border-yellow-400/50">#SameSexMarriage</a>
          <a href="#" className="hover:text-yellow-400 transition-colors border-b border-transparent hover:border-yellow-400/50">#DataPrivacy</a>
        </div>
      </div>
    </section>
  );
}
