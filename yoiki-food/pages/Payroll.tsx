
import React, { useState } from 'react';
import { User, UserRole, Payroll, Attendance, Expense } from '../types';
import { Banknote, Calculator, Printer, User as UserIcon, Download } from 'lucide-react';

interface PayrollProps {
  user: User;
  payrollList: Payroll[];
  setPayrollList: React.Dispatch<React.SetStateAction<Payroll[]>>;
  attendances: Attendance[];
  expenses: Expense[];
}

const PayrollPage: React.FC<PayrollProps> = ({ user, payrollList, setPayrollList, attendances, expenses }) => {
  if (user.role !== UserRole.OWNER) {
    return (
      <div className="bg-red-950/10 text-red-600 p-12 rounded-3xl border border-red-200 text-center">
        <h3 className="text-xl font-black uppercase tracking-tighter">RESTRICTED ACCESS</h3>
        <p className="text-sm font-medium mt-2">Only Terminal Owners can access the payroll core.</p>
      </div>
    );
  }

  const [formData, setFormData] = useState({
    employeeName: '',
    attendance: 0,
    rate: 75000,
    bonus: 0,
    debt: 0
  });

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
  };

  const calculateAndAdd = () => {
    if (formData.employeeName && formData.attendance > 0) {
      const total = (formData.attendance * formData.rate) + formData.bonus - formData.debt;
      const newPay: Payroll = {
        id: Date.now().toString(),
        employeeId: 'temp',
        employeeName: formData.employeeName,
        period: new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
        totalAttendance: formData.attendance,
        dailyRate: formData.rate,
        bonus: formData.bonus,
        debtDeduction: formData.debt,
        totalSalary: total
      };
      setPayrollList([newPay, ...payrollList]);
      setFormData({ employeeName: '', attendance: 0, rate: 75000, bonus: 0, debt: 0 });
    }
  };

  const downloadSlip = (payroll: Payroll) => {
    const { jsPDF } = (window as any).jspdf;
    const doc = new jsPDF();
    doc.setFillColor(0, 0, 0);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 165, 0);
    doc.setFontSize(24);
    doc.text("YOIKI FOOD", 20, 25);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text("OFFICIAL PAYROLL TERMINAL SLIP", 20, 32);
    doc.setTextColor(0, 0, 0);
    doc.text(`Employee: ${payroll.employeeName}`, 20, 55);
    doc.text(`Period: ${payroll.period}`, 20, 62);
    (doc as any).autoTable({
      startY: 75,
      head: [['Description', 'Amount']],
      body: [
        ['Base Salary', formatIDR(payroll.totalAttendance * payroll.dailyRate)],
        ['Incentives', `+ ${formatIDR(payroll.bonus)}`],
        ['Deductions', `- ${formatIDR(payroll.debtDeduction)}`],
        [{ content: 'Total Net Pay', styles: { fontStyle: 'bold', fillColor: [240, 240, 240] } }, { content: formatIDR(payroll.totalSalary), styles: { fontStyle: 'bold' } }]
      ],
      headStyles: { fillColor: [255, 165, 0] }
    });
    doc.save(`Slip_${payroll.employeeName}.pdf`);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 h-fit">
          <h3 className="font-black text-slate-900 uppercase italic mb-8">Salary Calculation</h3>
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Employee Identity</label>
              <input 
                type="text" 
                value={formData.employeeName}
                onChange={e => setFormData({...formData, employeeName: e.target.value})}
                className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                placeholder="Full Name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Attendance</label>
                <input 
                  type="number" 
                  value={formData.attendance || ''}
                  onChange={e => setFormData({...formData, attendance: Number(e.target.value)})}
                  className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-center"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Day Rate</label>
                <input 
                  type="number" 
                  value={formData.rate}
                  onChange={e => setFormData({...formData, rate: Number(e.target.value)})}
                  className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-center"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-emerald-600">Performance Bonus</label>
              <input 
                type="number" 
                value={formData.bonus || ''}
                onChange={e => setFormData({...formData, bonus: Number(e.target.value)})}
                className="w-full mt-1.5 px-4 py-3 bg-emerald-50 border border-emerald-100 rounded-xl outline-none font-bold text-emerald-600"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-red-600">Deduction (Debt)</label>
              <input 
                type="number" 
                value={formData.debt || ''}
                onChange={e => setFormData({...formData, debt: Number(e.target.value)})}
                className="w-full mt-1.5 px-4 py-3 bg-red-50 border border-red-100 rounded-xl outline-none font-bold text-red-600"
              />
            </div>
            <button 
              onClick={calculateAndAdd}
              className="w-full bg-orange-600 text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-xl"
            >
              Issue Payroll
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 bg-slate-950 border-b border-slate-800 flex justify-between items-center">
            <h4 className="font-black text-white uppercase italic tracking-tight">Active Payroll Logs</h4>
          </div>
          <div className="divide-y divide-slate-100">
            {payrollList.length > 0 ? payrollList.map(p => (
              <div key={p.id} className="p-8 hover:bg-slate-50 transition-all">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-slate-950 text-orange-500 rounded-2xl flex items-center justify-center border border-slate-800 shadow-xl">
                      <UserIcon className="w-7 h-7" />
                    </div>
                    <div>
                      <h5 className="text-xl font-black text-slate-950 tracking-tight">{p.employeeName}</h5>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{p.period} • {p.totalAttendance} Days Worked</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <h5 className="text-2xl font-black text-orange-600 tracking-tighter">{formatIDR(p.totalSalary)}</h5>
                      <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Net Pay</p>
                    </div>
                    <button onClick={() => downloadSlip(p)} className="p-3 bg-slate-950 text-white rounded-xl hover:bg-orange-600 transition-colors shadow-lg"><Download className="w-5 h-5" /></button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="p-20 text-center text-slate-400 font-bold uppercase text-xs">No payroll history found</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollPage;
