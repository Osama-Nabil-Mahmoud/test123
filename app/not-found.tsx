
import Link from 'next/link';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="bg-slate-100 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <FileQuestion size={48} className="text-slate-400" />
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4">Case Study Not Found</h1>
        <p className="text-slate-600 mb-10 max-w-md mx-auto">
          The project or page you're looking for might have been moved or doesn't exist in our current archives.
        </p>
        <Link 
          href="/" 
          className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all inline-block shadow-lg"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
