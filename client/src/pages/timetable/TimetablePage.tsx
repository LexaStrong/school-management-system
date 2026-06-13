import React, { useState, useEffect } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { clsx } from 'clsx';
import api from '../../services/api';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;
const timeSlots = ['07:30', '08:30', '09:30', '10:30', '11:30', '12:30', '13:30', '14:30'];

const subjectColors: Record<string, string> = {
  Mathematics: 'bg-primary-100 border-primary-300 text-primary-800',
  'English Language': 'bg-accent-100 border-accent-300 text-accent-800',
  'Integrated Science': 'bg-success-100 border-success-300 text-success-800',
  'Social Studies': 'bg-warning-100 border-warning-300 text-warning-800',
  ICT: 'bg-indigo-100 border-indigo-300 text-indigo-800',
  French: 'bg-pink-100 border-pink-300 text-pink-800',
  RME: 'bg-teal-100 border-teal-300 text-teal-800',
  'Creative Arts': 'bg-orange-100 border-orange-300 text-orange-800',
  PE: 'bg-sky-100 border-sky-300 text-sky-800',
  Break: 'bg-surface-100 border-surface-300 text-surface-600',
  Assembly: 'bg-surface-50 border-surface-200 text-surface-500',
};

type TimetableEntry = { subject: string; teacher: string; room: string } | null;

const TimetablePage: React.FC = () => {
  const [classes, setClasses] = useState<any[]>([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [timetableData, setTimetableData] = useState<Record<string, TimetableEntry[]>>({});
  const [isLoading, setIsLoading] = useState(false);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await api.get('/academics/classes');
        setClasses(res.data.data);
        if (res.data.data.length > 0) {
          setSelectedClassId(res.data.data[0].id);
        }
      } catch (error) {
        console.error('Failed to load classes');
      }
    };
    fetchClasses();
  }, []);

  useEffect(() => {
    if (!selectedClassId) return;
    
    const fetchTimetable = async () => {
      setIsLoading(true);
      try {
        const res = await api.get('/timetable', { params: { classId: selectedClassId } });
        const slots = res.data.data;
        
        // Transform linear slots into grid format
        const grid: Record<string, TimetableEntry[]> = {
          Monday: Array(8).fill(null),
          Tuesday: Array(8).fill(null),
          Wednesday: Array(8).fill(null),
          Thursday: Array(8).fill(null),
          Friday: Array(8).fill(null),
        };
        
        slots.forEach((slot: any) => {
          const slotIndex = timeSlots.indexOf(slot.startTime);
          if (grid[slot.dayOfWeek] && slotIndex !== -1) {
            grid[slot.dayOfWeek][slotIndex] = {
              subject: slot.subject?.name || 'Unknown',
              teacher: slot.teacher ? `${slot.teacher.firstName} ${slot.teacher.lastName}` : '',
              room: slot.room || ''
            };
          }
        });

        // Inject default breaks and assembly if not present
        if (grid['Monday'] && !grid['Monday'][0]) grid['Monday'][0] = { subject: 'Assembly', teacher: '', room: 'Hall' };
        days.forEach(d => {
          if (grid[d] && !grid[d][3]) grid[d][3] = { subject: 'Break', teacher: '', room: '' };
        });

        setTimetableData(grid);
      } catch (error) {
        console.error('Failed to load timetable');
      } finally {
        setIsLoading(false);
      }
    };
    fetchTimetable();
  }, [selectedClassId]);

  return (
    <div className="space-y-6 page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-900">Timetable</h1>
          <p className="text-surface-500 mt-1">Class schedules and room allocation</p>
        </div>
        <select value={selectedClassId} onChange={(e) => setSelectedClassId(e.target.value)} className="px-4 py-2.5 rounded-xl border border-surface-200 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500/30 shadow-sm">
          {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Timetable grid */}
      <Card padding="none" className="overflow-x-auto min-h-[300px]">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-64 text-surface-500">
             <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
             Loading timetable...
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-surface-50 border-b border-surface-200">
                <th className="px-4 py-3 text-left font-semibold text-surface-600 text-xs uppercase tracking-wider w-20">
                  <Clock className="w-4 h-4 inline mr-1" /> Time
                </th>
                {days.map((day) => (
                  <th key={day} className={clsx(
                    'px-4 py-3 text-center font-semibold text-xs uppercase tracking-wider',
                    today === day ? 'text-primary-700 bg-primary-50' : 'text-surface-600'
                  )}>
                    {day}
                    {today === day && <span className="block text-[10px] font-normal text-primary-500 mt-0.5">Today</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((time, i) => (
                <tr key={time} className="border-b border-surface-100">
                  <td className="px-4 py-3 text-xs font-medium text-surface-500 whitespace-nowrap">
                    {time} – {timeSlots[i + 1] || '15:30'}
                  </td>
                  {days.map((day) => {
                    const entry = timetableData[day]?.[i];
                    if (!entry) {
                      return <td key={day} className="px-2 py-2"><div className="h-16 rounded-lg bg-surface-50 border border-dashed border-surface-200 flex items-center justify-center text-xs text-surface-400">Free</div></td>;
                    }
                    const colors = subjectColors[entry.subject] || 'bg-surface-100 border-surface-300 text-surface-800';
                    return (
                      <td key={day} className={clsx('px-2 py-2', today === day && 'bg-primary-50/30')}>
                        <div className={clsx('rounded-xl border p-2.5 h-16 flex flex-col justify-center transition-all hover:shadow-sm cursor-pointer', colors)}>
                          <p className="font-semibold text-xs leading-tight truncate">{entry.subject}</p>
                          {entry.teacher && (
                            <p className="text-[10px] opacity-70 mt-0.5 truncate">{entry.teacher}</p>
                          )}
                          {entry.room && entry.subject !== 'Break' && entry.subject !== 'Assembly' && (
                            <p className="text-[10px] opacity-60 flex items-center gap-0.5 mt-0.5">
                              <MapPin className="w-2.5 h-2.5" /> {entry.room}
                            </p>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>

      {/* Legend */}
      <Card padding="sm">
        <div className="flex flex-wrap gap-3">
          {Object.entries(subjectColors).filter(([k]) => k !== 'Break' && k !== 'Assembly').map(([subject, colors]) => (
            <div key={subject} className="flex items-center gap-1.5">
              <div className={clsx('w-3 h-3 rounded', colors.split(' ')[0])} />
              <span className="text-xs text-surface-600">{subject}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default TimetablePage;
