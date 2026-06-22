import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Card } from '../../components/ui/Card';
import { 
  Building, 
  Database, 
  FileText, 
  Users, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

export const EnterpriseDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { 
    reports, 
    setupStatus, 
    githubUploaded, 
    jiraUploaded, 
    confluenceUploaded 
  } = useDemo();

  const latestReport = reports[0];

  const getUploadCount = () => {
    let count = 0;
    if (githubUploaded) count += 1;
    if (jiraUploaded) count += 1;
    if (confluenceUploaded) count += 1;
    return count;
  };

  const metrics = [
    { label: 'Projects Indexed', value: setupStatus === 'ready' ? 3 : 0, sub: 'Jira integrations', icon: <Building className="text-blue-600" size={18} /> },
    { label: 'Repositories Indexed', value: setupStatus === 'ready' ? 8 : 0, sub: 'GitHub exports', icon: <Database className="text-amber-500" size={18} /> },
    { label: 'Documents Indexed', value: setupStatus === 'ready' ? 14 : 0, sub: 'Confluence files', icon: <FileText className="text-emerald-600" size={18} /> },
    { label: 'Experts Found', value: setupStatus === 'ready' ? 4 : 0, sub: 'Unique contributors', icon: <Users className="text-indigo-600" size={18} /> }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto w-full p-6 text-left animate-fade-in">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-50 border border-slate-200/60 rounded-xl p-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">🏢 Enterprise Workspace Dashboard</h2>
          <p className="text-xs text-slate-500">
            Internal knowledge index status: <strong className="text-blue-600 font-semibold">{setupStatus.toUpperCase()}</strong>. Ingested data sources mapping code ownership, Jira issues, and wiki designs.
          </p>
        </div>
        <div className="flex gap-2">
          {setupStatus !== 'ready' && (
            <button
              onClick={() => navigate('/enterprise/setup')}
              className="bg-amber-500 hover:bg-amber-600 text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow-xs transition-colors shrink-0"
            >
              Setup Knowledge Base
            </button>
          )}
          <button
            onClick={() => navigate('/enterprise/audit')}
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-lg text-xs font-semibold shadow-xs transition-all hover:-translate-y-0.5 shrink-0"
          >
            <span>Run New Project Audit</span>
            <ArrowRight size={14} />
          </button>
        </div>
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
            <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
              {m.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Primary Grid Layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left Column: Recent Audits & Dependency Alerts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Audits */}
          <Card title="Recent Readiness Audits" subtitle="Track progress of enterprise project compliance audits.">
            {latestReport ? (
              <div className="space-y-4">
                <div 
                  onClick={() => navigate('/enterprise/report')}
                  className="border border-slate-100 hover:border-slate-200 bg-slate-50/30 hover:bg-slate-50 rounded-lg p-4 flex items-center justify-between cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                      <FileText size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{latestReport.projectName} Audit</h4>
                      <p className="text-[10px] text-slate-400">{latestReport.documentName} • {latestReport.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <span className="bg-rose-50 text-rose-700 text-[9px] font-bold px-2 py-0.5 rounded-full border border-rose-100">
                        {latestReport.requirementFindings.length} gaps
                      </span>
                      {latestReport.knowledgeAlerts && latestReport.knowledgeAlerts.length > 0 && (
                        <span className="bg-amber-50 text-amber-700 text-[9px] font-bold px-2 py-0.5 rounded-full border border-amber-100 flex items-center gap-0.5">
                          <AlertTriangle size={10} />
                          <span>Silo Alert</span>
                        </span>
                      )}
                    </div>
                    <ArrowRight size={14} className="text-slate-400" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center text-slate-400 text-xs">
                No reports generated yet. Initialize an enterprise audit from the setup or audit tabs.
              </div>
            )}
          </Card>

          {/* Knowledge Concentration / Silo Alerts */}
          {latestReport && latestReport.knowledgeAlerts && latestReport.knowledgeAlerts.length > 0 ? (
            <Card title="Knowledge Concentration Alerts" subtitle="Identified developer silo risks matching current codebase.">
              <div className="space-y-4">
                {latestReport.knowledgeAlerts.map((alert) => (
                  <div key={alert.id} className="border border-amber-100 bg-amber-50/15 rounded-xl p-4 flex items-start gap-3.5">
                    <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0">
                      <AlertTriangle size={18} />
                    </div>
                    <div className="space-y-2 text-xs text-left">
                      <h4 className="font-bold text-slate-800 text-sm">{alert.finding}</h4>
                      <p className="text-slate-650 leading-relaxed"><strong className="text-slate-700 font-semibold">Evidence:</strong> {alert.evidence}</p>
                      <p className="text-slate-650 leading-relaxed"><strong className="text-slate-700 font-semibold">Reasoning:</strong> {alert.reasoning}</p>
                      <div className="bg-white border border-amber-200 p-3 rounded-lg text-slate-700 mt-2 font-medium">
                        <span className="text-[10px] font-bold text-amber-800 block uppercase mb-1">Recommended Action</span>
                        {alert.recommendation}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ) : (
            <Card title="Knowledge Concentration Alerts" subtitle="Monitors compiler logs for repository ownership imbalances.">
              <div className="py-6 text-center text-slate-400 text-xs">
                No active knowledge silos detected. Let KLAUS index your repositories to check ownership values.
              </div>
            </Card>
          )}
        </div>

        {/* Right Column: Knowledge Base Status & Top Contributors */}
        <div className="space-y-6">
          {/* Knowledge Base Status Widget */}
          <Card title="Knowledge Base Index" subtitle="Track connection of organizational exports.">
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-semibold text-slate-600">Database Status</span>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                  setupStatus === 'ready'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                    : 'bg-slate-50 text-slate-650 border-slate-200'
                }`}>
                  {setupStatus === 'ready' ? <CheckCircle2 size={10} /> : null}
                  <span>{setupStatus.toUpperCase()}</span>
                </span>
              </div>

              {/* Upload checklist */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-550">1. GitHub Commits Export</span>
                  <span className={`font-semibold ${githubUploaded ? 'text-emerald-600' : 'text-slate-450'}`}>
                    {githubUploaded ? 'Ingested' : 'Missing'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-550">2. Jira Projects Export</span>
                  <span className={`font-semibold ${jiraUploaded ? 'text-emerald-600' : 'text-slate-450'}`}>
                    {jiraUploaded ? 'Ingested' : 'Missing'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-550">3. Confluence Wiki Spaces</span>
                  <span className={`font-semibold ${confluenceUploaded ? 'text-emerald-600' : 'text-slate-450'}`}>
                    {confluenceUploaded ? 'Ingested' : 'Missing'}
                  </span>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-center font-medium">
                <span className="text-[10px] text-slate-500 block">Total Sources Ingested</span>
                <span className="text-sm font-bold text-slate-800 block mt-0.5">{getUploadCount()} of 3</span>
              </div>
            </div>
          </Card>

          {/* Top Contributors */}
          {latestReport && latestReport.experts && latestReport.experts.length > 0 ? (
            <Card title="Top Team Contributors" subtitle="Indexed engineers with high commit volumes.">
              <div className="space-y-3">
                {latestReport.experts.map((exp) => (
                  <div key={exp.id} className="bg-slate-50/50 border border-slate-200/50 rounded-lg p-3 text-xs flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-800">{exp.name}</h4>
                      <p className="text-[10px] text-slate-400 truncate max-w-[170px]">{exp.domain.split(',')[0]}</p>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-slate-850 block">{exp.commits} commits</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded border ${
                        exp.status === 'critical' 
                          ? 'bg-rose-50 text-rose-700 border-rose-100' 
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        {exp.ownershipPercentage}% owns
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ) : (
            <Card title="Top Team Contributors" subtitle="Details developer domain expertise.">
              <div className="py-6 text-center text-slate-400 text-xs">
                Run indexing to extract team domain experts.
              </div>
            </Card>
          )}
        </div>

      </div>
    </div>
  );
};
