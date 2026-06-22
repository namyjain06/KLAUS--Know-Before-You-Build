import React, { useState, useEffect } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Search, Filter, Layers, Users, FileText, Database } from 'lucide-react';

export const EnterpriseKBPage: React.FC = () => {
  const { setupStatus } = useDemo();
  const [activeTab, setActiveTab] = useState<'github' | 'jira' | 'confluence' | 'experts'>('github');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 5;

  const isReady = setupStatus === 'ready';

  useEffect(() => {
    if (!isReady) return;
    setLoading(true);
    let endpoint = "";
    if (activeTab === "github") {
      endpoint = "github";
    } else if (activeTab === "jira") {
      endpoint = "jira";
    } else if (activeTab === "confluence") {
      endpoint = "confluence";
    } else {
      endpoint = "contributors";
    }

    fetch(`http://localhost:8000/api/enterprise/${endpoint}?q=${searchQuery}&page=${page}&limit=${limit}`)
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
  }, [activeTab, searchQuery, page, isReady]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(1); // Reset to page 1 on search
  };

  const handleTabChange = (tab: 'github' | 'jira' | 'confluence' | 'experts') => {
    setActiveTab(tab);
    setSearchQuery('');
    setPage(1);
  };

  const getFilteredExperts = () => {
    if (activeTab !== 'experts') return items;
    return items.filter(e => {
      const commits = e.commits || 0;
      const isCritical = commits >= 50;
      return roleFilter === 'All' || 
             (roleFilter === 'Critical' && isCritical) ||
             (roleFilter === 'Secondary' && !isCritical);
    });
  };

  const isNextDisabled = items.length < limit;

  return (
    <div className="max-w-4xl mx-auto w-full p-6 text-left space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Enterprise Knowledge Base</h1>
        <p className="text-xs text-slate-550 mt-1">
          Search indexed organizational data streams across Git commits, Jira sprint cards, Confluence design pages, and expert directories.
        </p>
      </div>

      {!isReady ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
            <Search size={22} />
          </div>
          <h3 className="text-base font-bold text-slate-900">Knowledge Base Incomplete</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Please run setup imports inside the Organization Setup page to compile search indices.
          </p>
        </div>
      ) : (
        <>
          {/* Tabs header */}
          <div className="border-b border-slate-200 flex gap-4">
            <button
              onClick={() => handleTabChange('github')}
              className={`pb-2.5 text-xs font-semibold border-b-2 px-1 flex items-center gap-1.5 transition-colors ${
                activeTab === 'github' 
                  ? 'border-blue-600 text-blue-600' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Database size={14} />
              <span>GitHub Repos</span>
            </button>
            <button
              onClick={() => handleTabChange('jira')}
              className={`pb-2.5 text-xs font-semibold border-b-2 px-1 flex items-center gap-1.5 transition-colors ${
                activeTab === 'jira' 
                  ? 'border-blue-600 text-blue-600' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <FileText size={14} />
              <span>Jira Issues</span>
            </button>
            <button
              onClick={() => handleTabChange('confluence')}
              className={`pb-2.5 text-xs font-semibold border-b-2 px-1 flex items-center gap-1.5 transition-colors ${
                activeTab === 'confluence' 
                  ? 'border-blue-600 text-blue-600' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Layers size={14} />
              <span>Confluence</span>
            </button>
            <button
              onClick={() => handleTabChange('experts')}
              className={`pb-2.5 text-xs font-semibold border-b-2 px-1 flex items-center gap-1.5 transition-colors ${
                activeTab === 'experts' 
                  ? 'border-blue-600 text-blue-600' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Users size={14} />
              <span>Experts Map</span>
            </button>
          </div>

          {/* Search bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input
                type="text"
                placeholder={`Search index for ${activeTab}...`}
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-blue-500 bg-white"
              />
            </div>

            {activeTab === 'experts' && (
              <div className="flex items-center gap-2">
                <Filter className="text-slate-400" size={14} />
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="border border-slate-200 rounded-lg py-2 px-3 text-xs focus:outline-none bg-white font-medium text-slate-700"
                >
                  <option value="All">All Dependency States</option>
                  <option value="Critical">Critical Silo (&gt;=50 commits)</option>
                  <option value="Secondary">Secondary Dev (&lt;50 commits)</option>
                </select>
              </div>
            )}
          </div>

          {/* Tab contents */}
          <div className="space-y-4">
            {loading ? (
              <div className="py-12 text-center text-slate-400 text-xs animate-pulse">
                Searching index...
              </div>
            ) : (
              <>
                {/* GitHub Tab */}
                {activeTab === 'github' && (
                  <div className="space-y-4">
                    {items.length > 0 ? (
                      items.map(repo => (
                        <div key={repo.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-xs space-y-3">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 text-sm">{repo.repo_name}</span>
                              <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold px-2 py-0.5 rounded-full">
                                INDEXED
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium">Language: {repo.language} • {repo.stars} stars</span>
                          </div>
                          <p className="text-slate-650 leading-relaxed"><strong className="text-slate-700 font-semibold">Repository Description:</strong> {repo.description}</p>
                        </div>
                      ))
                    ) : (
                      <div className="py-12 bg-white border border-slate-200 rounded-xl text-center text-slate-400 text-xs">
                        No repositories found matching search query.
                      </div>
                    )}
                  </div>
                )}

                {/* Jira Issues Tab */}
                {activeTab === 'jira' && (
                  <div className="space-y-4">
                    {items.length > 0 ? (
                      items.map(ticket => (
                        <div key={ticket.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-xs space-y-3">
                          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                            <span className="font-bold text-slate-800 text-sm">Project: {ticket.project_name}</span>
                            <span className="text-[10px] bg-slate-100 font-mono text-slate-500 px-2 py-0.5 rounded">Status: {ticket.status}</span>
                          </div>
                          <p className="text-slate-650 leading-relaxed"><strong className="text-slate-700">Project Description:</strong> {ticket.description}</p>
                          <p className="text-slate-600 font-mono">Started in: {ticket.start_year}</p>
                        </div>
                      ))
                    ) : (
                      <div className="py-12 bg-white border border-slate-200 rounded-xl text-center text-slate-400 text-xs">
                        No Jira projects found matching query.
                      </div>
                    )}
                  </div>
                )}

                {/* Confluence Tab */}
                {activeTab === 'confluence' && (
                  <div className="space-y-4">
                    {items.length > 0 ? (
                      items.map(doc => (
                        <div key={doc.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-xs space-y-3">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900 text-sm">Article: {doc.title}</span>
                              <span className="bg-blue-50 text-blue-700 border border-blue-150 text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                                WIKI
                              </span>
                            </div>
                          </div>
                          <p className="text-slate-500 leading-relaxed text-[11px]"><strong className="text-slate-700">Summary:</strong> {doc.summary}</p>
                          <div className="bg-slate-50 border border-slate-150 p-2.5 rounded text-[11px] text-slate-600 leading-relaxed whitespace-pre-line">
                            {doc.content}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-12 bg-white border border-slate-200 rounded-xl text-center text-slate-400 text-xs">
                        No Confluence documents found matching query.
                      </div>
                    )}
                  </div>
                )}

                {/* Experts Map Tab */}
                {activeTab === 'experts' && (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {getFilteredExperts().length > 0 ? (
                      getFilteredExperts().map(expert => {
                        const commits = expert.commits || 0;
                        const isCritical = commits >= 50;
                        return (
                          <div key={expert.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs text-xs flex flex-col justify-between hover:shadow-sm transition-all duration-200">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <h4 className="font-bold text-slate-800 text-sm">{expert.contributor}</h4>
                                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                                  isCritical 
                                    ? 'bg-rose-50 text-rose-700 border-rose-100 animate-pulse' 
                                    : 'bg-slate-50 text-slate-650 border-slate-200'
                                }`}>
                                  {isCritical ? 'Critical Silo' : 'Stable Dev'}
                                </span>
                              </div>
                              <p className="text-slate-500 leading-relaxed text-[11px]"><strong className="text-slate-700 font-semibold">Active Repository:</strong> Repository {expert.repo_id}</p>
                            </div>

                            <div className="border-t border-slate-100 mt-4 pt-3 flex justify-between items-center text-[10px]">
                              <span className="text-slate-400">Jira Projects count: {expert.projects}</span>
                              <span className="font-bold text-slate-700">{expert.commits} commits • {expert.pr_reviews} reviews</span>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="sm:col-span-2 py-12 bg-white border border-slate-200 rounded-xl text-center text-slate-400 text-xs">
                        No experts found in developer registry.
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
        </>
      )}
    </div>
  );
};
