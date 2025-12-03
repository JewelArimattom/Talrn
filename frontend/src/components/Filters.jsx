const roles = [
  { label: 'All roles', value: '' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Full-Stack', value: 'full-stack' }
];

export default function Filters({ filters, onChange }) {
  function handleRoleChange(event) {
    onChange({ ...filters, role: event.target.value });
  }

  function handleTechChange(event) {
    onChange({ ...filters, tech: event.target.value });
  }

  function handleClear() {
    onChange({ role: '', tech: '' });
  }

  const hasFilters = filters.role || filters.tech;

  return (
    <section className="card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Filters</h3>
          <p className="text-sm text-slate-400">Narrow down your search</p>
        </div>
        {hasFilters && (
          <button
            onClick={handleClear}
            className="btn-ghost text-xs text-brand-primary hover:text-brand-accent"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <div className="flex-1">
          <label htmlFor="roleFilter" className="input-label">
            <svg className="mr-1.5 inline h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Filter by role
          </label>
          <select
            id="roleFilter"
            value={filters.role}
            onChange={handleRoleChange}
            className="input-field"
          >
            {roles.map((option) => (
              <option key={option.value} value={option.value} className="bg-brand-dark">
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label htmlFor="techFilter" className="input-label">
            <svg className="mr-1.5 inline h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search by technology
          </label>
          <div className="relative">
            <input
              id="techFilter"
              type="search"
              value={filters.tech}
              onChange={handleTechChange}
              placeholder="e.g. React, Python, AWS..."
              className="input-field pl-12"
              aria-label="Search by technology"
            />
            <svg
              className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
