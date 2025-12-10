export default function Footer() {
  return (
    <footer className="bg-black text-zinc-500 py-8 border-t border-zinc-900 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm">
          &copy; {new Date().getFullYear()} Law & Verdict. All rights reserved.
        </div>
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-yellow-500 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-yellow-500 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-yellow-500 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
