
import React, { useState } from 'react';
import { User, Expense } from '../types';
import { DollarSign, Wallet, Users, Plus, Trash2 } from 'lucide-react';

interface ExpenseProps {
  user: User;
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
}

const Expenses: React.FC<ExpenseProps> = ({ user, expenses, setExpenses }) => {
  const [newExpense, setNewExpense] = useState<Partial<Expense>>({
    category: 'OPERATIONAL',
    amount: 0,
    date: new Date().toISOString().split('T')[0]
  });

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
  };

  const addExpense = () => {
    if (newExpense.amount && newExpense.description) {
      const exp: Expense = {
        id: Date.now().toString(),
        date: newExpense.date || '',
        category: newExpense.category as any,
        amount: newExpense.amount,
        description: newExpense.description,
        recordedBy: user.name
      };
      setExpenses([exp, ...expenses]);
      setNewExpense({ category: 'OPERATIONAL', amount: 0, description: '', date: new Date().toISOString().split('T')[0] });
    }
  };

  const removeExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 h-fit">
          <h3 className="font-black text-slate-950 uppercase mb-8 italic tracking-tight text-center">Record Transaction</h3>
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kategori</label>
              <select 
                value={newExpense.category}
                onChange={e => setNewExpense({...newExpense, category: e.target.value as any})}
                className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              >
                <option value="OPERATIONAL">OPERATIONAL</option>
                <option value="DEBT_EMPLOYEE">EMPLOYEE LOAN</option>
                <option value="DEBT_OWNER">OWNER WITHDRAWAL</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-red-600">Amount (Rp)</label>
              <input 
                type="number" 
                value={newExpense.amount || ''}
                onChange={e => setNewExpense({...newExpense, amount: Number(e.target.value)})}
                className="w-full mt-1.5 px-4 py-3 bg-red-50 border border-red-100 text-red-600 font-black rounded-xl outline-none"
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label>
              <textarea 
                value={newExpense.description || ''}
                onChange={e => setNewExpense({...newExpense, description: e.target.value})}
                className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none h-24"
              />
            </div>
            <button 
              onClick={addExpense}
              className="w-full bg-slate-950 text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-xl"
            >
              Confirm Spend
            </button>
          </div>
        </div>

        <div className="md:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
            <h4 className="font-black text-slate-950 uppercase italic tracking-tighter">Transaction Ledger</h4>
          </div>
          <div className="divide-y divide-slate-100">
            {expenses.map(exp => (
              <div key={exp.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-all">
                <div className="flex items-center gap-5">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-sm
                    ${exp.category === 'DEBT_EMPLOYEE' ? 'bg-orange-100 text-orange-600 border-orange-200' : 
                      exp.category === 'DEBT_OWNER' ? 'bg-slate-950 text-white border-slate-800' : 'bg-red-100 text-red-600 border-red-200'}
                  `}>
                    {exp.category === 'DEBT_EMPLOYEE' ? <Users className="w-6 h-6" /> : 
                     exp.category === 'DEBT_OWNER' ? <Wallet className="w-6 h-6" /> : <DollarSign className="w-6 h-6" />}
                  </div>
                  <div>
                    <h5 className="font-black text-slate-950 uppercase italic tracking-tight">{exp.description}</h5>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{exp.date} • Logged by {exp.recordedBy}</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-4">
                  <div>
                    <p className="font-black text-red-600">-{formatIDR(exp.amount)}</p>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{exp.category}</span>
                  </div>
                  <button onClick={() => removeExpense(exp.id)} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
