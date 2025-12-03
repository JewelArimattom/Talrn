import DeveloperCard from './DeveloperCard.jsx';

export default function DeveloperList({ developers, isLoading }) {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-brand-primary/30 border-t-brand-primary" />
        <p className="text-sm font-medium text-slate-400">Loading developers...</p>
      </div>
    );
  }

  if (!developers.length) {
    return (
      <div className="card flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary/10">
          <svg className="h-8 w-8 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="mb-2 text-lg font-semibold text-white">No developers found</h3>
        <p className="max-w-sm text-sm text-slate-400">
          Try adjusting your filters or be the first to add a developer profile!
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-400">
          Showing <span className="font-semibold text-white">{developers.length}</span> developer{developers.length !== 1 ? 's' : ''}
        </p>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {developers.map((developer, index) => (
          <div key={developer.id} style={{ animationDelay: `${index * 100}ms` }} className="animate-slide-up">
            <DeveloperCard developer={developer} />
          </div>
        ))}
      </section>
    </div>
  );
}
