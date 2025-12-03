import { useCallback, useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import DeveloperForm from './components/DeveloperForm.jsx';
import Filters from './components/Filters.jsx';
import DeveloperList from './components/DeveloperList.jsx';
import api from './lib/api.js';

const defaultFilters = {
  role: '',
  tech: ''
};

export default function App() {
  const [developers, setDevelopers] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState('home');

  const fetchDevelopers = useCallback(async (activeFilters = defaultFilters) => {
    setIsLoading(true);
    try {
      const params = {};
      if (activeFilters.role) {
        params.role = activeFilters.role;
      }
      if (activeFilters.tech) {
        params.tech = activeFilters.tech;
      }

      const response = await api.get('/developers', { params });
      setDevelopers(response.data);
    } catch (error) {
      console.error(error);
      toast.error('Unable to fetch developers. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDevelopers(filters);
  }, [filters, fetchDevelopers]);

  async function handleCreateDeveloper(payload) {
    try {
      await api.post('/developers', payload);
      toast.success('Developer added successfully!');
      await fetchDevelopers(filters);
    } catch (error) {
      if (error.response?.data?.errors?.length) {
        error.response.data.errors.forEach((message) => toast.error(message));
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Failed to save developer. Please try again.');
      }
      throw error;
    }
  }

  function handleFiltersChange(updatedFilters) {
    setFilters(updatedFilters);
  }

  return (
    <div className="flex min-h-screen flex-col text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-dark/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary glow-primary">
              <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white">Talrn</span>
              <span className="text-brand-primary">.</span>
            </span>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            <button
              onClick={() => setPage('home')}
              className={`btn-ghost ${page === 'home' ? 'bg-white/10 text-white' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => setPage('add')}
              className={`btn-ghost ${page === 'add' ? 'bg-white/10 text-white' : ''}`}
            >
              Add Developer
            </button>
            <button
              onClick={() => setPage('search')}
              className={`btn-ghost ${page === 'search' ? 'bg-white/10 text-white' : ''}`}
            >
              Search
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <a href="https://github.com/JewelArimattom?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn-ghost" title="GitHub">
                <svg className="h-5 w-5 text-slate-200" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.75-1.56-2.56-.29-5.26-1.28-5.26-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 012.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.77.12 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.71 5.39-5.29 5.67.42.36.8 1.08.8 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12 24 5.73 18.27.5 12 .5z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/jewel-thomas50/" target="_blank" rel="noopener noreferrer" className="btn-ghost" title="LinkedIn">
                <svg className="h-5 w-5 text-slate-200" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667h-3.554V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065z"/></svg>
              </a>
              <button onClick={() => setPage('add')} className="btn-primary">
                <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Developer
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="flex items-center justify-center gap-2 border-t border-white/5 px-4 py-2 md:hidden">
          <button
            onClick={() => setPage('home')}
            className={`btn-ghost flex-1 ${page === 'home' ? 'bg-white/10' : ''}`}
          >
            Home
          </button>
          <button
            onClick={() => setPage('add')}
            className={`btn-ghost flex-1 ${page === 'add' ? 'bg-white/10' : ''}`}
          >
            Add
          </button>
          <button
            onClick={() => setPage('search')}
            className={`btn-ghost flex-1 ${page === 'search' ? 'bg-white/10' : ''}`}
          >
            Search
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 py-10">
          {page === 'home' && (
            <div className="animate-fade-in">
              {/* Hero Section */}
              <section className="mb-16 text-center">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-1.5 text-sm text-brand-accent">
                  <span className="h-2 w-2 animate-pulse-soft rounded-full bg-brand-primary" />
                  Now connecting 10,000+ developers
                </div>
                <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                  Find & Connect with
                  <span className="text-gradient block">Top Developers</span>
                </h1>
                <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400">
                  Discover talented developers, showcase your skills, and build meaningful connections in the tech community.
                </p>
                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <button onClick={() => setPage('add')} className="btn-primary w-full sm:w-auto">
                    <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                    Add Your Profile
                  </button>
                  <button onClick={() => setPage('search')} className="btn-secondary w-full sm:w-auto">
                    <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Browse Developers
                  </button>
                </div>
              </section>

              {/* Features Grid */}
              <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="card group">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary/20 text-brand-primary transition-transform duration-300 group-hover:scale-110">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">Developer Profiles</h3>
                  <p className="text-sm text-slate-400">Create your profile showcasing your skills, experience, and tech stack.</p>
                </div>

                <div className="card group">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary/20 text-brand-primary transition-transform duration-300 group-hover:scale-110">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">Smart Search</h3>
                  <p className="text-sm text-slate-400">Filter by role or technology to find the perfect developer match.</p>
                </div>

                <div className="card group sm:col-span-2 lg:col-span-1">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-brand-primary/20 text-brand-primary transition-transform duration-300 group-hover:scale-110">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">Fast & Reliable</h3>
                  <p className="text-sm text-slate-400">Built with modern tech stack for blazing-fast performance.</p>
                </div>
              </section>

              {/* Stats Section */}
              <section className="mt-16 grid gap-6 sm:grid-cols-3">
                <div className="text-center">
                  <div className="text-4xl font-bold text-brand-primary">{developers.length}+</div>
                  <div className="mt-1 text-sm text-slate-400">Developers Listed</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-brand-primary">3</div>
                  <div className="mt-1 text-sm text-slate-400">Role Categories</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-brand-primary">∞</div>
                  <div className="mt-1 text-sm text-slate-400">Possibilities</div>
                </div>
              </section>
            </div>
          )}

          {page === 'add' && (
            <div className="animate-slide-up">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold">Add Your Profile</h2>
                <p className="mt-2 text-slate-400">Join our community of talented developers</p>
              </div>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <DeveloperForm onCreate={async (payload) => { await handleCreateDeveloper(payload); setPage('search'); }} />
                </div>
                <div className="lg:col-span-2">
                  <div className="card">
                    <h3 className="mb-4 text-lg font-semibold">Tips for a Great Profile</h3>
                    <ul className="space-y-3 text-sm text-slate-400">
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/20 text-xs text-brand-primary">1</span>
                        Use your full professional name
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/20 text-xs text-brand-primary">2</span>
                        List technologies separated by commas (e.g., React, Node.js, PostgreSQL)
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/20 text-xs text-brand-primary">3</span>
                        Choose the role that best describes your expertise
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/20 text-xs text-brand-primary">4</span>
                        Be accurate about your years of experience
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {page === 'search' && (
            <div className="animate-fade-in">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold">Browse Developers</h2>
                <p className="mt-2 text-slate-400">Filter by role or search by technology</p>
              </div>
              <Filters filters={filters} onChange={handleFiltersChange} />
              <div className="mt-6">
                <DeveloperList developers={developers} isLoading={isLoading} />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-brand-dark/50">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-primary">
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <span className="text-lg font-bold">Talrn</span>
              </div>
              <p className="text-sm text-slate-400">
                Connecting developers with opportunities. Build your profile and get discovered.
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setPage('home')} className="text-slate-400 transition hover:text-white">Home</button></li>
                <li><button onClick={() => setPage('add')} className="text-slate-400 transition hover:text-white">Add Developer</button></li>
                <li><button onClick={() => setPage('search')} className="text-slate-400 transition hover:text-white">Search</button></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">Tech Stack</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="text-slate-400">React + Vite</span></li>
                <li><span className="text-slate-400">Node.js + Express</span></li>
                <li><span className="text-slate-400">MongoDB Atlas</span></li>
              </ul>
            </div>
          </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} Talrn. Built for the assessment task.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/JewelArimattom?tab=repositories" target="_blank" rel="noopener noreferrer" className="text-slate-400 transition hover:text-brand-primary" title="GitHub">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.75-1.56-2.56-.29-5.26-1.28-5.26-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 012.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.77.12 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.71 5.39-5.29 5.67.42.36.8 1.08.8 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12 24 5.73 18.27.5 12 .5z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/jewel-thomas50/" target="_blank" rel="noopener noreferrer" className="text-slate-400 transition hover:text-brand-primary" title="LinkedIn">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover={false}
        theme="dark"
        toastStyle={{ backgroundColor: '#132440', border: '1px solid rgba(255,255,255,0.1)' }}
      />
    </div>
  );
}
