export default function Newsletter() {
  return (
    <section className="py-20 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-serif text-3xl text-zinc-900 dark:text-white mb-4">
          Stay Ahead of the Curve
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-8">
          Get weekly summaries of landmark judgments, legislative updates, and legal tech trends delivered to your inbox.
        </p>

        <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-zinc-100 dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-lg px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:border-yellow-500 transition-colors"
          />
          <button
            type="submit"
            className="bg-black dark:bg-white text-white dark:text-black font-bold px-8 py-3 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
          >
            Subscribe
          </button>
        </form>
        <p className="text-xs text-zinc-500 mt-4">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
