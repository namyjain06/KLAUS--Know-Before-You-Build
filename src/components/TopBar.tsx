import React, { useState } from 'react';
import { useDemo } from '../context/DemoContext';
import { useNavigate } from 'react-router-dom';
import { 
  RefreshCw, 
  User, 
  ChevronDown, 
  HelpCircle,
  FolderOpen
} from 'lucide-react';

export const TopBar: React.FC = () => {
  const { 
    workspaceType, 
    activeStudentProject, 
    activeEnterpriseProject,
    loadStudentDemo,
    loadEnterpriseDemo,
    resetDemoData,
    studentProjectsList,
    enterpriseCompaniesList
  } = useDemo();

  const navigate = useNavigate();
  const [showDemoMenu, setShowDemoMenu] = useState(false);

  const getWorkspaceTitle = () => {
    if (!workspaceType) return 'KLAUS Sandbox';
    if (workspaceType === 'student') {
      const p = studentProjectsList.find(proj => proj.id === activeStudentProject);
      return p ? p.name : 'Student Workspace';
    } else {
      return 'FinPay Technologies';
    }
  };

  const handleSelectDemo = (type: 'student' | 'enterprise', id: string) => {
    setShowDemoMenu(false);
    if (type === 'student') {
      loadStudentDemo(id);
      navigate('/student/dashboard');
    } else {
      loadEnterpriseDemo(id);
      navigate('/enterprise/dashboard');
    }
  };

  return (
    <header className="h-14 border-b border-slate-200 bg-white flex items-center justify-between px-6 sticky top-0 z-40">
      {/* Active Workspace / Project Title */}
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
        <FolderOpen size={16} className="text-slate-400" />
        <span className="truncate max-w-[250px] md:max-w-md">{getWorkspaceTitle()}</span>
      </div>

      {/* Demo Controls and User Actions */}
      <div className="flex items-center gap-4">
        {/* Load Demo Workspace Trigger */}
        <div className="relative">
          <button 
            onClick={() => setShowDemoMenu(!showDemoMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-all shadow-xs"
          >
            <span>Load Demo Workspace</span>
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          {showDemoMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowDemoMenu(false)}
              ></div>
              <div className="absolute right-0 mt-1.5 w-60 bg-white border border-slate-200 rounded-lg shadow-md py-1 z-20 animate-fade-in text-left">
                <div className="px-3 py-1.5 border-b border-slate-100 bg-slate-50 text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                  🎓 Student Demos
                </div>
                {studentProjectsList.map(proj => (
                  <button
                    key={proj.id}
                    onClick={() => handleSelectDemo('student', proj.id)}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors block truncate"
                  >
                    {proj.name}
                  </button>
                ))}
                
                <div className="px-3 py-1.5 border-t border-b border-slate-100 bg-slate-50 text-[10px] font-bold text-slate-400 tracking-wider uppercase mt-1">
                  🏢 Enterprise Demos
                </div>
                {enterpriseCompaniesList.map(comp => (
                  <button
                    key={comp.id}
                    onClick={() => handleSelectDemo('enterprise', comp.id)}
                    className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors block truncate"
                  >
                    {comp.name} ({comp.projects[0]})
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Reset Demo Data */}
        {(activeStudentProject || activeEnterpriseProject) && (
          <button
            onClick={() => {
              resetDemoData();
              navigate('/workspace');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-100 hover:bg-rose-50 text-xs font-semibold text-rose-600 transition-colors"
            title="Reset Sandbox Data"
          >
            <RefreshCw size={12} />
            <span className="hidden sm:inline">Reset Sandbox</span>
          </button>
        )}

        {/* Help */}
        <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-md hover:bg-slate-50 transition-colors hidden sm:block">
          <HelpCircle size={18} />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shadow-xs border border-blue-200">
            <User size={16} />
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-xs font-bold text-slate-800 leading-tight">Admin Demo</span>
            <span className="text-[10px] text-slate-500 font-medium leading-none">klaus@organization.org</span>
          </div>
        </div>
      </div>
    </header>
  );
};
