import React from 'react';
import { LayoutGrid, Zap, Database, Activity, Target, UserCheck, AlertTriangle } from 'lucide-react';

const DashboardDemo = () => {
  
  // Fake Operational Data - Realistic Startup Numbers
  const pipelines = [
    { name: "Invoice processing workflow", status: "Running", automated: 45, anomalies: 1, type: "Operational" },
    { name: "ERP database sync", status: "Running", automated: 1100, anomalies: 0, type: "Data" },
    { name: "Logistics routing optimization", status: "Pending review", automated: 0, anomalies: 3, type: "Operations" },
    { name: "System data ingestion [Rest API]", status: "Running", automated: 8700, anomalies: 0, type: "System" },
  ];

  return (
    <div className="w-full h-full bg-[#fcfcfb] text-neutral-900 border border-neutral-300 shadow-sm p-4 md:p-6 overflow-hidden">
      
      {/* --------------------------------------------------
          Dashboard Header - Stark, Matte Style
      -------------------------------------------------- */}
      <header className="flex items-center justify-between pb-6 mb-6 border-b border-neutral-300">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-black">DeepScale Operational Hub</h1>
          <p className="text-sm text-neutral-600">MVP Staging Environment | Version 0.1.2-beta</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-neutral-900">Sneha Gupta</p>
            <p className="text-xs text-neutral-500">sneha@deepscalesoftserves.in</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-white font-bold text-sm">SG</div>
        </div>
      </header>

      {/* --------------------------------------------------
          Main Dashboard Layout - Three Column Grid
      -------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Navigation Sidebar (For the dashboard feel) */}
        <nav className="col-span-1 border border-neutral-200 bg-white p-5 h-[calc(100vh-200px)] lg:h-auto">
          <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-8">Menu</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-neutral-100 text-black font-medium border border-neutral-300 text-sm">
              <LayoutGrid className="w-4 h-4" /> Overview
            </div>
            {[
              { label: "Active Pipelines", icon: GitMerge },
              { label: "Automation Rules", icon: Zap },
              { label: "Data Sources", icon: Database },
              { label: "System Insights", icon: Activity },
              { label: "Settings", icon: Settings }
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3 p-3 text-neutral-800 hover:bg-neutral-50 text-sm cursor-pointer">
                <item.icon className="w-4 h-4 text-neutral-600" /> {item.label}
              </div>
            ))}
          </div>
        </nav>

        {/* --------------------------------------------------
            Main Content Area
        -------------------------------------------------- */}
        <main className="col-span-1 lg:col-span-3 space-y-8">
          
          {/* KPI Metrics Row - Minimalist, Matte White */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Pipelines", value: 14, icon: Target },
              { label: "Automation Triggered", value: "3,210", icon: Zap },
              { label: "Database Sources", value: 3, icon: Database },
              { label: "Anomalies Detected", value: 4, icon: AlertTriangle, urgent: true }
            ].map(kpi => (
              <div key={kpi.label} className={`bg-white border p-6 flex flex-col justify-between h-32 ${kpi.urgent ? 'border-neutral-900' : 'border-neutral-200'}`}>
                <div className="flex items-center gap-2 mb-3">
                  <kpi.icon className={`w-4 h-4 ${kpi.urgent ? 'text-black' : 'text-neutral-600'}`} />
                  <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-600">{kpi.label}</h4>
                </div>
                <p className={`text-4xl font-semibold text-black tracking-tight ${kpi.urgent ? 'text-black' : 'text-neutral-900'}`}>
                  {kpi.value}
                </p>
              </div>
            ))}
          </section>

          {/* --------------------------------------------------
              Active Workflow Pipelines - Table Format
          -------------------------------------------------- */}
          <section className="border border-neutral-200 bg-white">
            <div className="px-6 py-4 border-b border-neutral-200">
              <h3 className="text-lg font-semibold text-black">Active Workflow Pipelines</h3>
              <p className="text-sm text-neutral-600">Currently deployed operational data streams.</p>
            </div>
            
            <div className="overflow-x-auto text-sm">
              <table className="w-full text-left">
                <thead className="border-b border-neutral-200 bg-neutral-50">
                  <tr>
                    {["Pipeline Name", "Type", "Status", "AI Decisions (24h)", "Operational Anomalies"].map(header => (
                      <th key={header} className="px-6 py-3 font-semibold text-neutral-900">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pipelines.map(p => (
                    <tr key={p.name} className="border-b border-neutral-200 last:border-b-0 hover:bg-neutral-50/50">
                      <td className="px-6 py-4 font-medium text-black">{p.name}</td>
                      <td className="px-6 py-4 text-neutral-800">{p.type}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 text-xs font-medium border ${p.status === 'Running' ? 'bg-emerald-50 text-emerald-900 border-emerald-300' : 'bg-neutral-100 text-neutral-800 border-neutral-300'}`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-neutral-800 font-mono text-xs">{p.automated}</td>
                      <td className={`px-6 py-4 font-medium ${p.anomalies > 0 ? 'text-neutral-950 flex items-center gap-2' : 'text-neutral-800'}`}>
                        {p.anomalies > 0 && <AlertTriangle className="w-4 h-4 text-neutral-800" fill="currentColor" />}
                        {p.anomalies} anomalies
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* --------------------------------------------------
              Live Operational AI Stream - Bottom Log
          -------------------------------------------------- */}
          <section className="bg-white border border-neutral-200 p-6 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-neutral-600">Live AI Operational Log</h4>
            <div className="font-mono text-xs bg-neutral-950 p-6 text-neutral-300 space-y-2 overflow-auto h-40 max-w-none">
              <p>[INFO] Data routing pipeline "System data ingestion [Rest API]" stabilized. System state synced to main database.</p>
              <p>[DECISION] AI automated rule "Anomaly Detected: Diagnostics Routing" triggered on Invoice processing workflow.</p>
              <p className="text-neutral-500">[SYSTEM] Anomaly detected in "Logistics routing optimization" [ID: LRO-873]. AI decision paused - Routing to Sneha [Human-in-the-loop].</p>
              <p>[DECISION] Pipeline data parsing rule "API Ingestion parsing" automated 310 data entries.</p>
              <p className="text-neutral-500">[INFO] Database monitoring "ERP database sync" [ID: ERP-321] complete. System synchronized at 1100 requests. </p>
            </div>
          </section>

        </main>
      </div>

    </div>
  );
};

// Simplified Settings and GitMerge components to allow DashboardDemo to compile
const GitMerge = (props) => <Database {...props} />;
const Settings = (props) => <Database {...props} />;

export default DashboardDemo;