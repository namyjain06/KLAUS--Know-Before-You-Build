import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Trash2, CheckCircle, Info } from 'lucide-react';

export const EnterpriseSettingsPage: React.FC = () => {
  const { 
    activeEnterpriseProject, 
    loadEnterpriseDemo, 
    resetDemoData, 
    enterpriseCompaniesList 
  } = useDemo();
  
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState('FinPay Technologies');
  const [savedName, setSavedName] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedName(true);
    setTimeout(() => setSavedName(false), 2000);
  };

  const handleLoadDemo = (id: string) => {
    loadEnterpriseDemo(id);
    const c = enterpriseCompaniesList.find(comp => comp.id === id);
    if (c) {
      setCompanyName(c.name);
    }
    navigate('/enterprise/dashboard');
  };

  const handleDeleteWorkspace = () => {
    if (window.confirm('Are you sure you want to delete this workspace? This will erase all ingested organizational data.')) {
      resetDemoData();
      navigate('/workspace');
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full p-6 text-left space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Workspace Settings</h1>
        <p className="text-xs text-slate-500 mt-1">
          Manage enterprise data indexes, name scopes, and database pipelines.
        </p>
      </div>

      {/* Organization Properties */}
      <Card title="Organization Properties" subtitle="Rename workspace organization scopes.">
        <form onSubmit={handleSaveName} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-700 block">Company Name</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="max-w-md w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
              />
              <button 
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors shrink-0"
              >
                Save Changes
              </button>
            </div>
            {savedName && (
              <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                <CheckCircle size={10} />
                <span>Company name updated successfully!</span>
              </span>
            )}
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100 mt-4">
            <label className="font-semibold text-slate-700 block">Workspace Theme</label>
            <div className="inline-flex items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-lg max-w-md text-[11px] text-slate-500">
              <Info size={14} className="text-slate-400 shrink-0" />
              <span>Theme is locked to **Pure White / Light Mode** as per KLAUS design specification. Dark mode configurations are disabled.</span>
            </div>
          </div>
        </form>
      </Card>

      {/* Load Demo Data */}
      <Card title="Load Enterprise Demos" subtitle="Preload organizational metrics.">
        <div className="space-y-4 text-xs">
          <p className="text-slate-500 leading-relaxed max-w-md">
            Instantly ingest Mock Git branch logs, Jira tickets, and Confluence articles to preview reports.
          </p>
          <div className="flex flex-wrap gap-3">
            {enterpriseCompaniesList.map((company) => (
              <button
                key={company.id}
                onClick={() => handleLoadDemo(company.id)}
                className={`px-4 py-2.5 rounded-lg border text-xs font-semibold transition-all ${
                  activeEnterpriseProject
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                }`}
              >
                🏢 Ingest {company.name} Demo Data
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card title="Danger Zone" subtitle="Perform high-risk workspace actions.">
        <div className="space-y-4 text-xs">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border border-rose-100 bg-rose-50/10 rounded-xl gap-4">
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Delete Workspace</h4>
              <p className="text-slate-500 text-[11px] leading-relaxed mt-0.5 max-w-sm">
                This will wipe out all ingested organizational data, commit caches, Jira board statistics, and similarity indexes.
              </p>
            </div>
            <button
              onClick={handleDeleteWorkspace}
              className="flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 px-4 py-2.5 rounded-lg font-semibold transition-colors shrink-0"
            >
              <Trash2 size={14} />
              <span>Delete Workspace</span>
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};
