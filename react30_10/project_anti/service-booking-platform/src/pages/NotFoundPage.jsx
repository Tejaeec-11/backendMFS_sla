import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#FFFFFF] px-4 py-16">
      <div className="max-w-md border border-[#E5E5E5] bg-[#F7F7F7] p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#737373]">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#171717]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#737373]">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FFFFFF]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
          <Link
            to="/services"
            className="border border-[#E5E5E5] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#171717] hover:bg-[#F2F2F2]"
          >
            Browse Services
          </Link>
        </div>
      </div>
    </div>
  );
}
