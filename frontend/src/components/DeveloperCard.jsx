import { useState } from 'react';
import Modal from './Modal.jsx';

export default function DeveloperCard({ developer }) {
  const [open, setOpen] = useState(false);

  const initials = developer.name
    .split(' ')
    .map((p) => p.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();

  function handleOpen() {
    setOpen(true);
  }

  return (
    <>
      <article onClick={handleOpen} className="card group relative cursor-pointer overflow-hidden">
        <header className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="avatar"
              title={developer.name}
              aria-hidden
              style={{ backgroundImage: 'linear-gradient(135deg, rgba(191,9,47,0.9), rgba(19,36,64,0.9))' }}
            >
              <span className="text-lg font-bold">{initials}</span>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-brand-primary">
                {developer.name}
              </h3>
              <p className="mt-1 text-sm text-slate-400 capitalize">{developer.role.replace('-', ' ')}</p>
            </div>
          </div>

          <div className="badge-primary shrink-0">
            <svg className="mr-1 h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {developer.experience} yrs
          </div>
        </header>

        <div className="mb-4">
          <h4 className="mb-2 flex items-center text-xs font-semibold uppercase tracking-wider text-slate-400">
            Tech Stack
          </h4>
          <ul className="flex flex-wrap gap-2">
            {developer.techStack.map((tech, index) => (
              <li key={tech} className="badge-secondary" style={{ animationDelay: `${index * 50}ms` }}>
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <footer className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-500">
          <span>
            Added {new Date(developer.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
          <button onClick={handleOpen} className="btn-ghost ml-2">
            View
          </button>
        </footer>
      </article>

      <Modal open={open} onClose={() => setOpen(false)} title={developer.name}>
        <div className="flex items-center gap-4">
          <div className="avatar h-16 w-16 flex-shrink-0" style={{ backgroundImage: 'linear-gradient(135deg, rgba(191,9,47,0.9), rgba(19,36,64,0.9))' }}>
            <span className="text-xl font-bold">{initials}</span>
          </div>
          <div>
            <p className="text-sm text-slate-300">Role: <span className="font-semibold text-white">{developer.role.replace('-', ' ')}</span></p>
            <p className="mt-1 text-sm text-slate-300">Experience: <span className="font-semibold text-white">{developer.experience} years</span></p>
            <p className="mt-1 text-sm text-slate-300">Added: <span className="font-semibold text-white">{new Date(developer.createdAt).toLocaleString()}</span></p>
          </div>
        </div>

        <div className="mt-4">
          <h4 className="mb-2 text-sm font-semibold text-white">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {developer.techStack.map((t) => (
              <span key={t} className="badge-secondary">{t}</span>
            ))}
          </div>
        </div>

        {developer.notes && (
          <div className="mt-4">
            <h4 className="mb-2 text-sm font-semibold text-white">Notes</h4>
            <p className="text-sm text-slate-300">{developer.notes}</p>
          </div>
        )}
      </Modal>
    </>
  );
}
