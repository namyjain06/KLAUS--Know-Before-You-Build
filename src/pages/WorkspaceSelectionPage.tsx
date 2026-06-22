import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { School, Building, ArrowRight, UserCheck } from 'lucide-react';

export const WorkspaceSelectionPage: React.FC = () => {
  const navigate = useNavigate();
  const { setWorkspaceType, loadStudentDemo, loadEnterpriseDemo } = useDemo();

  const handleSelect = (type: 'student' | 'enterprise') => {
    setWorkspaceType(type);
    if (type === 'student') {
      loadStudentDemo('smart-parking');
      navigate('/student/dashboard');
    } else {
      loadEnterpriseDemo('finpay-technologies');
      navigate('/enterprise/dashboard');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col justify-center items-center px-6 py-12">
      {/* Small top logo */}
      <div className="mb-8 cursor-pointer" onClick={() => navigate('/')}>
        <h2 className="text-3xl font-extrabold text-blue-600 tracking-tight">KLAUS</h2>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider text-center">
          Know Before You Build
        </p>
      </div>

      <div className="max-w-4xl w-full text-center space-y-2 mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Choose Workspace
        </h1>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          Select the sandbox environment matching your team credentials to audit requirements, code modules, and developer paths.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl w-full">
        {/* Card 1: Student Workspace */}
        <div 
          onClick={() => handleSelect('student')}
          className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs flex flex-col items-start text-left cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-md group"
        >
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <School size={24} />
          </div>
          
          <h2 className="text-xl font-bold text-slate-900 mb-2">🎓 Student Workspace</h2>
          <p className="text-xs text-slate-500 leading-relaxed mb-6">
            Explore previous projects, standard software architecture patterns, and public open-source reusable components.
          </p>

          <div className="space-y-3 mb-8 w-full">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Users</p>
            <div className="flex flex-wrap gap-1.5">
              {['Students', 'Hackathon Teams', 'SIH Participants'].map(user => (
                <span key={user} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-semibold">
                  <UserCheck size={10} />
                  <span>{user}</span>
                </span>
              ))}
            </div>
          </div>

          <button className="mt-auto w-full py-2.5 rounded-xl border border-slate-200 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-700 text-xs font-semibold text-slate-700 transition-all flex items-center justify-center gap-1.5 shadow-xs">
            <span>Enter Student Workspace</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Card 2: Enterprise Workspace */}
        <div 
          onClick={() => handleSelect('enterprise')}
          className="bg-white border border-slate-200 rounded-2xl p-8 shadow-xs flex flex-col items-start text-left cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-md group"
        >
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Building size={24} />
          </div>
          
          <h2 className="text-xl font-bold text-slate-900 mb-2">🏢 Enterprise Workspace</h2>
          <p className="text-xs text-slate-500 leading-relaxed mb-6">
            Audit internal private requirements using ingested GitHub commits, Jira tickets, and Confluence wiki spaces.
          </p>

          <div className="space-y-3 mb-8 w-full">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Target Users</p>
            <div className="flex flex-wrap gap-1.5">
              {['Startups', 'CTOs', 'Product Managers', 'Consulting Firms'].map(user => (
                <span key={user} className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200/50 text-amber-800 text-[10px] font-semibold">
                  <UserCheck size={10} />
                  <span>{user}</span>
                </span>
              ))}
            </div>
          </div>

          <button className="mt-auto w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-sm">
            <span>Enter Enterprise Workspace</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
