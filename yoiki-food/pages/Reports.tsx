
import React, { useState } from 'react';
import { User, DailyReport } from '../types';
import { FileDown, Plus, Trash2 } from 'lucide-react';

interface ReportProps {
  user: User;
  reports: DailyReport[];
  setReports: React.Dispatch<React.SetStateAction<DailyReport[]>>;
}

const Reports: React.FC<ReportProps> = ({ user, reports, setReports }) => {
  const [newReport, setNewReport] = useState<Partial<DailyReport>>({
    totalSales: 0,
    depositedAmount: 0,
    date: new Date().toISOString().split('T')[0]
  });

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
  };

  const addReport = () => {
    if (newReport.totalSales && newReport.date) {
      const report: DailyReport = {
        id: Date.now().toString(),
        date: newReport.date,
        totalSales: newReport.totalSales,
        depositedAmount: newReport.depositedAmount || 0,
        employeeId: user.id,
        notes: newReport.notes || ''
      };
      setReports([report, ...reports]);
      setNewReport({ totalSales: 0, depositedAmount: 0, date: new Date().toISOString().split('T')[0] });
    }
  };

  const deleteReport = (id: string) => {
    setReports(reports.filter(r => r.id !== id));
  };

  const downloadPDFReport = (type: string) => {
    const { jsPDF } = (window as any).jspdf;
    const doc = new jsPDF();
    
    doc.setFillColor(0, 0, 0);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 165, 0);
    doc.setFontSize(24);
    doc.text("YOIKI FOOD", 20, 25);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text(`LAPORAN KEUANGAN - ${type.toUpperCase()}`, 20, 32);

    const body = reports.map(r => [
      r.date, 
      formatIDR(r.totalSales), 
      formatIDR(r.depositedAmount), 
      r.depositedAmount >= r.totalSales ? 'MATCH' : 'DEFICIT',
      r.notes || '-'
    ]);

    (doc as any).autoTable({
      startY: 50,
      head: [['Tanggal', 'Penjualan', 'Setoran', 'Status', 'Catatan']],
      body: body,
      theme: 'grid',
      headStyles: { fillColor: [0, 0, 0], textColor: [255, 165, 0] }
    });

    doc.save(`Laporan_${type}_YoikiFood.pdf`);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {['Harian', 'Mingguan', 'Bulanan', 'Tahunan'].map(type => (
          <button 
            key={type}
            onClick={() => downloadPDFReport(type)}
            className="flex flex-col items-center justify-center p-6 bg-slate-950 text-white border border-slate-800 rounded-3xl hover:bg-orange-600 transition-all group shadow-xl"
          >
            <FileDown className="w-8 h-8 text-orange-500 group-hover:text-white mb-3" />
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-white">Export</p>
            <p className="font-black text-lg uppercase italic tracking-tighter">{type}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="font-black text-slate-950 uppercase mb-8 italic tracking-tight">Sync Daily Report</h3>
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tgl Laporan</label>
              <input 
                type="date" 
                value={newReport.date}
                onChange={e => setNewReport({...newReport, date: e.target.value})}
                className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Revenue</label>
              <input 
                type="number" 
                value={newReport.totalSales || ''}
                onChange={e => setNewReport({...newReport, totalSales: Number(e.target.value)})}
                className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-orange-600" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-emerald-600">Disetorkan (Cash)</label>
              <input 
                type="number" 
                value={newReport.depositedAmount || ''}
                onChange={e => setNewReport({...newReport, depositedAmount: Number(e.target.value)})}
                className="w-full mt-1.5 px-4 py-3 bg-emerald-50 border border-emerald-100 rounded-xl outline-none font-bold text-emerald-600" 
              />
            </div>
            <button 
              onClick={addReport}
              className="w-full bg-slate-950 text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-xl"
            >
              Commit Report
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
           <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
            <h4 className="font-black text-slate-950 uppercase italic tracking-tighter">Report Archives</h4>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tanggal</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Revenue</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {reports.map(r => {
                const diff = r.depositedAmount - r.totalSales;
                return (
                  <tr key={r.id}>
                    <td className="px-8 py-5 text-xs font-bold text-slate-500">{r.date}</td>
                    <td className="px-8 py-5 font-bold text-slate-900">{formatIDR(r.totalSales)}</td>
                    <td className="px-8 py-5 text-center">
                      <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase ${diff >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                        {diff >= 0 ? 'MATCH' : 'DEFICIT'}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <button onClick={() => deleteReport(r.id)} className="text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4 ml-auto" /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
