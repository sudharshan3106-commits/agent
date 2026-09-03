import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Sparkles,
  Layers,
  Map,
  BrainCircuit,
  Briefcase,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Zap,
  Code2
} from 'lucide-react';
import Badge from '../components/common/Badge';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      {/* Top Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 text-white shadow-md shadow-brand-600/30">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white font-display">AI Skill Twin</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-2 rounded-xl transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/dashboard"
              className="text-xs font-semibold px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white shadow-md shadow-brand-600/25 transition-all flex items-center gap-1.5"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <div className="relative overflow-hidden py-16 sm:py-24">
          {/* Subtle Background Glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
            <Badge variant="brand" size="lg" className="mx-auto font-medium">
              <Sparkles className="w-4 h-4 text-brand-400" />
              Intelligent Career Platform for Students & Job Seekers
            </Badge>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight font-display">
              Your Evolving <span className="gradient-text">Digital Skill Twin</span> for Career Mastery
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              AI Skill Twin creates a real-time multidimensional representation of your technical skills, aptitude, learning velocity, and job readiness. Powered by personalized roadmaps, skill-gap detection, and AI mentorship.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/dashboard"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold shadow-xl shadow-brand-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" />
                <span>Explore Student Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/register"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-sm font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>Create Student Account</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/80">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-white">Platform Modules & Architecture</h2>
            <p className="text-xs text-slate-400 mt-1">Foundation setup ready for Supabase Auth, PostgreSQL, and Google Gemini AI.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'AI Skill Twin Model',
                desc: 'Continuous digital representation of skills, achievements, and technical benchmarks.',
                icon: Sparkles,
                link: '/skill-twin',
                color: 'text-brand-400'
              },
              {
                title: 'Skill-Gap Detection',
                desc: 'Automated gap analysis against live industry target roles and market standards.',
                icon: Layers,
                link: '/skill-gaps',
                color: 'text-rose-400'
              },
              {
                title: 'Personalized Roadmap',
                desc: 'AI-curated learning paths tailored to your current gaps and graduation timeline.',
                icon: Map,
                link: '/roadmap',
                color: 'text-emerald-400'
              },
              {
                title: 'Aptitude & Adaptive Tests',
                desc: 'Cognitive, logical, and verbal speed testing with percentile benchmarks.',
                icon: BrainCircuit,
                link: '/aptitude',
                color: 'text-cyan-400'
              },
              {
                title: 'Job & Location Matching',
                desc: 'Direct career matching based on skill twin vector similarity and work preferences.',
                icon: Briefcase,
                link: '/jobs',
                color: 'text-amber-400'
              },
              {
                title: 'Job Readiness Prediction',
                desc: 'Predictive readiness scores across market tiers, company benchmarks, and roles.',
                icon: TrendingUp,
                link: '/job-readiness',
                color: 'text-purple-400'
              },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <Link
                  key={i}
                  to={f.link}
                  className="p-6 rounded-2xl glass-card glass-card-hover group border border-slate-800 block"
                >
                  <div className={`p-3 rounded-xl bg-slate-900 border border-slate-800 w-fit mb-4 ${f.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{f.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <p>© 2026 AI Skill Twin — Intelligent Student Career Platform. Initial Foundation Setup.</p>
      </footer>
    </div>
  );
}
