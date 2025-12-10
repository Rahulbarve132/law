import { Bot, Sparkles, MessageSquare } from "lucide-react";

export default function AIPreviewSection() {
  return (
    <section className="relative py-24 overflow-hidden border-t border-zinc-800 bg-zinc-950">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-600/5 rounded-full blur-[100px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
              <Sparkles size={14} className="text-yellow-500" />
              <span className="text-xs font-bold text-yellow-500 uppercase tracking-widest">
                AI-Powered Analysis
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">
              Research Case Law <br />
              <span className="text-zinc-500">at the Speed of Thought.</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Stop sifting through hundreds of pages. Explain your legal query in plain English, and let our AI synthesize relevant judgments, statutes, and citations instantly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">
                <Bot size={18} /> Try AI Search
              </button>
              <button className="px-8 py-3 bg-transparent border border-zinc-700 text-white font-semibold rounded-full hover:border-zinc-500 transition-colors">
                View Demo
              </button>
            </div>
          </div>

          <div className="relative">
            {/* Mock Chat Interface */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
               {/* Decorative header */}
               <div className="flex items-center gap-2 mb-6 border-b border-zinc-800 pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
               </div>

               {/* Messages */}
               <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-zinc-700 flex-shrink-0 flex items-center justify-center">
                      <UserIcon />
                    </div>
                    <div className="flex-1">
                      <div className="bg-zinc-800 rounded-lg rounded-tl-none p-4 text-zinc-300 text-sm">
                        Find precedents regarding "Right to be Forgotten" in India.
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-600 to-yellow-400 flex-shrink-0 flex items-center justify-center">
                      <Bot size={16} className="text-black" />
                    </div>
                    <div className="flex-1">
                      <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-lg rounded-tl-none p-4 text-zinc-300 text-sm">
                        <p className="mb-3"><span className="text-white font-bold">Analysis found:</span> The Right to be Forgotten is recognized as part of the Right to Privacy under Article 21, following the <span className="text-yellow-500 underline decoration-yellow-500/30">K.S. Puttaswamy v. Union of India</span> judgment (2017).</p>
                        <div className="bg-black/50 p-3 rounded border border-zinc-700/50 flex items-center justify-between">
                           <span className="text-xs text-zinc-500">K.S. Puttaswamy v. Union of India</span>
                           <span className="text-xs text-yellow-500 font-bold">View Full Judgment</span>
                        </div>
                      </div>
                    </div>
                  </div>
               </div>
            </div>
            
            {/* Background elements for depth */}
            <div className="absolute -z-10 -bottom-10 -right-10 w-40 h-40 bg-blue-500/20 rounded-full blur-[60px]"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function UserIcon() {
  return (
    <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}
