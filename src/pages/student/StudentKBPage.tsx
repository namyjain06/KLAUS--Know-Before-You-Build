import React, { useState, useEffect } from 'react';
import { Search, Filter, BookOpen, Layers, Cpu, ExternalLink } from 'lucide-react';

export const StudentKBPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'projects' | 'architectures' | 'components'>('projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [techFilter, setTechFilter] = useState('All');
  
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 5;

  useEffect(() => {
    setLoading(true);
    let endpoint = "";
    if (activeTab === "projects") {
      endpoint = "projects";
    } else if (activeTab === "architectures") {
      endpoint = "architectures";
    } else {
      endpoint = "components";
    }

    fetch(`http://localhost:8000/api/student/${endpoint}?q=${searchQuery}&page=${page}&limit=${limit}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setItems(data);
        } else {
          setItems([]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setItems([]);
        setLoading(false);
      });
  }, [activeTab, searchQuery, page]);

  // Handle tech filter locally for components tab
  const getFilteredComponents = () => {
    if (activeTab !== 'components') return items;
    return items.filter(c => {
      return techFilter === 'All' || c.technologies?.toLowerCase().includes(techFilter.toLowerCase()) || c.description?.toLowerCase().includes(techFilter.toLowerCase());
    });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(1); // Reset to page 1 on search
  };

  const handleTabChange = (tab: 'projects' | 'architectures' | 'components') => {
    setActiveTab(tab);
    setSearchQuery('');
    setPage(1);
  };

  const isNextDisabled = items.length < limit;

  return (
    <div className="max-w-4xl mx-auto w-full p-6 text-left space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Student Knowledge Base</h1>
        <p className="text-xs text-slate-500 mt-1">
          Explore public GitHub references, recommended architecture drafts, and reusable software adapters gathered during requirements audit scans.
        </p>
      </div>

      {/* Tabs list */}
      <div className="border-b border-slate-200 flex gap-4">
        <button
          onClick={() => handleTabChange('projects')}
          className={`pb-2.5 text-xs font-semibold border-b-2 px-1 flex items-center gap-1.5 transition-colors ${
            activeTab === 'projects' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookOpen size={14} />
          <span>Projects</span>
        </button>
        <button
          onClick={() => handleTabChange('architectures')}
          className={`pb-2.5 text-xs font-semibold border-b-2 px-1 flex items-center gap-1.5 transition-colors ${
            activeTab === 'architectures' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Layers size={14} />
          <span>Architectures</span>
        </button>
        <button
          onClick={() => handleTabChange('components')}
          className={`pb-2.5 text-xs font-semibold border-b-2 px-1 flex items-center gap-1.5 transition-colors ${
            activeTab === 'components' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Cpu size={14} />
          <span>Components</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-blue-500 bg-white"
          />
        </div>

        {activeTab === 'components' && (
          <div className="flex items-center gap-2">
            <Filter className="text-slate-400" size={14} />
            <select
              value={techFilter}
              onChange={(e) => setTechFilter(e.target.value)}
              className="border border-slate-200 rounded-lg py-2 px-3 text-xs focus:outline-none bg-white font-medium text-slate-700"
            >
              <option value="All">All Technologies</option>
              <option value="React">React</option>
              <option value="TypeScript">TypeScript</option>
              <option value="Node">Node.js</option>
              <option value="Python">Python</option>
            </select>
          </div>
        )}
      </div>

      {/* Content Renderers */}
      <div className="space-y-4">
        {loading ? (
          <div className="py-12 text-center text-slate-400 text-xs animate-pulse">
            Loading results...
          </div>
        ) : (
          <>
            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div className="space-y-4">
                {items.length > 0 ? (
                  items.map((proj) => (
                    <div key={proj.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-xs space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{proj.project_name}</span>
                          <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100">
                            {proj.domain || 'General'}
                          </span>
                        </div>
                        {proj.github_link && (
                          <span className="text-[10px] text-slate-400 font-medium">Link: {proj.github_link}</span>
                        )}
                      </div>
                      <p className="text-slate-650 leading-relaxed"><strong className="text-slate-700">Description:</strong> {proj.description}</p>
                      <p className="text-slate-605"><strong className="text-slate-700">Tech Stack:</strong> {proj.tech_stack}</p>
                      <div className="flex justify-end pt-1">
                        <a href={proj.github_link || "#"} target="_blank" rel="noreferrer" className="text-[10px] text-blue-600 font-semibold hover:underline inline-flex items-center gap-1">
                          <span>View GitHub Source</span>
                          <ExternalLink size={10} />
                        </a>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 bg-white border border-slate-200 rounded-xl text-center text-slate-400 text-xs">
                    No repositories found in Knowledge Base database.
                  </div>
                )}
              </div>
            )}

            {/* Architectures Tab */}
            {activeTab === 'architectures' && (
              <div className="space-y-4">
                {items.length > 0 ? (
                  items.map((arch) => (
                    <div key={arch.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4 text-xs">
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 block uppercase">Suggested Blueprint</span>
                        <h3 className="text-base font-bold text-slate-800 mt-0.5">{arch.name}</h3>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-2">
                        <div className="bg-slate-50 border border-slate-100 p-2.5 rounded text-center">
                          <span className="text-[9px] text-slate-400 font-semibold uppercase block">Frontend</span>
                          <span className="font-bold text-slate-800 text-xs block mt-0.5">{arch.frontend || 'Any'}</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 p-2.5 rounded text-center">
                          <span className="text-[9px] text-slate-400 font-semibold uppercase block">Backend</span>
                          <span className="font-bold text-slate-800 text-xs block mt-0.5">{arch.backend || 'Any'}</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 p-2.5 rounded text-center">
                          <span className="text-[9px] text-slate-400 font-semibold uppercase block">Database</span>
                          <span className="font-bold text-slate-800 text-xs block mt-0.5">{arch.database || 'Any'}</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 p-2.5 rounded text-center">
                          <span className="text-[9px] text-slate-400 font-semibold uppercase block">Deployment</span>
                          <span className="font-bold text-slate-800 text-xs block mt-0.5">{arch.deployment || 'Any'}</span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 bg-white border border-slate-200 rounded-xl text-center text-slate-400 text-xs">
                    No architecture recommendations loaded.
                  </div>
                )}
              </div>
            )}

            {/* Components Tab */}
            {activeTab === 'components' && (
              <div className="grid sm:grid-cols-2 gap-4">
                {getFilteredComponents().length > 0 ? (
                  getFilteredComponents().map((comp) => (
                    <div key={comp.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs text-xs flex flex-col justify-between hover:shadow-sm transition-all duration-200">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-slate-800 text-sm">{comp.component_name}</h4>
                          <span className="text-[9px] bg-slate-100 font-mono text-slate-500 px-1.5 py-0.5 rounded border border-slate-150">
                            {comp.category || 'Utility'}
                          </span>
                        </div>
                        <p className="text-slate-505 leading-relaxed text-[11px]">{comp.description}</p>
                      </div>
                      
                      <div className="border-t border-slate-100 mt-4 pt-3 flex justify-between items-center text-[10px] font-semibold">
                        <span className="text-slate-400">Target: Utility Helpers</span>
                        <button className="text-blue-600 hover:underline inline-flex items-center gap-0.5">
                          <span>Copy Import</span>
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="sm:col-span-2 py-12 bg-white border border-slate-200 rounded-xl text-center text-slate-400 text-xs">
                    No matching components.
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Pagination controls */}
      {!loading && items.length > 0 && (
        <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs font-semibold text-slate-500">
          <span>Showing page {page}</span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className={`px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors ${page === 1 ? 'opacity-50 pointer-events-none' : ''}`}
            >
              Previous
            </button>
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={isNextDisabled}
              className={`px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors ${isNextDisabled ? 'opacity-50 pointer-events-none' : ''}`}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
