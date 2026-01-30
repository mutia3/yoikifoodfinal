
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  FileText, 
  CreditCard, 
  CalendarCheck, 
  Banknote, 
  LogOut, 
  Menu, 
  X
} from 'lucide-react';
import { UserRole, User, StockItem, DailyStock, DailyReport, Expense, Attendance, Payroll } from './types';
import { db, STORAGE_KEYS } from './services/database';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StockOpname from './pages/StockOpname';
import Reports from './pages/Reports';
import Expenses from './pages/Expenses';
import AttendancePage from './pages/Attendance';
import PayrollPage from './pages/Payroll';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Global States (Database)
  const [masterStock, setMasterStock] = useState<StockItem[]>([]);
  const [dailyStocks, setDailyStocks] = useState<DailyStock[]>([]);
  const [reports, setReports] = useState<DailyReport[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [payrollList, setPayrollList] = useState<Payroll[]>([]);

  useEffect(() => {
    db.seedInitialData();
    const savedUser = localStorage.getItem('yoiki_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    // Load data from DB
    setMasterStock(db.get(STORAGE_KEYS.MASTER_STOCK, []));
    setDailyStocks(db.get(STORAGE_KEYS.DAILY_STOCK, []));
    setReports(db.get(STORAGE_KEYS.REPORTS, []));
    setExpenses(db.get(STORAGE_KEYS.EXPENSES, []));
    setAttendances(db.get(STORAGE_KEYS.ATTENDANCE, []));
    setPayrollList(db.get(STORAGE_KEYS.PAYROLL, []));
  }, []);

  // Sync to DB when states change
  useEffect(() => { if (masterStock.length) db.save(STORAGE_KEYS.MASTER_STOCK, masterStock); }, [masterStock]);
  useEffect(() => { db.save(STORAGE_KEYS.DAILY_STOCK, dailyStocks); }, [dailyStocks]);
  useEffect(() => { db.save(STORAGE_KEYS.REPORTS, reports); }, [reports]);
  useEffect(() => { db.save(STORAGE_KEYS.EXPENSES, expenses); }, [expenses]);
  useEffect(() => { db.save(STORAGE_KEYS.ATTENDANCE, attendances); }, [attendances]);
  useEffect(() => { db.save(STORAGE_KEYS.PAYROLL, payrollList); }, [payrollList]);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('yoiki_user', JSON.stringify(loggedInUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('yoiki_user');
  };

  const menuItems = useMemo(() => {
    const items = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.OWNER, UserRole.EMPLOYEE] },
      { id: 'stock', label: 'Stock Opname', icon: Package, roles: [UserRole.OWNER, UserRole.EMPLOYEE] },
      { id: 'reports', label: 'Laporan', icon: FileText, roles: [UserRole.OWNER, UserRole.EMPLOYEE] },
      { id: 'expenses', label: 'Pengeluaran', icon: CreditCard, roles: [UserRole.OWNER, UserRole.EMPLOYEE] },
      { id: 'attendance', label: 'Absensi', icon: CalendarCheck, roles: [UserRole.OWNER, UserRole.EMPLOYEE] },
      { id: 'payroll', label: 'Penggajian', icon: Banknote, roles: [UserRole.OWNER] },
    ];
    return items.filter(item => user && item.roles.includes(user.role));
  }, [user]);

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    const commonProps = { user };
    switch (activeTab) {
      case 'dashboard': return <Dashboard {...commonProps} salesData={reports} expensesData={expenses} />;
      case 'stock': return <StockOpname {...commonProps} masterStock={masterStock} setMasterStock={setMasterStock} dailyStocks={dailyStocks} setDailyStocks={setDailyStocks} />;
      case 'reports': return <Reports {...commonProps} reports={reports} setReports={setReports} />;
      case 'expenses': return <Expenses {...commonProps} expenses={expenses} setExpenses={setExpenses} />;
      case 'attendance': return <AttendancePage {...commonProps} attendances={attendances} setAttendances={setAttendances} />;
      case 'payroll': return <PayrollPage {...commonProps} payrollList={payrollList} setPayrollList={setPayrollList} attendances={attendances} expenses={expenses} />;
      default: return <Dashboard {...commonProps} salesData={reports} expensesData={expenses} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100">
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-orange-600 text-white p-4 rounded-full shadow-lg"
      >
        {isSidebarOpen ? <X /> : <Menu />}
      </button>

      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-950 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6">
          <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
            <span className="bg-orange-600 text-white px-2 py-1 rounded italic">YF</span>
            Yoiki Food
          </h1>
          <p className="text-orange-500 text-[10px] font-bold uppercase tracking-widest mt-1">Finance System</p>
        </div>

        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-lg transition-all
                ${activeTab === item.id 
                  ? 'bg-orange-600 text-white shadow-lg shadow-orange-900/20' 
                  : 'text-slate-400 hover:bg-slate-900 hover:text-orange-500'}
              `}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-slate-500'}`} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-900 bg-black/40">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-orange-600/20 border border-orange-600/50 flex items-center justify-center font-bold text-orange-500">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <p className="text-[10px] text-orange-500 font-bold uppercase">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-950/20 hover:text-red-400 rounded-lg transition-colors border border-transparent hover:border-red-900/30"
          >
            <LogOut className="w-4 h-4" />
            LOGOUT SYSTEM
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-4 lg:p-10">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
              {activeTab.replace('-', ' ')}
            </h2>
            <div className="h-1.5 w-12 bg-orange-600 mt-1"></div>
          </div>
          <div className="hidden md:block">
             <p className="text-slate-500 text-sm font-medium">{new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;
