import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { UploadArea } from '../../components/ui/UploadArea';
import { Card } from '../../components/ui/Card';
import { 
  FileText, 
  Cpu, 
  ArrowRight
} from 'lucide-react';

export const StudentAuditPage: React.FC = () => {
  const navigate = useNavigate();
  const { addMockAudit } = useDemo();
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

    // Step 2: Running Contradiction & Ambiguity Audits
    setTimeout(() => {
      setAnalysisStep(3);
    }, 2400);

    // Step 3: Architecture & public-repo mapping
    setTimeout(() => {
      setAnalysisStep(4);
      addMockAudit(uploadedFile.name, uploadedFile.type);
    }, 3600);

    // Redirect to report
    setTimeout(() => {
      navigate('/student/report');
    }, 4500);
  };

  return (
    <div className="max-w-3xl mx-auto w-full p-6 text-left space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">New Student Audit</h1>
        <p className="text-xs text-slate-500 mt-1">
          Upload your requirements specification (SRS, draft specification, or assignment prompt) to analyze contradictions, resolve ambiguity, suggest architecture templates, and match existing code components.
        </p>
      </div>

      {!isAnalyzing ? (
        <div className="space-y-6 animate-fade-in">
          {/* Upload card */}
          <Card title="Upload Specification Document" subtitle="Supports PDF, DOCX, or TXT file types.">
            <UploadArea 
              accept=".pdf,.docx,.txt" 
              label="Select your project requirements document" 
              onUploadSuccess={handleUploadSuccess}
            />
          </Card>

          {/* Preview panel if uploaded */}
          {uploadedFile && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center justify-between animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">{uploadedFile.name}</h4>
                  <p className="text-[10px] text-slate-400">File Type: {uploadedFile.type.toUpperCase()} • Size: 24 KB</p>
                </div>
              </div>

              <button
                onClick={startAnalysis}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg text-xs font-semibold shadow-sm transition-all hover:-translate-y-0.5"
              >
                <span>Analyze Requirements</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Analysis skeletons loader screen */
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-6">
            <div className="relative w-16 h-16 mx-auto">
              {/* Spinning Outer Ring */}
              <div className="absolute inset-0 rounded-full border-4 border-slate-100 border-t-blue-600 animate-spin"></div>
              {/* Inner Icon */}
              <div className="absolute inset-0 flex items-center justify-center text-blue-600">
                <Cpu size={22} className="animate-pulse" />
              </div>
            </div>

            <div className="space-y-2 max-w-sm mx-auto">
              <h3 className="text-base font-bold text-slate-900">Auditing Requirements Document</h3>
              <p className="text-xs text-slate-500">
                AI engine is checking constraints, indexing components, and generating recommendations.
              </p>
            </div>

            {/* Analysis Progress Steps */}
            <div className="max-w-xs mx-auto space-y-4 pt-4 text-left border-t border-slate-100">
              <div className="flex gap-3 items-center text-xs">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                  analysisStep > 1 ? 'bg-emerald-500 text-white' : 'bg-blue-100 text-blue-700'
                }`}>
                  1
                </div>
                <div className="flex-1 font-medium text-slate-700">
                  Parsing clauses & text structures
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
                  Detecting contradictions & ambiguities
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
                  Matching similarity & architecture suggestion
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
