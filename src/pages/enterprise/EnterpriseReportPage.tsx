import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { Card } from '../../components/ui/Card';
import { 
  FileText, 
  CheckCircle, 
  AlertTriangle,
  XOctagon,
  Download,
  Users
} from 'lucide-react';

export const EnterpriseReportPage: React.FC = () => {
  const { reportId } = useParams<{ reportId?: string }>();
  const { activeReport } = useDemo();
  
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let rId = reportId;
    if (!rId && activeReport) {
      rId = activeReport.id;
    }
    if (!rId) {
      rId = "4"; // Default enterprise seed ID
    }

    // Clean up IDs
    let cleanId = rId;
    if (cleanId === "audit-stud-001") cleanId = "1";
    else if (cleanId === "audit-stud-002") cleanId = "2";
    else if (cleanId === "audit-stud-003") cleanId = "3";
    else if (cleanId === "audit-ent-001") cleanId = "4";
    else if (typeof cleanId === "string" && cleanId.includes("-")) {
      const parts = cleanId.split("-");
      const last = parts[parts.length - 1];
      if (!isNaN(Number(last))) {
        cleanId = last;
      }
    }

    setLoading(true);
    fetch(`http://localhost:8000/api/report/enterprise/${cleanId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Report not found");
        }
        return res.json();
      })
      .then((data) => {
        setReport(data);
        setError(null);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load enterprise report from KLAUS backend. Please ensure the backend is running.");
        setLoading(false);
      });
  }, [reportId, activeReport]);

  const handleDownloadPDF = () => {
    if (!report) return;
    window.location.href = `http://localhost:8000/api/export/pdf/${report.summary.projectName === "Payment Gateway Modernization" ? 4 : (report.summary.projectName.includes("Parking") ? 1 : (report.summary.projectName.includes("Hospital") ? 2 : 3))}`;
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto w-full p-6 text-center py-20 space-y-4">
        <div className="w-10 h-10 rounded-full border-4 border-slate-100 border-t-blue-600 animate-spin mx-auto"></div>
        <p className="text-xs text-slate-500 font-semibold animate-pulse">Loading Readiness Report...</p>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="max-w-4xl mx-auto w-full p-6 text-left space-y-6">
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mx-auto">
            <FileText size={22} />
          </div>
          <h3 className="text-base font-bold text-slate-900">No Enterprise Report Loaded</h3>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            {error || "Please run an enterprise audit or load a demo project to view reports."}
          </p>
        </div>
      </div>
    );
  }

  const summary = report.summary;
  const ambiguities = report.findings.filter((f: any) => f.type === 'ambiguity');
  const contradictions = report.findings.filter((f: any) => f.type === 'contradiction');
  const missing = report.findings.filter((f: any) => f.type === 'missing');

  // Score color helper
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 border-emerald-100 bg-emerald-50';
    if (score >= 60) return 'text-amber-600 border-amber-100 bg-amber-50';
    return 'text-rose-600 border-rose-100 bg-rose-50';
  };

  return (
    <div className="max-w-4xl mx-auto w-full p-6 text-left space-y-6 animate-fade-in">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-200 pb-5 gap-4">
        <div>
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
            Evidence-Based Readiness Audit
          </span>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">{summary.projectName}</h1>
          <p className="text-xs text-slate-500 mt-1">
            Auditing File: <strong>{summary.documentName}</strong> • Date: {summary.date} • Organization: {summary.workspaceName}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            <Download size={14} />
            <span>Download Report</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
            <CheckCircle size={14} />
            <span>Audit Complete</span>
          </div>
        </div>
      </div>

      {/* Score and Stats grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className={`border rounded-xl p-5 flex flex-col justify-between ${getScoreColor(summary.readinessScore)}`}>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider block opacity-70">Readiness Score</span>
            <span className="text-4xl font-extrabold block mt-2">{summary.readinessScore}<span className="text-base font-normal">/100</span></span>
          </div>
          <span className="text-[10px] font-bold mt-4 uppercase">
            {summary.readinessScore >= 80 ? 'Excellent Readiness' : summary.readinessScore >= 60 ? 'Moderate Risks' : 'High Action Needed'}
          </span>
        </div>

        <div className="border border-slate-200 bg-white rounded-xl p-5 md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Analyzed</span>
            <span className="text-2xl font-bold text-slate-800 mt-1">{summary.requirementsAnalyzed}</span>
            <span className="text-[9px] text-slate-400 mt-0.5">clauses</span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ambiguous</span>
            <span className="text-2xl font-bold text-slate-800 mt-1">{summary.ambiguities}</span>
            <span className="text-[9px] text-slate-400 mt-0.5">flagged</span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Contradict</span>
            <span className="text-2xl font-bold text-slate-800 mt-1">{summary.contradictions}</span>
            <span className="text-[9px] text-slate-400 mt-0.5">flagged</span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Missing</span>
            <span className="text-2xl font-bold text-slate-800 mt-1">{summary.missingComponents}</span>
            <span className="text-[9px] text-slate-400 mt-0.5">layers</span>
          </div>
        </div>
      </div>

      {/* 1. Executive Summary */}
      <Card title="Executive Summary" collapsible={true} defaultExpanded={true}>
        <p className="text-sm text-slate-600 leading-relaxed font-normal">
          {summary.executiveSummary}
        </p>
      </Card>

      {/* 2. Requirement Findings */}
      <Card 
        title="Requirement Intelligence" 
        subtitle={`Identified ${report.findings.length} gaps in SRS rules.`}
        collapsible={true}
        defaultExpanded={true}
      >
        <div className="space-y-6">
          {/* Ambiguities */}
          {ambiguities.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle size={14} />
                <span>Ambiguous Requirements ({ambiguities.length})</span>
              </h4>
              <div className="space-y-3">
                {ambiguities.map((f: any, idx: number) => (
                  <div key={f.id || idx} className="border border-amber-100 bg-amber-50/10 rounded-lg p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">{f.findingTitle}</span>
                      <span className="text-[10px] font-mono text-slate-400">{f.source}</span>
                    </div>
                    <p className="text-slate-650"><strong className="text-slate-700 font-semibold">Clause:</strong> "{f.requirement}"</p>
                    <p className="text-slate-650"><strong className="text-slate-700 font-semibold">Reasoning:</strong> {f.reasoning}</p>
                    <div className="bg-white border border-amber-200/80 p-2.5 rounded-md mt-2 text-slate-700">
                      <strong className="text-amber-800 font-bold block mb-0.5 uppercase text-[9px] tracking-wider">Recommended Action:</strong>
                      {f.recommendedAction}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Contradictions */}
          {contradictions.length > 0 && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-rose-700 uppercase tracking-wider flex items-center gap-1.5">
                <XOctagon size={14} />
                <span>Requirement Contradictions ({contradictions.length})</span>
              </h4>
              <div className="space-y-3">
                {contradictions.map((f: any, idx: number) => (
                  <div key={f.id || idx} className="border border-rose-100 bg-rose-50/10 rounded-lg p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">{f.findingTitle}</span>
                      <span className="text-[10px] font-mono text-slate-400">{f.source}</span>
                    </div>
                    <p className="text-slate-650"><strong className="text-slate-700 font-semibold">Evidence Conflict:</strong> {f.evidence}</p>
                    <p className="text-slate-650"><strong className="text-slate-700 font-semibold">Reasoning:</strong> {f.reasoning}</p>
                    <div className="bg-white border border-rose-200/85 p-2.5 rounded-md mt-2 text-slate-700">
                      <strong className="text-rose-800 font-bold block mb-0.5 uppercase text-[9px] tracking-wider">Recommended Action:</strong>
                      {f.recommendedAction}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Missing Components */}
          {missing.length > 0 && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold text-blue-700 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle size={14} className="text-blue-500" />
                <span>Missing Sub-components / Security Safeguards ({missing.length})</span>
              </h4>
              <div className="space-y-3">
                {missing.map((f: any, idx: number) => (
                  <div key={f.id || idx} className="border border-blue-100 bg-blue-50/10 rounded-lg p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-800">{f.findingTitle}</span>
                      <span className="text-[10px] font-mono text-slate-400">{f.source}</span>
                    </div>
                    <p className="text-slate-650"><strong className="text-slate-700 font-semibold">Clause:</strong> "{f.requirement}"</p>
                    <p className="text-slate-650"><strong className="text-slate-700 font-semibold">Reasoning:</strong> {f.reasoning}</p>
                    <div className="bg-white border border-blue-200/80 p-2.5 rounded-md mt-2 text-slate-700">
                      <strong className="text-blue-800 font-bold block mb-0.5 uppercase text-[9px] tracking-wider">Prescribed Action:</strong>
                      {f.recommendedAction}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* 3. Historical Findings & Similar Projects */}
      <Card title="Historical Project Intelligence" subtitle="Matching files from institutional code bases." collapsible={true} defaultExpanded={false}>
        <div className="space-y-4 text-xs">
          {report.similar_projects.map((proj: any, idx: number) => (
            <div key={proj.id || idx} className="border border-slate-150 rounded-lg p-4 space-y-2 hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-850 text-sm">{proj.name}</h4>
                  <span className="bg-blue-50 text-blue-700 border border-blue-100 text-[9px] font-bold px-2 py-0.5 rounded-full">
                    {proj.similarity} overlap
                  </span>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed">
                <strong className="text-slate-700 font-semibold">Similarity overlap:</strong> {proj.matchDetails}
              </p>
              {proj.reusableAssets && (
                <p className="text-slate-600 leading-relaxed">
                  <strong className="text-emerald-700 font-semibold">Discovered modules:</strong> {proj.reusableAssets}
                </p>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* 4. Reusable Assets */}
      {report.reusableAssets && (
        <Card title="Reusable Organizational Assets" subtitle="Production-ready components found in index archives." collapsible={true} defaultExpanded={false}>
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            {report.reusableAssets.map((asset: any, idx: number) => (
              <div key={asset.id || idx} className="border border-slate-200 rounded-lg p-4 space-y-2 bg-white hover:bg-slate-50/30 transition-colors flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 text-sm">{asset.name}</h4>
                    <span className="text-[9px] bg-slate-100 font-mono text-slate-500 px-2 py-0.5 rounded border border-slate-150">
                      {asset.technologies}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] leading-relaxed">{asset.description}</p>
                </div>
                {asset.sourceRepo && (
                  <div className="border-t border-slate-100 mt-3 pt-2 text-[10px] text-slate-400 font-medium">
                    Source: <strong>{asset.sourceRepo}</strong>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* 5. Expert Discovery */}
      {report.experts && report.experts.length > 0 && (
        <Card title="Expert Contributor Discovery" subtitle="Identified domain owners based on repository histories." collapsible={true} defaultExpanded={true}>
          <div className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              {report.experts.map((exp: any, idx: number) => (
                <div key={exp.id || idx} className="bg-white border border-slate-200 rounded-xl p-4 text-xs space-y-3 shadow-xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-slate-950 text-sm">{exp.name}</h4>
                      <span className="text-[10px] text-slate-400 font-medium block truncate mt-0.5">{exp.domain.split(',')[0]}</span>
                    </div>
                    <div className="shrink-0 p-1.5 rounded bg-blue-50 text-blue-600">
                      <Users size={14} />
                    </div>
                  </div>
                  <div className="space-y-1.5 pt-2 border-t border-slate-150 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-450">Commits:</span>
                      <span className="font-bold text-slate-700">{exp.commits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-450">PR Reviews:</span>
                      <span className="font-bold text-slate-700">{exp.prReviews}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-450">Gateway ownership:</span>
                      <span className={`font-bold ${exp.status === 'critical' ? 'text-rose-600 font-extrabold' : 'text-slate-700'}`}>
                        {exp.ownershipPercentage}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* 6. Knowledge Dependencies */}
      {report.dependencies && report.dependencies.length > 0 && (
        <Card title="Knowledge concentration & Silos" subtitle="Monitors compiler locks for team dependency metrics." collapsible={true} defaultExpanded={true}>
          <div className="space-y-4">
            {report.dependencies.map((alert: any, idx: number) => (
              <div key={alert.id || idx} className="border border-amber-100 bg-amber-50/15 rounded-xl p-4 flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-amber-50 text-amber-600 shrink-0">
                  <AlertTriangle size={18} />
                </div>
                <div className="space-y-2 text-xs text-left">
                  <h4 className="font-bold text-slate-800 text-sm">{alert.finding}</h4>
                  <p className="text-slate-650 leading-relaxed"><strong className="text-slate-700 font-semibold">Evidence:</strong> {alert.evidence}</p>
                  <p className="text-slate-650 leading-relaxed"><strong className="text-slate-700 font-semibold">Reasoning:</strong> {alert.reasoning}</p>
                  <div className="bg-white border border-amber-250 p-3 rounded-lg text-slate-700 font-medium">
                    <span className="text-[10px] font-bold text-amber-800 block uppercase mb-1">Prescribed Action</span>
                    {alert.recommendation}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* 7. Lessons Learned */}
      {report.lessonsLearned && report.lessonsLearned.length > 0 && (
        <Card title="Institutional Lessons Learned" subtitle="Lessons extracted from past outages and bug logs." collapsible={true} defaultExpanded={false}>
          <div className="space-y-4">
            {report.lessonsLearned.map((lesson: any, idx: number) => (
              <div key={lesson.id || idx} className="border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                <div className="flex items-center justify-between pb-1 border-b border-slate-100">
                  <span className="font-bold text-slate-800 text-sm">Outage Summary: {lesson.finding}</span>
                  <span className="text-[10px] text-slate-400 font-mono">Ref: {lesson.source}</span>
                </div>
                <p className="text-slate-600 leading-relaxed"><strong className="text-slate-700 font-semibold">Root Cause Evidence:</strong> {lesson.evidence}</p>
                <div className="bg-slate-50 border border-slate-150 p-2.5 rounded-md mt-2 text-slate-700">
                  <strong className="text-blue-800 font-bold block mb-0.5 uppercase text-[9px] tracking-wider">Mitigation Plan:</strong>
                  {lesson.actionNeeded}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* 8. Evidence Trail Engine */}
      <Card title="Evidence Trail Engine" subtitle="Audit justifications and recommendations mapping." collapsible={true} defaultExpanded={true}>
        <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white shadow-xs">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-3 font-semibold text-slate-600 uppercase tracking-wider">Finding</th>
                <th className="p-3 font-semibold text-slate-600 uppercase tracking-wider">Evidence Clause</th>
                <th className="p-3 font-semibold text-slate-600 uppercase tracking-wider font-mono">Source</th>
                <th className="p-3 font-semibold text-slate-600 uppercase tracking-wider">Reasoning</th>
                <th className="p-3 font-semibold text-slate-600 uppercase tracking-wider">Action Required</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report.evidenceTrail.map((trail: any, index: number) => (
                <tr key={index} className="hover:bg-slate-50/20 transition-colors">
                  <td className="p-3 font-bold text-slate-850">{trail.finding}</td>
                  <td className="p-3 text-slate-600 font-mono text-[11px]">"{trail.evidence}"</td>
                  <td className="p-3 text-slate-400 font-mono">{trail.source}</td>
                  <td className="p-3 text-slate-500">{trail.reasoning}</td>
                  <td className="p-3 font-semibold text-blue-600">{trail.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
