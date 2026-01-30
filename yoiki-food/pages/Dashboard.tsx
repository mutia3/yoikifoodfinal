
import React, { useState, useMemo } from 'react';
import { User, DailyReport, Expense } from '../types';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Wallet, Sparkles, Loader2 } from 'lucide-react';
import { getFinancialInsight } from '../services/geminiService';

interface DashboardProps {
  user: User;
  salesData: DailyReport[];
  expensesData: Expense[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, salesData, expensesData }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const fetchInsight = async () => {
    setLoadingInsight(true);
    const result = await getFinancialInsight({ sales: salesData, expenses: expensesData });
    setInsight(result);
    setLoadingInsight(false);
  };

  const totals = useMemo(() => {
    const sales = salesData.reduce((acc, curr) => acc + curr.totalSales, 0);
    const expenses = expensesData.reduce((acc, curr) => acc + curr.amount, 0);
    const deposited = salesData.reduce((acc, curr) => acc + curr.depositedAmount, 0);
    return {
      sales,
      expenses,
      profit: sales - expenses,
      pending: sales - deposited
    };
  }, [salesData, expensesData]);

  const chartData = useMemo(() => {
    return [...salesData].reverse().slice(-7).map(d => ({
      name: d.date.split('-').slice(1).join('/'),
      sales: d.totalSales
    }));
  }, [salesData]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Sales</p>
          <h3 className="text-2xl font-black text-slate-950 mt-1">{formatCurrency(totals.sales)}</h3>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center">
              <TrendingDown className="w-6 h-6" />
            </div>
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Expenses</p>
          <h3 className="text-2xl font-black text-slate-950 mt-1">{formatCurrency(totals.expenses)}</h3>
        </div>

        <div className="bg-slate-950 p-6 rounded-3xl shadow-xl border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-orange-950/50">
              <Wallet className="w-6 h-6" />
            </div>
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Current Profit</p>
          <h3 className="text-2xl font-black text-white mt-1">{formatCurrency(totals.profit)}</h3>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deposit Gap</p>
          <h3 className="text-2xl font-black text-slate-950 mt-1">{formatCurrency(totals.pending)}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
          <h3 className="text-xl font-black text-slate-900 uppercase italic mb-8">Recent Revenue Trend</h3>
          <div className="h-80">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ea580c" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} tickFormatter={(val) => `Rp${val/1000}k`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }}
                    itemStyle={{ color: '#f97316', fontSize: '12px', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#ea580c" fillOpacity={1} fill="url(#colorSales)" strokeWidth={4} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 font-bold uppercase text-xs">No data to display</div>
            )}
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl shadow-2xl flex flex-col border border-slate-800">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-orange-500" />
            <h3 className="font-black text-lg text-white uppercase tracking-tight">AI Financial Insight</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {!insight && !loadingInsight && (
              <div className="text-slate-500 text-xs font-medium italic border-l-2 border-orange-600 pl-4 py-2">
                Click "Generate" for an AI-powered analysis of your current business performance.
              </div>
            )}
            
            {loadingInsight && (
              <div className="flex flex-col items-center justify-center h-full gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                <p className="text-slate-400 text-xs font-bold animate-pulse uppercase">Syncing with AI...</p>
              </div>
            )}
            
            {insight && (
              <div className="text-xs leading-relaxed text-slate-300 bg-slate-800/50 p-5 rounded-2xl border border-slate-700">
                {insight}
              </div>
            )}
          </div>

          <button
            onClick={fetchInsight}
            disabled={loadingInsight}
            className="mt-8 w-full bg-orange-600 text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-xl shadow-orange-950/20"
          >
            {loadingInsight ? 'Analyzing...' : (insight ? 'Refresh Insight' : 'Generate Analysis')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
