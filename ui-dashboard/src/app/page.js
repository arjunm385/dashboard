'use client';

import { useState, useEffect } from 'react';
import {
  PlayCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  Cog6ToothIcon,
  ServerStackIcon
} from '@heroicons/react/24/outline';

export default function Home() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/config')
      .then(res => res.json())
      .then(data => {
        if (data.config) {
          setConfig(data.config);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load config:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 pb-12">
      {/* Top Navigation */}
      <nav className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-500/20 p-2 rounded-lg">
                <ServerStackIcon className="w-6 h-6 text-indigo-400" />
              </div>
              <span className="font-semibold text-xl tracking-tight">LocalBuild <span className="text-zinc-500 font-normal">Dashboard</span></span>
            </div>
            <div className="flex items-center gap-4">
              {config && (
                <div className="hidden md:flex items-center gap-2 text-xs font-mono bg-neutral-800/50 text-neutral-400 px-3 py-1.5 rounded-full border border-neutral-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  {config.project.name} v{config.project.version}
                </div>
              )}
              <button className="p-2 text-neutral-400 hover:text-white transition-colors rounded-full hover:bg-neutral-800">
                <Cog6ToothIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">
              {loading ? 'Loading Context...' : config ? `Deploying ${config.project.name}` : 'Build & Deploy'}
            </h1>
            <p className="text-neutral-400">
              {config ? `Automation workflows for the ${config.project.name} project.` : 'Manage your local automation workflows.'}
            </p>
          </div>
          <div className="flex gap-3">
            <button className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white px-4 py-2.5 rounded-lg border border-neutral-700 transition-all font-medium text-sm">
              <ClockIcon className="w-4 h-4" />
              View Logs
            </button>
            <button className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-lg shadow-[0_0_15px_rgba(79,70,229,0.5)] transition-all font-medium text-sm disabled:opacity-50" disabled={loading}>
              <PlayCircleIcon className="w-5 h-5" />
              Run All Steps
            </button>
          </div>
        </div>

        {/* Dynamic Project Context */}
        {!loading && config && (
          <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-indigo-500/10 to-transparent border border-indigo-500/20 rounded-xl p-4">
              <h3 className="text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">Target Image</h3>
              <p className="font-mono text-sm text-indigo-100">{config.project.image_name}:{config.project.version}</p>
            </div>
            <div className="bg-gradient-to-br from-sky-500/10 to-transparent border border-sky-500/20 rounded-xl p-4">
              <h3 className="text-sky-400 text-xs font-semibold uppercase tracking-wider mb-2">Container Name</h3>
              <p className="font-mono text-sm text-sky-100">{config.project.container_name}</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 rounded-xl p-4">
              <h3 className="text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">Artifact Target</h3>
              <p className="font-mono text-sm text-emerald-100">{config.project.artifact_parent_folder}/</p>
            </div>
          </div>
        )}

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
              <h3 className="font-medium text-neutral-300 text-sm uppercase tracking-wider">Status</h3>
            </div>
            <p className="text-2xl font-semibold">Ready</p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <ClockIcon className="w-5 h-5 text-neutral-500" />
              <h3 className="font-medium text-neutral-300 text-sm uppercase tracking-wider">Last Build</h3>
            </div>
            <p className="text-2xl font-semibold">Pending First Run</p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircleIcon className="w-5 h-5 text-neutral-500" />
              <h3 className="font-medium text-neutral-300 text-sm uppercase tracking-wider">Success Rate</h3>
            </div>
            <p className="text-2xl font-semibold text-neutral-500">N/A</p>
          </div>
        </div>

        {/* Pipeline Steps */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Pipeline Steps</h2>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-sm">

            {/* Step 1 */}
            <div className="p-5 border-b border-neutral-800 flex items-center justify-between hover:bg-neutral-800/50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center font-semibold text-neutral-400">1</div>
                <div>
                  <h4 className="font-medium text-lg text-neutral-200">Maven Build</h4>
                  <p className="text-neutral-500 text-sm font-mono mt-1">mvn clean install -DskipTests</p>
                </div>
              </div>
              <button disabled={loading} className="opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-md py-1.5 px-3 text-sm font-medium disabled:opacity-0">
                Run Step
              </button>
            </div>

            {/* Step 2 */}
            <div className="p-5 border-b border-neutral-800 flex items-center justify-between hover:bg-neutral-800/50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center font-semibold text-neutral-400">2</div>
                <div>
                  <h4 className="font-medium text-lg text-neutral-200">Docker Image Build</h4>
                  <p className="text-neutral-500 text-sm font-mono mt-1">
                    {loading ? 'Loading...' : config ? `docker build -t ${config.project.image_name}:${config.project.version} .` : 'docker build ...'}
                  </p>
                </div>
              </div>
              <button disabled={loading} className="opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-md py-1.5 px-3 text-sm font-medium disabled:opacity-0">
                Run Step
              </button>
            </div>

            {/* Step 3 */}
            <div className="p-5 flex items-center justify-between hover:bg-neutral-800/50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center font-semibold text-neutral-400">3</div>
                <div>
                  <h4 className="font-medium text-lg text-neutral-200">Start Container</h4>
                  <p className="text-neutral-500 text-sm font-mono mt-1">
                    {loading ? 'Loading...' : config ? `docker run --name ${config.project.container_name} ...` : 'docker run ...'}
                  </p>
                </div>
              </div>
              <button disabled={loading} className="opacity-0 group-hover:opacity-100 transition-opacity bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-md py-1.5 px-3 text-sm font-medium disabled:opacity-0">
                Run Step
              </button>
            </div>

          </div>
        </div>

        {/* Live Terminal Output Mock */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Terminal Output</h2>
            <span className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-full border border-emerald-400/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Live
            </span>
          </div>
          <div className="bg-[#0D0D0D] border border-neutral-800 rounded-xl p-4 font-mono text-sm text-neutral-300 h-64 overflow-y-auto shadow-inner relative">
            <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-[#0D0D0D] to-transparent pointer-events-none"></div>
            <p className="text-neutral-500">$ waiting for commands...</p>
          </div>
        </div>

      </main>
    </div>
  );
}
