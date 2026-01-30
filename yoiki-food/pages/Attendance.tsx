
import React, { useState } from 'react';
import { User, Attendance } from '../types';
import { Clock, CheckCircle, UserCheck, Calendar } from 'lucide-react';

interface AttendanceProps {
  user: User;
  attendances: Attendance[];
  setAttendances: React.Dispatch<React.SetStateAction<Attendance[]>>;
}

const AttendancePage: React.FC<AttendanceProps> = ({ user, attendances, setAttendances }) => {
  const isOwner = user.role === 'OWNER';
  
  const clockIn = () => {
    const today = new Date().toISOString().split('T')[0];
    const alreadyPresent = attendances.find(a => a.date === today && a.employeeId === user.id);
    
    if (alreadyPresent) {
      alert("Clock-in already verified for today.");
      return;
    }

    const newAtt: Attendance = {
      id: Date.now().toString(),
      date: today,
      employeeId: user.id,
      employeeName: user.name,
      status: 'PRESENT'
    };
    setAttendances([newAtt, ...attendances]);
  };

  const isAlreadyClockedIn = () => {
    const today = new Date().toISOString().split('T')[0];
    return !!attendances.find(a => a.date === today && a.employeeId === user.id);
  };

  return (
    <div className="space-y-8">
      {!isOwner && (
        <div className="bg-slate-950 p-12 rounded-3xl shadow-2xl border border-slate-800 text-center space-y-6">
          <div className="w-24 h-24 bg-orange-600 text-white rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-orange-950/50 group">
            <Clock className="w-12 h-12 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">Security Clock-In</h3>
            <p className="text-slate-500 text-sm font-medium mt-2">Active Session: <span className="text-orange-500 uppercase">{user.name}</span></p>
          </div>
          <button
            onClick={clockIn}
            disabled={isAlreadyClockedIn()}
            className={`
              px-16 py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl transition-all
              ${isAlreadyClockedIn() 
                ? 'bg-slate-900 text-slate-600 cursor-not-allowed border border-slate-800' 
                : 'bg-orange-600 text-white hover:bg-orange-500 shadow-orange-950/20 active:scale-95'}
            `}
          >
            {isAlreadyClockedIn() ? 'ID VERIFIED' : 'INITIATE ATTENDANCE'}
          </button>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-950">
          <h3 className="font-black text-white uppercase italic tracking-widest flex items-center gap-3">
            <UserCheck className="w-6 h-6 text-orange-600" /> Log Archive
          </h3>
          <div className="flex gap-4">
             <div className="text-[10px] bg-orange-600 text-white px-4 py-1.5 rounded-full font-black uppercase tracking-widest">Active Logs: {attendances.length}</div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Timestamp</th>
                {isOwner && <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Identity</th>}
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {attendances.length > 0 ? attendances.map(att => (
                <tr key={att.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5 flex items-center gap-3 text-slate-600 font-bold">
                    <Calendar className="w-4 h-4 text-orange-500" /> {att.date}
                  </td>
                  {isOwner && <td className="px-8 py-5 font-black text-slate-950 uppercase italic">{att.employeeName}</td>}
                  <td className="px-8 py-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black bg-emerald-100 text-emerald-700 uppercase tracking-widest">
                      <CheckCircle className="w-3 h-3" /> VERIFIED
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right text-slate-400 text-[10px] font-bold uppercase tracking-widest">08:00 WIB • YF-SYS-{att.id.slice(-4)}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-slate-400 font-bold uppercase text-xs">No active logs found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
