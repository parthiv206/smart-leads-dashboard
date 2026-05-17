import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

export const Dashboard = () => {
  const [leads, setLeads] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLeads = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://localhost:5001/api/leads?search=${search}&status=${status}&page=${page}`);
        const json = await res.json();
        setLeads(json.data || []);
      } catch (err) {
        console.error("Error connecting to backend server:", err);
      }
      setLoading(false);
    };
    
    const delayTimer = setTimeout(() => {
      fetchLeads();
    }, 500);

    return () => clearTimeout(delayTimer);
  }, [search, status, page]);

  const exportToCSV = () => {
    if (leads.length === 0) return alert("No active data records available for export!");
    
    const csvHeaders = "Name,Email,Status\n";
    const csvRows = leads.map((l: any) => `"${l.name}","${l.email}","${l.status}"`).join("\n");
    const blob = new Blob([csvHeaders + csvRows], { type: 'text/csv' });
    
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', 'Smart_Leads_Report.csv');
    a.click();
  };

  return (
    <div className="p-8 bg-slate-900 min-h-screen text-slate-100">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-extrabold text-white">Smart Leads Dashboard</h1>
          <p className="text-slate-400 mt-2">Manage, sort, and process target business prospects in real-time.</p>
        </header>
        
        <div className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col md:flex-row gap-4 flex-1 w-full">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search leads by name or email..." 
                className="bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-4 py-2.5 w-full focus:outline-none focus:border-blue-500 text-white"
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              />
            </div>
            
            <select 
              onChange={(e) => { setStatus(e.target.value); setPage(1); }} 
              className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-slate-300 focus:outline-none focus:border-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Lost">Lost</option>
            </select>
          </div>

          <button 
            onClick={exportToCSV} 
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-semibold transition-colors shadow-md w-full md:w-auto whitespace-nowrap"
          >
            📊 Export CSV Spreadsheet
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center text-blue-400 font-medium">Fetching real-time data...</div>
        ) : leads.length === 0 ? (
          <div className="p-12 text-center bg-slate-800 rounded-xl border border-slate-700 text-slate-400">
            No query parameters match existing pipeline records.
          </div>
        ) : (
          <div className="overflow-x-auto bg-slate-800 border border-slate-700 rounded-xl shadow-xl">
            <table className="min-w-full divide-y divide-slate-700">
              <thead className="bg-slate-850">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-300">Prospect Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-300">Email Address</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-300">Pipeline Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700 bg-slate-800">
                {leads.map((lead: any) => (
                  <tr key={lead._id} className="hover:bg-slate-750 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{lead.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{lead.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
