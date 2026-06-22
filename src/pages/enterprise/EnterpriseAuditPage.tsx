import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { UploadArea } from '../../components/ui/UploadArea';
import { Card } from '../../components/ui/Card';
import { 
  FileText, 
  ArrowRight,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';

export const EnterpriseAuditPage: React.FC = () => {
  const navigate = useNavigate();
  const { setupStatus, addMockAudit } = useDemo();
  const [uploadedFile, setUploadedFile] = useState<{ name: string; type: string } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);

  const handleUploadSuccess = (filename: string, fileType: string) => {
    setUploadedFile({ name: filename, type: fileType });
  };

  const startAnalysis = () => {
    if (!uploadedFile) return;
    setIsAnalyzing(true);
    setAnalysisStep(1);

    // Step 1: Parsing Requirements
    setTimeout(() => {
      setAnalysisStep(2);
    }, 1200);

    // Step 2: Running Semantic Overlap Searches
    setTimeout(() => {
      setAnalysisStep(3);
    }, 2400);

    // Step 3: Analyzing contributor history & silos
    setTimeout(() => {
      setAnalysisStep(4);
      addMockAudit(uploadedFile.name, uploadedFile.type);
    }, 3600);

    // Redirect to report
    setTimeout(() => {
      navigate('/enterprise/report');
    }, 4500);
  };

  const isReady = setupStatus === 'ready';

  return (
    <div className="max-w-3xl mx-auto w-full p-6 text-left space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">New Enterprise Audit</h1>
        <p className="text-xs text-slate-500 mt-1">
          Upload project drafts or SRS specifications. KLAUS will cross-reference requirement definitions with your organizational Knowledge Base to highlight gaps, matching reusable classes, and developer domain owners.
        </p>
      </div>

      {!isReady ? (
        /* Block screen: KB not ready */
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-5 animate-fade-in">
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-100">
            <AlertTriangle size={22} />
          </div>
          
          <div className="space-y-2 max-w-sm mx-auto">
            <h3 className="text-base font-bold text-slate-900">Knowledge Base Incomplete</h3>
            <p className="text-xs text-slate-550 leading-relaxed">
              Before auditing requirements, you must construct your company's knowledge base using repository, Jira, and document logs.
            </p>
          </div>

          <button
            onClick={() => navigate('/enterprise/setup')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-xs font-semibold shadow-sm transition-colors"
          >
            Go to Organization Setup
          </button>
        </div>
      ) : !isAnalyzing ? (
        /* Ingestion upload view */
        <div className="space-y-6 animate-fade-in">
          <Card title="Upload Project Specification" subtitle="Supports PDF, DOCX, or TXT file formats.">
            <UploadArea 
              accept=".pdf,.docx,.txt" 
              label="Select your enterprise product requirements document" 
              onUploadSuccess={handleUploadSuccess}
            />
          </Card>

          {uploadedFile && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center justify-between animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center border border-blue-200">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">{uploadedFile.name}</h4>
                  <p className="text-[10px] text-slate-400">Format: {uploadedFile.type.toUpperCase()} • Size: 48 KB</p>
                </div>
              </div>

              <button
                onClick={startAnalysis}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-xs font-semibold shadow-sm transition-all hover:-translate-y-0.5"
              >
                <span>Analyze Enterprise Project</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Index compiling screen */
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-6">
            <div className="relative w-16 h-16 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-slate-100 border-t-blue-600 animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-blue-600">
                <ShieldCheck size={22} className="animate-pulse" />
              </div>
            </div>

            <div className="space-y-2 max-w-sm mx-auto">
              <h3 className="text-base font-bold text-slate-900">Auditing Enterprise Document</h3>
              <p className="text-xs text-slate-500">
                Running audits against indexed Git branches, tickets, and specs to evaluate alignment.
              </p>
            </div>

            <div className="max-w-xs mx-auto space-y-4 pt-4 text-left border-t border-slate-100">
              <div className="flex gap-3 items-center text-xs">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                  analysisStep > 1 ? 'bg-emerald-500 text-white' : 'bg-blue-100 text-blue-700'
                }`}>
                  1
                </div>
                <div className="flex-1 font-medium text-slate-700">
                  Parsing constraints & logic rules
                </div>
                {analysisStep === 1 && <span className="text-[10px] text-blue-600 font-semibold animate-pulse">Running</span>}
              </div>

              <div className="flex gap-3 items-center text-xs">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                  analysisStep > 2 ? 'bg-emerald-500 text-white' : analysisStep === 2 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-400'
                }`}>
                  2
                </div>
                <div className={`flex-1 font-medium ${analysisStep >= 2 ? 'text-slate-700' : 'text-slate-400'}`}>
                  Cross-matching similarity with code repos
                </div>
                {analysisStep === 2 && <span className="text-[10px] text-blue-600 font-semibold animate-pulse">Running</span>}
              </div>

              <div className="flex gap-3 items-center text-xs">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                  analysisStep > 3 ? 'bg-emerald-500 text-white' : analysisStep === 3 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-400'
                }`}>
                  3
                </div>
                <div className={`flex-1 font-medium ${analysisStep >= 3 ? 'text-slate-700' : 'text-slate-400'}`}>
                  Analyzing developer dependencies & silos
                </div>
                {analysisStep === 3 && <span className="text-[10px] text-blue-600 font-semibold animate-pulse">Running</span>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
