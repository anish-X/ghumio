import React from 'react';
import { Link } from 'react-router';
import { Compass, Home, Search } from 'lucide-react';

interface NotFoundPageProps {
  title?: string;
  description?: string;
  backTo?: string;
  backLabel?: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  title = 'Page not found',
  description = "The page or travel listing you're looking for doesn't exist or may have been moved.",
  backTo = '/',
  backLabel = 'Back to Home',
}) => {
  return (
    <div className="min-h-[60vh] bg-[#FFFCF7] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-2xl border border-[#E8EAF0] p-8 text-center shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-[#FFF4EE] text-[#F45B18] flex items-center justify-center mx-auto mb-4">
          <Compass className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-[#101D45]">{title}</h1>
        <p className="text-sm text-[#657084] mt-2 leading-relaxed">
          {description}
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to={backTo}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#F45B18] hover:bg-[#DF4810] text-white text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            {backLabel}
          </Link>
          <Link
            to="/search/tours"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#D7DBE5] text-sm font-semibold text-[#101D45] hover:bg-[#F7F8FA] transition-colors"
          >
            <Search className="w-4 h-4" />
            Explore Tours
          </Link>
        </div>
      </div>
    </div>
  );
};
