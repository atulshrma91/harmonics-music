import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block size-6 rounded-md bg-indigo-600" />
          <span className="font-semibold text-gray-900">Harmonics Music</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-700">
          <Link href="/" className="hover:text-gray-900">Home</Link>
          <Link href="/tracks/t-101" className="hover:text-gray-900">Featured</Link>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900"
          >
            Docs
          </a>
        </nav>
      </div>
    </header>
  );
}