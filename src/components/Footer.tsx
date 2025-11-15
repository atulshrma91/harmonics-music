export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between text-xs text-gray-600">
        <p>
          © {new Date().getFullYear()} Harmonics Music. All rights reserved.
        </p>
        <p className="hidden sm:block">Built with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
}