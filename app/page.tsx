import HeroSection from "./components/HeroSection";
import VerdictCard from "./components/VerdictCard";
import NewsTicker from "./components/NewsTicker";
import AIPreviewSection from "./components/AIPreviewSection";
import Newsletter from "./components/Newsletter";

const verdicts = [
  {
    title:
      "Accident Compensation: SC allows Tribunals to award more than claimed for just compensation, based on evidence.",
    imageSrc: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800",
  },
  {
    title:
      "SC: Motor Accident Compensation Must Include All Income Sources, Age-Based Multiplier, and Full Consortium.",
    imageSrc: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=800",
  },
  {
    title:
      "Supreme Court Scraps Recommendation Pre-condition for Cooperative Property Stamp Duty Exemption, Citing Irrelevance.",
    imageSrc: "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?auto=format&fit=crop&q=80&w=800",
  },
  {
    title:
      "Supreme Court: Conditional GPF Nomination Invalidated by Marriage; Funds Distributed to Eligible Family Members.",
    imageSrc: "https://images.unsplash.com/photo-1593115057322-e94b77572f20?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black selection:bg-yellow-500/30">
      <HeroSection />
      <NewsTicker />

      {/* Latest Verdicts Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-2">
              Latest Verdicts
            </h2>
            <p className="text-zinc-400">
              Stay updated with the most recent judgments from the Supreme Court.
            </p>
          </div>
          <button className="px-6 py-2 border border-zinc-700 rounded-full text-zinc-300 hover:text-white hover:border-yellow-500 transition-colors text-sm font-medium">
            View All Judgments
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {verdicts.map((verdict, index) => (
            <VerdictCard
              key={index}
              title={verdict.title}
              imageSrc={verdict.imageSrc}
            />
          ))}
        </div>
      </section>

      {/* Feature/Promo Section */}
      <AIPreviewSection />
      
      <Newsletter />
    </main>
  );
}
