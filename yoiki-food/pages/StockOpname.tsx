
import React, { useState } from 'react';
import { User, UserRole, StockItem, DailyStock } from '../types';
import { Package, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';

interface StockProps {
  user: User;
  masterStock: StockItem[];
  setMasterStock: React.Dispatch<React.SetStateAction<StockItem[]>>;
  dailyStocks: DailyStock[];
  setDailyStocks: React.Dispatch<React.SetStateAction<DailyStock[]>>;
}

const StockOpname: React.FC<StockProps> = ({ user, masterStock, setMasterStock, dailyStocks, setDailyStocks }) => {
  const isOwner = user.role === UserRole.OWNER;
  const [activeView, setActiveView] = useState<'MASTER' | 'DAILY'>(isOwner ? 'MASTER' : 'DAILY');
  const [newMaster, setNewMaster] = useState<Partial<StockItem>>({ category: 'RAW', unit: 'pcs' });
  const [newDaily, setNewDaily] = useState<Partial<DailyStock>>({ openingStock: 0, closingStock: 0, unit: 'pcs' });

  const addMasterItem = () => {
    if (newMaster.name && newMaster.quantity !== undefined) {
      const item: StockItem = {
        id: Date.now().toString(),
        name: newMaster.name,
        category: newMaster.category as 'RAW' | 'READY',
        quantity: newMaster.quantity,
        unit: newMaster.unit || 'pcs',
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      setMasterStock([item, ...masterStock]);
      setNewMaster({ category: 'RAW', unit: 'pcs' });
    }
  };

  const addDailyStock = () => {
    if (newDaily.itemName && newDaily.openingStock !== undefined && newDaily.closingStock !== undefined) {
      const sold = newDaily.openingStock - newDaily.closingStock;
      const item: DailyStock = {
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
        employeeId: user.id,
        itemName: newDaily.itemName,
        openingStock: newDaily.openingStock,
        closingStock: newDaily.closingStock,
        unit: newDaily.unit || 'pcs',
        estimatedSales: sold * 15000
      };
      setDailyStocks([item, ...dailyStocks]);
      setNewDaily({ openingStock: 0, closingStock: 0, unit: 'pcs' });
    }
  };

  const removeMasterItem = (id: string) => {
    setMasterStock(masterStock.filter(i => i.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex bg-slate-900 p-1.5 rounded-2xl shadow-xl border border-slate-800 w-fit">
        {isOwner && (
          <button 
            onClick={() => setActiveView('MASTER')}
            className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeView === 'MASTER' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-500 hover:text-orange-500'}`}
          >
            Inventory Catalog
          </button>
        )}
        <button 
          onClick={() => setActiveView('DAILY')}
          className={`px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeView === 'DAILY' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-500 hover:text-orange-500'}`}
        >
          Daily Log
        </button>
      </div>

      {activeView === 'MASTER' && isOwner && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h3 className="font-black text-slate-950 uppercase mb-6 flex items-center gap-2">
              <Plus className="w-5 h-5 text-orange-600" /> New Inventory
            </h3>
            <div className="space-y-5">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama Barang</label>
                <input 
                  type="text" 
                  value={newMaster.name || ''} 
                  onChange={e => setNewMaster({...newMaster, name: e.target.value})}
                  className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-600" 
                  placeholder="Contoh: Ayam"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tipe</label>
                  <select 
                    value={newMaster.category}
                    onChange={e => setNewMaster({...newMaster, category: e.target.value as any})}
                    className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                  >
                    <option value="RAW">Bahan Baku</option>
                    <option value="READY">Produk Jadi</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Qty</label>
                  <input 
                    type="number" 
                    value={newMaster.quantity || ''} 
                    onChange={e => setNewMaster({...newMaster, quantity: Number(e.target.value)})}
                    className="w-full mt-1.5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" 
                  />
                </div>
              </div>
              <button 
                onClick={addMasterItem}
                className="w-full bg-slate-950 text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-orange-600 transition-all shadow-xl"
              >
                Sync Inventory
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-950 text-white">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest">Nama Item</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-center">Tipe</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-center">Stok</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {masterStock.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-8 py-5 font-black text-slate-900 italic tracking-tight uppercase">{item.name}</td>
                    <td className="px-8 py-5 text-center">
                      <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase ${item.category === 'RAW' ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-600'}`}>
                        {item.category === 'RAW' ? 'Mentah' : 'Siap Jual'}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center font-bold text-slate-600">{item.quantity} {item.unit}</td>
                    <td className="px-8 py-5 text-right">
                      <button onClick={() => removeMasterItem(item.id)} className="text-red-500 hover:text-red-700 transition-colors"><Trash2 className="w-5 h-5 ml-auto" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeView === 'DAILY' && (
        <div className="space-y-8">
          <div className="bg-slate-950 p-8 rounded-3xl shadow-2xl border border-slate-800">
            <h3 className="font-black text-white uppercase italic tracking-widest mb-8 flex items-center gap-3">
              <RotateCcw className="w-6 h-6 text-orange-600" /> Terminal Opname
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
              <div className="lg:col-span-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Produk Terjual</label>
                <input 
                  type="text" 
                  value={newDaily.itemName || ''}
                  onChange={e => setNewDaily({...newDaily, itemName: e.target.value})}
                  className="w-full mt-2 px-4 py-3 bg-slate-900 border border-slate-800 text-white rounded-xl outline-none focus:border-orange-600" 
                  placeholder="ID Item"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">In</label>
                  <input 
                    type="number" 
                    value={newDaily.openingStock || ''}
                    onChange={e => setNewDaily({...newDaily, openingStock: Number(e.target.value)})}
                    className="w-full mt-2 px-4 py-3 bg-slate-900 border border-slate-800 text-white rounded-xl outline-none text-center" 
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Out</label>
                  <input 
                    type="number" 
                    value={newDaily.closingStock || ''}
                    onChange={e => setNewDaily({...newDaily, closingStock: Number(e.target.value)})}
                    className="w-full mt-2 px-4 py-3 bg-slate-900 border border-slate-800 text-white rounded-xl outline-none text-center" 
                  />
                </div>
              </div>
              <div className="lg:col-span-2">
                <button 
                  onClick={addDailyStock}
                  className="w-full bg-orange-600 text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-orange-500 transition-all shadow-xl shadow-orange-950/20"
                >
                  Confirm Logs
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tgl</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Item</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Closing</th>
                  <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Revenue (Est)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {dailyStocks.map(ds => (
                  <tr key={ds.id}>
                    <td className="px-8 py-5 text-xs font-bold text-slate-500">{ds.date}</td>
                    <td className="px-8 py-5 font-black text-slate-900 italic uppercase">{ds.itemName}</td>
                    <td className="px-8 py-5 text-center text-slate-600 font-bold">{ds.closingStock} {ds.unit}</td>
                    <td className="px-8 py-5 text-right font-black text-orange-600">
                      {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(ds.estimatedSales)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockOpname;
