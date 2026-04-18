export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 relative z-10 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Nuvusetty Lakshmi Suhas. All rights reserved.</p>
        <p className="mt-4 md:mt-0">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
