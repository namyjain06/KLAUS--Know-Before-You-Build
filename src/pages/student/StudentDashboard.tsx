import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { 
  FileText, 
  Search, 
  Cpu, 
  Upload, 
  ArrowRight, 
  Layers, 
  Code
} from 'lucide-react';
import { Card } from '../../components/ui/Card';

export const StudentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { reports } = useDemo();

  // Pick the latest report or defaults
  const latestReport = reports[0];

  const metrics = [
    {
      label: 'Requirements Analyzed',
      value: latestReport ? latestReport.requirementFindings.length : 0,
      sub: 'Extracted clauses',
      icon: <FileText className="text-blue-600" size={18} />,
      bg: 'bg-blue-50/50'
    },
    {
      label: 'Similar Projects',
      value: latestReport ? latestReport.similarProjects.length : 0,
      sub: 'Public repositories',
      icon: <Search className="text-emerald-600" size={18} />,
      bg: 'bg-emerald-50/50'
    },
    {
      label: 'Reusable Components',
      value: latestReport ? latestReport.reusableAssets.length : 0,
      sub: 'Open-source modules',
      icon: <Cpu className="text-indigo-600" size={18} />,
      bg: 'bg-indigo-50/50'
    },
    {
      label: 'Architecture Suggestions',
      value: latestReport && latestReport.architectureSuggestions ? 1 : 0,
      sub: 'Best-practice patterns',
      icon: <Layers className="text-amber-600" size={18} />,
      bg: 'bg-amber-50/50'
    }
  ];

  const recentTimeline = [
    { text: 'Audited requirements for ' + (latestReport?.projectName || 'No Project'), time: 'Just now', type: 'success' },
    { text: 'Searched public GitHub repositories for similarities', time: '1 minute ago', type: 'info' },
    { text: 'Extracted reusable modules matching security needs', time: '5 minutes ago', type: 'info' },
    { text: 'Project Sandbox environment loaded', time: '10 minutes ago', type: 'info' }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto w-full p-6 text-left">
      {/* Top Banner Row */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50 border border-slate-200/60 rounded-xl p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">🎓 Student Sandbox Dashboard</h2>
          <p className="text-xs text-slate-500">
            Evaluating requirement specifications and linking open-source structures for <strong className="text-blue-600 font-semibold">{latestReport?.projectName || 'selected template'}</strong>.
          </p>
        </div>
        <button
          onClick={() => navigate('/student/audit')}
          className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow-xs shrink-0 transition-all hover:-translate-y-0.5"
        >
          <Upload size={14} />
          <span>Upload Requirement File</span>
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
            <div className="space-y-1">
              <span className="text-xs text-slate-400 font-medium tracking-wide block">{m.label}</span>
              <span className="text-2xl font-bold text-slate-900 block">{m.value}</span>
              <span className="text-[10px] text-slate-500 font-medium block">{m.sub}</span>
            </div>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${m.bg}`}>
              {m.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Primary Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Column: Recent Audits & Recommended Tech */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card: Recent Audits */}
          <Card title="Recent Audits" subtitle="Track progress of previously audited requirement documents.">
            {latestReport ? (
              <div className="space-y-4">
                <div 
                  onClick={() => navigate('/student/report')}
                  className="border border-slate-100 hover:border-slate-200 bg-slate-50/30 hover:bg-slate-50 rounded-lg p-4 flex items-center justify-between cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <FileText size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{latestReport.projectName}</h4>
                      <p className="text-[10px] text-slate-400">{latestReport.documentName} • {latestReport.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-100">
                      Completed
                    </span>
                    <ArrowRight size={14} className="text-slate-400" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-slate-400 text-xs">
                No active audit. Click Upload to run an AI-powered readiness scan.
              </div>
            )}
          </Card>

          {/* Card: Reusable Assets & Technologies */}
          <Card title="Reusable Components & Frameworks" subtitle="Discovered public libraries compatible with your requirements spec.">
            {latestReport && latestReport.reusableAssets.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {latestReport.reusableAssets.map((asset) => (
                  <div key={asset.id} className="border border-slate-150 rounded-lg p-3 space-y-2 text-xs hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">{asset.name}</span>
                      <span className="text-[9px] font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">
                        {asset.technologies.split(',')[0]}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{asset.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-slate-400 text-xs">
                Run an audit report to find recommended assets.
              </div>
            )}
            
            {latestReport && latestReport.recommendedTechStack && (
              <div className="border-t border-slate-100 mt-5 pt-4">
                <h4 className="text-xs font-bold text-slate-800 mb-3 flex items-center gap-1.5">
                  <Code size={14} className="text-blue-500" />
                  <span>Suggested Application Tech Stack</span>
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-50 rounded p-2 text-center">
                    <span className="text-[9px] text-slate-400 font-semibold block uppercase">Frontend</span>
                    <span className="text-xs font-bold text-slate-700 block truncate">{latestReport.recommendedTechStack.frontend.split(',')[0]}</span>
                  </div>
                  <div className="bg-slate-50 rounded p-2 text-center">
                    <span className="text-[9px] text-slate-400 font-semibold block uppercase">Backend</span>
                    <span className="text-xs font-bold text-slate-700 block truncate">{latestReport.recommendedTechStack.backend.split(' ')[0]}</span>
                  </div>
                  <div className="bg-slate-50 rounded p-2 text-center">
                    <span className="text-[9px] text-slate-400 font-semibold block uppercase">Database</span>
                    <span className="text-xs font-bold text-slate-700 block truncate">{latestReport.recommendedTechStack.database.split(' ')[0]}</span>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: Similar Projects & Activity */}
        <div className="space-y-6">
          {/* Card: Similar Projects */}
          <Card title="Recent Similar Projects" subtitle="Matching repos in open-source context.">
            {latestReport && latestReport.similarProjects.length > 0 ? (
              <div className="space-y-3">
                {latestReport.similarProjects.map((proj) => (
                  <div key={proj.id} className="bg-slate-50/50 hover:bg-slate-50 border border-slate-200/60 rounded-lg p-3 text-xs flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800">{proj.name}</span>
                        <span className="bg-blue-50 text-blue-700 border border-blue-150 text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                          {proj.similarity} match
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-400 truncate max-w-[180px]">By @{proj.author} • {proj.commits} commits</p>
                    </div>
                    <button 
                      onClick={() => navigate('/student/kb')}
                      className="text-[10px] text-blue-600 font-semibold hover:underline"
                    >
                      View
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-slate-400 text-xs">
                No matching repositories found.
              </div>
            )}
          </Card>

          {/* Card: Activity Timeline */}
          <Card title="Activity Timeline" subtitle="Audit activity logs.">
            <div className="space-y-4">
              {recentTimeline.map((item, idx) => (
                <div key={idx} className="flex gap-3 text-xs items-start">
                  <div className="mt-1 flex items-center justify-center shrink-0">
                    <div className={`w-2.5 h-2.5 rounded-full ${item.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'}`}></div>
                  </div>
                  <div className="flex-1 text-left space-y-0.5">
                    <p className="text-slate-700 font-medium text-[11px] leading-tight">{item.text}</p>
                    <span className="text-[10px] text-slate-400 block">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
};
