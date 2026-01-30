
export enum UserRole {
  OWNER = 'OWNER',
  EMPLOYEE = 'EMPLOYEE'
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  name: string;
}

export interface StockItem {
  id: string;
  name: string;
  category: 'RAW' | 'READY';
  quantity: number;
  unit: string;
  lastUpdated: string;
}

export interface DailyStock {
  id: string;
  date: string;
  employeeId: string;
  itemName: string;
  openingStock: number;
  closingStock: number;
  unit: string;
  estimatedSales: number;
}

export interface DailyReport {
  id: string;
  date: string;
  totalSales: number;
  depositedAmount: number;
  employeeId: string;
  notes?: string;
}

export interface Expense {
  id: string;
  date: string;
  category: 'OPERATIONAL' | 'DEBT_EMPLOYEE' | 'DEBT_OWNER' | 'OTHER';
  amount: number;
  description: string;
  recordedBy: string;
}

export interface Attendance {
  id: string;
  date: string;
  employeeId: string;
  employeeName: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
}

export interface Payroll {
  id: string;
  employeeId: string;
  employeeName: string;
  period: string; // MM-YYYY
  totalAttendance: number;
  dailyRate: number;
  bonus: number;
  debtDeduction: number;
  totalSalary: number;
}
