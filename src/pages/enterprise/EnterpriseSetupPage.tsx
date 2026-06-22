import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { Card } from '../../components/ui/Card';
import { UploadArea } from '../../components/ui/UploadArea';
import { 
  Database, 
  CheckCircle, 
  Clock, 
  FileText
} from 'lucide-react';

export const EnterpriseSetupPage: React.FC = () => {
  const { 
    githubUploaded, 
    jiraUploaded, 
    confluenceUploaded,
    setupStatus,
    triggerUploadSetup,
    runMockIndexing
  } = useDemo();

  const [simulatedProgress, setSimulatedProgress] = useState({
    repos: 0,
    projects: 0,
    docs: 0,
    devs: 0
  });

  const handleUpload = (type: 'github' | 'jira' | 'confluence') => {
    triggerUploadSetup(type);
  };

  const handleBuildKB = () => {
    runMockIndexing();
    
    // Simulate incremental numbers incrementing during indexing
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setSimulatedProgress({
        repos: Math.min(Math.floor(count * 3.2), 8),
        projects: Math.min(Math.floor(count * 1.2), 3),
        docs: Math.min(Math.floor(count * 5.6), 14),
        devs: Math.min(Math.floor(count * 1.6), 4)
      });
      if (count >= 10) {
        clearInterval(interval);
      }
    }, 240);
  };

  const isAllUploaded = githubUploaded && jiraUploaded && confluenceUploaded;

  return (
    <div className="max-w-4xl mx-auto w-full p-6 text-left space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Build Organizational Knowledge Base</h1>
        <p className="text-xs text-slate-500 mt-1">
          Provide company logs (git branch logs, Jira board details, and Confluence technical designs) to construct an internal knowledge base. KLAUS uses this index to detect code silos and suggest reusable components.
        </p>
      </div>

      {/* Grid of 3 Upload Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        
        {/* Card 1: GitHub Export */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between hover:shadow-sm transition-all">
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded bg-slate-900 text-white">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </div>
              <h3 className="font-bold text-slate-800 text-sm">GitHub Export</h3>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Upload code statistics containing repository descriptions, contributors names, pull request reviews, and commit rates.
            </p>
          </div>
          <div className="mt-5">
            <UploadArea
              accept=".csv,.json"
              label="Ingest GitHub data"
              onUploadSuccess={() => handleUpload('github')}
              isLoading={setupStatus === 'indexing'}
            />
            {githubUploaded && (
              <span className="text-[10px] text-emerald-600 font-bold block mt-2 text-center">✓ File uploaded successfully</span>
            )}
          </div>
        </div>

        {/* Card 2: Jira Export */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between hover:shadow-sm transition-all">
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded bg-blue-50 text-blue-650 border border-blue-150">
                <FileText size={16} />
              </div>
              <h3 className="font-bold text-slate-800 text-sm">Jira Export</h3>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Ingest board records capturing sprint stories, assignees names, ticket descriptions, bug logs, and resolution timestamps.
            </p>
          </div>
          <div className="mt-5">
            <UploadArea
              accept=".csv,.json"
              label="Ingest Jira data"
              onUploadSuccess={() => handleUpload('jira')}
              isLoading={setupStatus === 'indexing'}
            />
            {jiraUploaded && (
              <span className="text-[10px] text-emerald-600 font-bold block mt-2 text-center">✓ File uploaded successfully</span>
            )}
          </div>
        </div>

        {/* Card 3: Confluence Docs */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between hover:shadow-sm transition-all">
          <div className="space-y-3 text-xs">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded bg-emerald-50 text-emerald-650 border border-emerald-150">
                <Database size={16} />
              </div>
              <h3 className="font-bold text-slate-800 text-sm">Confluence Wiki</h3>
            </div>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Upload text templates representing technical briefs, system architecture diagrams, API specs, and retrospect logs.
            </p>
          </div>
          <div className="mt-5">
            <UploadArea
              accept=".pdf,.docx,.txt"
              label="Ingest Confluence pages"
              onUploadSuccess={() => handleUpload('confluence')}
              isLoading={setupStatus === 'indexing'}
            />
            {confluenceUploaded && (
              <span className="text-[10px] text-emerald-600 font-bold block mt-2 text-center">✓ File uploaded successfully</span>
            )}
          </div>
        </div>
      </div>

      {/* Index Construction Action Trigger */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-800">Compile Knowledge Base Index</h3>
          <p className="text-[11px] text-slate-500 max-w-md">
            Once all three components are uploaded, click Build below to run the semantic index pipeline and identify dependency metrics.
          </p>
        </div>
        
        <button
          onClick={handleBuildKB}
          disabled={!isAllUploaded || setupStatus === 'indexing'}
          className={`px-5 py-3 rounded-lg text-xs font-semibold shadow-xs transition-all shrink-0 ${
            setupStatus === 'ready'
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : isAllUploaded && setupStatus !== 'indexing'
              ? 'bg-blue-600 hover:bg-blue-700 text-white hover:-translate-y-0.5'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {setupStatus === 'ready' 
            ? 'Knowledge Base Re-build' 
            : setupStatus === 'indexing'
            ? 'Indexing Data Streams...'
            : 'Build Knowledge Base'}
        </button>
      </div>

      {/* Progress Section */}
      {(setupStatus === 'indexing' || setupStatus === 'ready') && (
        <Card title="Index Construction Progress" subtitle="Details of compiled entities and indices.">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-xs">
            <div className="bg-slate-50/50 border border-slate-150 rounded-lg p-3 text-center">
              <span className="text-[9px] text-slate-400 block font-bold uppercase">Repos Indexed</span>
              <span className="text-lg font-bold text-slate-800 mt-1 block">
                {setupStatus === 'ready' ? 8 : simulatedProgress.repos}
              </span>
            </div>
            <div className="bg-slate-50/50 border border-slate-150 rounded-lg p-3 text-center">
              <span className="text-[9px] text-slate-400 block font-bold uppercase">Projects Indexed</span>
              <span className="text-lg font-bold text-slate-800 mt-1 block">
                {setupStatus === 'ready' ? 3 : simulatedProgress.projects}
              </span>
            </div>
            <div className="bg-slate-50/50 border border-slate-150 rounded-lg p-3 text-center">
              <span className="text-[9px] text-slate-400 block font-bold uppercase">Docs Ingested</span>
              <span className="text-lg font-bold text-slate-800 mt-1 block">
                {setupStatus === 'ready' ? 14 : simulatedProgress.docs}
              </span>
            </div>
            <div className="bg-slate-50/50 border border-slate-150 rounded-lg p-3 text-center">
              <span className="text-[9px] text-slate-400 block font-bold uppercase">Developers Mapped</span>
              <span className="text-lg font-bold text-slate-800 mt-1 block">
                {setupStatus === 'ready' ? 4 : simulatedProgress.devs}
              </span>
            </div>
            <div className="bg-slate-50/50 border border-slate-150 rounded-lg p-3 text-center col-span-2 md:col-span-1 flex flex-col justify-center items-center">
              <span className="text-[9px] text-slate-400 block font-bold uppercase mb-1">Index State</span>
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${
                setupStatus === 'ready'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                  : 'bg-blue-50 text-blue-700 border-blue-100 animate-pulse'
              }`}>
                {setupStatus === 'ready' ? <CheckCircle size={10} /> : <Clock size={10} className="animate-spin" />}
                <span>{setupStatus.toUpperCase()}</span>
              </span>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};
