import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Trash2, CheckCircle, Info } from 'lucide-react';

export const StudentSettingsPage: React.FC = () => {
  const { 
    activeStudentProject, 
    loadStudentDemo, 
    resetDemoData, 
    studentProjectsList 
  } = useDemo();
  
  const navigate = useNavigate();
  const [workspaceName, setWorkspaceName] = useState('Smart Parking Dev Group');
  const [savedName, setSavedName] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedName(true);
    setTimeout(() => setSavedName(false), 2000);
  };

  const handleLoadDemo = (id: string) => {
    loadStudentDemo(id);
    const p = studentProjectsList.find(proj => proj.id === id);
    if (p) {
      setWorkspaceName(p.name + ' Sandbox');
    }
    navigate('/student/dashboard');
  };

  const handleDeleteWorkspace = () => {
    if (window.confirm('Are you sure you want to delete this workspace? This will erase the current sandbox state.')) {
      resetDemoData();
      navigate('/workspace');
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full p-6 text-left space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Workspace Settings</h1>
        <p className="text-xs text-slate-500 mt-1">
          Configure sandbox environments, load mock assignments, and manage local data registers.
        </p>
      </div>

      {/* General Config Card */}
      <Card title="Workspace Settings" subtitle="Configure core properties of your current workspace.">
        <form onSubmit={handleSaveName} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-700 block">Workspace Name</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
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
                <span>Workspace name updated successfully!</span>
              </span>
            )}
          </div>

          <div className="space-y-1 pt-2 border-t border-slate-100 mt-4">
            <label className="font-semibold text-slate-700 block">Style Customization</label>
            <div className="inline-flex items-center gap-2 p-2.5 bg-slate-50 border border-slate-200 rounded-lg max-w-md text-[11px] text-slate-500">
              <Info size={14} className="text-slate-400 shrink-0" />
              <span>Theme is locked to **Pure White / Light Mode** as per KLAUS design specification. Dark mode configurations are disabled.</span>
            </div>
          </div>
        </form>
      </Card>

      {/* Load Demo Data Card */}
      <Card title="Load Student Demos" subtitle="Instantly populate your student sandbox with realistic templates.">
        <div className="space-y-4 text-xs">
          <p className="text-slate-500 leading-relaxed max-w-md">
            Click any button below to override the sandbox metrics and report logs with predefined data patterns for student project files.
          </p>
          <div className="flex flex-wrap gap-3">
            {studentProjectsList.map((project) => (
              <button
                key={project.id}
                onClick={() => handleLoadDemo(project.id)}
                className={`px-4 py-2.5 rounded-lg border text-xs font-semibold transition-all ${
                  activeStudentProject === project.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                }`}
              >
                🎓 {project.name.split(' ')[0]} Demo ({project.name.split(' ').slice(1).join(' ')})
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
                This will wipe out all cached upload file caches, reports summaries, and similarity matching metadata inside this student sandbox.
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
