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
    <div className="min-h-[60vh] bg-surface-warm flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-2xl border border-line p-8 text-center shadow-sm">
        <div className="w-12 h-12 rounded-xl bg-brand-orange-subtle text-brand-orange flex items-center justify-center mx-auto mb-4">
          <Compass className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-ink-primary">{title}</h1>
        <p className="text-sm text-ink-secondary mt-2 leading-relaxed">
          {description}
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to={backTo}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            {backLabel}
          </Link>
          <Link
            to="/search/tours"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-line-strong text-sm font-semibold text-ink-primary hover:bg-surface-secondary transition-colors"
          >
            <Search className="w-4 h-4" />
            Explore Tours
          </Link>
        </div>
      </div>
    </div>
  );
};
