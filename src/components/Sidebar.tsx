import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { 
  LayoutDashboard, 
  PlusCircle, 
  FilePieChart, 
  Database, 
  Settings, 
  ChevronRight, 
  Sparkles,
  School,
  Building,
  Undo2
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { 
    workspaceType, 
    setWorkspaceType,
    activeStudentProject, 
    loadStudentDemo,
    activeEnterpriseProject, 
    loadEnterpriseDemo,
    studentProjectsList,
    enterpriseCompaniesList
  } = useDemo();
  
  const navigate = useNavigate();

  if (!workspaceType) return null;

  const isStudent = workspaceType === 'student';

  const menuItems = isStudent 
    ? [
        { path: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
        { path: '/student/audit', label: 'New Audit', icon: <PlusCircle size={18} /> },
        { path: '/student/report', label: 'Reports', icon: <FilePieChart size={18} /> },
        { path: '/student/kb', label: 'Knowledge Base', icon: <Database size={18} /> },
        { path: '/student/settings', label: 'Settings', icon: <Settings size={18} /> },
      ]
    : [
        { path: '/enterprise/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
        { path: '/enterprise/setup', label: 'Organization Setup', icon: <Sparkles size={18} /> },
        { path: '/enterprise/audit', label: 'New Audit', icon: <PlusCircle size={18} /> },
        { path: '/enterprise/report', label: 'Reports', icon: <FilePieChart size={18} /> },
        { path: '/enterprise/kb', label: 'Knowledge Base', icon: <Database size={18} /> },
        { path: '/enterprise/settings', label: 'Settings', icon: <Settings size={18} /> },
      ];

  const handleProjectSwitch = (id: string) => {
    if (isStudent) {
      loadStudentDemo(id);
      navigate('/student/dashboard');
    } else {
      loadEnterpriseDemo(id);
      navigate('/enterprise/dashboard');
    }
  };

  return (
    <aside className="w-64 bg-slate-50 border-r border-slate-200 h-screen flex flex-col sticky top-0 shrink-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-200 bg-white flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-blue-600 flex items-center gap-1.5 cursor-pointer" onClick={() => navigate('/')}>
            <span>KLAUS</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase mt-0.5">
            Know Before You Build
          </p>
        </div>
        <button 
          onClick={() => {
            setWorkspaceType(null);
            navigate('/workspace');
          }}
          className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors"
          title="Switch Workspace Type"
        >
          <Undo2 size={16} />
        </button>
      </div>

      {/* Active Workspace Banner */}
      <div className="px-4 py-3 mx-4 mt-4 rounded-lg bg-blue-50 border border-blue-100 flex items-center gap-2.5">
        {isStudent ? (
          <div className="w-8 h-8 rounded-md bg-blue-600 flex items-center justify-center text-white">
            <School size={16} />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-md bg-amber-500 flex items-center justify-center text-white">
            <Building size={16} />
          </div>
        )}
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-slate-800">
            {isStudent ? 'Student Workspace' : 'Enterprise Workspace'}
          </span>
          <span className="text-[10px] text-slate-500 font-medium truncate max-w-[140px]">
            {isStudent 
              ? (studentProjectsList.find(p => p.id === activeStudentProject)?.name || 'Select Project')
              : (enterpriseCompaniesList[0].name)}
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'text-slate-600 hover:bg-slate-200/50 hover:text-slate-900'
              }`
            }
          >
            {item.icon}
            <span className="flex-1">{item.label}</span>
            <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      {/* Project Switcher widget */}
      <div className="p-4 border-t border-slate-200 bg-white">
        <label className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
          {isStudent ? 'Select Demo Project' : 'Active Company'}
        </label>
        {isStudent ? (
          <div className="space-y-1">
            {studentProjectsList.map((project) => (
              <button
                key={project.id}
                onClick={() => handleProjectSwitch(project.id)}
                className={`w-full text-left text-xs px-2.5 py-1.5 rounded-md transition-colors block truncate ${
                  activeStudentProject === project.id
                    ? 'bg-slate-100 text-blue-700 font-semibold border-l-2 border-blue-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                {project.name}
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            {enterpriseCompaniesList.map((company) => (
              <button
                key={company.id}
                onClick={() => handleProjectSwitch(company.id)}
                className={`w-full text-left text-xs px-2.5 py-1.5 rounded-md transition-colors block truncate ${
                  activeEnterpriseProject ? 'bg-slate-100 text-amber-700 font-semibold border-l-2 border-amber-500' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                {company.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
