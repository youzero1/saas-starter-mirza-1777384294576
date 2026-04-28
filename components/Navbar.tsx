import Link from 'next/link';
import { Briefcase, Plus } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-brand-700 font-bold text-lg hover:text-brand-800 transition-colors">
          <Briefcase className="w-6 h-6" />
          JobBoard
        </Link>
        <Link
          href="/listings/new"
          className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-xl hover:bg-brand-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Post a Job
        </Link>
      </div>
    </nav>
  );
}
