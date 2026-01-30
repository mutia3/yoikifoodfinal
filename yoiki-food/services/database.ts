
import { StockItem, DailyStock, DailyReport, Expense, Attendance, Payroll } from '../types';

const STORAGE_KEYS = {
  MASTER_STOCK: 'yf_master_stock',
  DAILY_STOCK: 'yf_daily_stock',
  REPORTS: 'yf_reports',
  EXPENSES: 'yf_expenses',
  ATTENDANCE: 'yf_attendance',
  PAYROLL: 'yf_payroll'
};

export const db = {
  save: (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  },

  get: <T>(key: string, defaultValue: T): T => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  },

  // Initial Data Seed
  seedInitialData: () => {
    if (!localStorage.getItem(STORAGE_KEYS.MASTER_STOCK)) {
      localStorage.setItem(STORAGE_KEYS.MASTER_STOCK, JSON.stringify([
        { id: '1', name: 'Ayam Ungkep', category: 'READY', quantity: 45, unit: 'pcs', lastUpdated: '2023-11-20' },
        { id: '2', name: 'Beras Super', category: 'RAW', quantity: 20, unit: 'kg', lastUpdated: '2023-11-20' }
      ]));
    }
  }
};

export { STORAGE_KEYS };
