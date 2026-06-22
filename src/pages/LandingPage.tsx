import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { 
  FileText, 
  Cpu, 
  TrendingUp, 
  Search, 
  Users, 
  Layers, 
  Award,
  BookOpen,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setWorkspaceType, loadStudentDemo, loadEnterpriseDemo } = useDemo();

  const handleWorkspaceChoice = (type: 'student' | 'enterprise') => {
    setWorkspaceType(type);
    if (type === 'student') {
      loadStudentDemo('smart-parking');
      navigate('/student/dashboard');
    } else {
      loadEnterpriseDemo('finpay-technologies');
      navigate('/enterprise/dashboard');
    }
  };

  const features = [
    {
      title: 'Requirement Intelligence',
      desc: 'Detect ambiguities, contradictions, and missing components automatically using state-of-the-art NLP patterns.',
      icon: <FileText className="text-blue-600" size={22} />
    },
    {
      title: 'Historical Knowledge',
      desc: 'Discover similar historical projects and query past institutional decisions to prevent repeat errors.',
      icon: <Search className="text-blue-600" size={22} />
    },
    {
      title: 'Expert Discovery',
      desc: 'Identify specific engineers with historical ownership in target domains based on real code contributions.',
      icon: <Users className="text-blue-600" size={22} />
    },
    {
      title: 'Architecture Suggestions',
      desc: 'Recommend optimal database configurations, communication protocols, and cloud architecture templates.',
      icon: <Layers className="text-blue-600" size={22} />
    },
    {
      title: 'Reusable Components',
      desc: 'Locate existing production-tested modules, APIs, and components, saving hundreds of engineering hours.',
      icon: <Cpu className="text-blue-600" size={22} />
    },
    {
      title: 'Evidence Trail',
      desc: 'Every finding is backed by solid reasoning, reference sources, historical links, and prescriptive recommendations.',
      icon: <Award className="text-blue-600" size={22} />
    }
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="max-w-7xl mx-auto w-full px-6 py-5 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-blue-600">KLAUS</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/workspace')}
            className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            Workspaces
          </button>
          <button 
            onClick={() => handleWorkspaceChoice('enterprise')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-blue-700 transition-all shadow-xs"
          >
            Launch App
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto w-full px-6 py-16 md:py-24 grid md:grid-cols-12 gap-12 items-center">
        {/* Left Info Column */}
        <div className="md:col-span-7 space-y-6 text-left animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold">
            <ShieldCheck size={14} />
            <span>Project Readiness Auditor</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 tracking-tight leading-[1.05]">
            KLAUS
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-slate-800 tracking-tight mt-1">
            Know Before You Build.
          </p>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed">
            An AI-powered Project Readiness Auditor that analyzes product requirements, organizational code archives, and contributor histories to uncover gaps, reusable assets, and hidden technical dependencies.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => handleWorkspaceChoice('student')}
              className="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-slate-800 hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <span>Student Workspace</span>
              <BookOpen size={16} />
            </button>
            <button
              onClick={() => handleWorkspaceChoice('enterprise')}
              className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg text-sm font-semibold hover:bg-blue-700 hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <span>Enterprise Workspace</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Illustration Column */}
        <div className="md:col-span-5 flex items-center justify-center animate-fade-in">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 w-full max-w-sm shadow-sm relative overflow-hidden">
            {/* Minimalist Background Grids */}
            <div className="absolute inset-0 bg-radial-gradient from-blue-50/50 to-transparent opacity-60"></div>
            
            <div className="relative space-y-6">
              {/* Box 1: Requirements */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex items-center gap-3.5 hover:scale-102 transition-transform">
                <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <FileText size={18} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-800">1. Upload Requirements</p>
                  <p className="text-[10px] text-slate-400">PDF, DOCX, or SRS drafts</p>
                </div>
              </div>

              {/* Arrow 1 */}
              <div className="flex justify-center text-slate-300">
                <ArrowRight size={18} className="rotate-90" />
              </div>

              {/* Box 2: Intelligence */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex items-center gap-3.5 hover:scale-102 transition-transform">
                <div className="w-9 h-9 rounded-lg bg-yellow-50 text-yellow-600 flex items-center justify-center shrink-0">
                  <Cpu size={18} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-800">2. Run AI Audit Intelligence</p>
                  <p className="text-[10px] text-slate-400">Scan similarity & expertise maps</p>
                </div>
              </div>

              {/* Arrow 2 */}
              <div className="flex justify-center text-slate-300">
                <ArrowRight size={18} className="rotate-90" />
              </div>

              {/* Box 3: Report */}
              <div className="bg-blue-600 text-white rounded-xl p-4 shadow-sm flex items-center gap-3.5 hover:scale-102 transition-transform">
                <div className="w-9 h-9 rounded-lg bg-white/10 text-white flex items-center justify-center shrink-0">
                  <TrendingUp size={18} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold">3. Readiness Audit Report</p>
                  <p className="text-[10px] text-blue-100">Gaps, Experts, & Reusable Assets</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-50 border-t border-b border-slate-100 py-16 md:py-24">
        <div className="max-w-7xl mx-auto w-full px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Audit Before Development
            </h2>
            <p className="text-slate-500 text-sm">
              Discover gaps and reuse opportunities before writing a single line of production code.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col items-start gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="p-2.5 bg-blue-50/50 rounded-lg">
                  {feature.icon}
                </div>
                <div className="text-left space-y-1">
                  <h3 className="font-bold text-slate-800 text-base">{feature.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto w-full px-6 py-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 border-t border-slate-100 mt-auto">
        <p>© 2026 KLAUS SaaS Inc. All rights reserved.</p>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-slate-600 transition-colors">Support</a>
        </div>
      </footer>
    </div>
  );
};
