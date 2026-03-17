'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, Clock, User, ChevronRight } from 'lucide-react';
import { supabase } from '@/utils/supabase';

// Tipe data (sesuai schema.sql yang kita buat)
interface Schedule {
  id: number;
  class_name: string;
  subject_name: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  room?: string;
}

// Data Dummy (Mock) untuk tampilan awal jika database belum siap
const MOCK_SCHEDULES: Schedule[] = [
  { id: 1, class_name: '10 IPA 1', subject_name: 'Matematika', day_of_week: 1, start_time: '07:30', end_time: '09:00', room: 'R.101' },
  { id: 2, class_name: '11 IPS 2', subject_name: 'Matematika', day_of_week: 1, start_time: '09:30', end_time: '11:00', room: 'R.202' },
  { id: 3, class_name: '12 IPA 3', subject_name: 'Fisika', day_of_week: 2, start_time: '08:00', end_time: '09:30', room: 'Lab Fisika' },
  { id: 4, class_name: '10 IPA 1', subject_name: 'Fisika', day_of_week: 3, start_time: '13:00', end_time: '14:30', room: 'Lab Fisika' },
];

export default function DashboardPage() {
  const [schedules, setSchedules] = useState<Schedule[]>(MOCK_SCHEDULES);
  const [loading, setLoading] = useState(false); // Ubah ke true jika sudah connect Supabase

  useEffect(() => {
    // TODO: Uncomment ini untuk fetch data dari Supabase
    /*
    const fetchSchedules = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('schedules')
        .select(`
          id,
          start_time,
          end_time,
          day_of_week,
          classes(name),
          subjects(name)
        `)
        .eq('teacher_id', 'YOUR_USER_ID'); // Ambil dari auth user

      if (data) {
        // Transform data sesuai interface Schedule
        const formatted = data.map(item => ({
          id: item.id,
          class_name: item.classes?.name || '',
          subject_name: item.subjects?.name || '',
          day_of_week: item.day_of_week,
          start_time: item.start_time,
          end_time: item.end_time
        }));
        setSchedules(formatted);
      }
      setLoading(false);
    };
    // fetchSchedules();
    */
  }, []);

  const today = new Date().getDay(); // 0=Minggu, 1=Senin...
  const todaySchedules = schedules.filter(s => s.day_of_week === today || (today === 0 && s.day_of_week === 1)); // Mock: Tampilkan Senin jika Minggu

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Selamat Datang, Bapak/Ibu Guru</h1>
        <p className="text-gray-500">Berikut adalah jadwal mengajar Anda hari ini.</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Kelas Hari Ini</p>
            <h3 className="text-2xl font-bold text-gray-800">{todaySchedules.length}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-full">
            <User size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Siswa (Estimasi)</p>
            <h3 className="text-2xl font-bold text-gray-800">{todaySchedules.length * 30}</h3>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Clock size={20} className="text-blue-500" />
        Jadwal Hari Ini
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <p className="text-gray-500">Memuat jadwal...</p>
        ) : todaySchedules.length > 0 ? (
          todaySchedules.map((schedule) => (
            <div key={schedule.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-start md:items-center">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-md">
                    {schedule.start_time} - {schedule.end_time}
                  </span>
                  <span className="text-gray-400 text-sm">•</span>
                  <span className="text-gray-600 text-sm font-medium">{schedule.room || 'Ruang Umum'}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900">{schedule.subject_name}</h3>
                <p className="text-gray-500">{schedule.class_name}</p>
              </div>
              
              <Link 
                href={`/kelas/${schedule.id}`} 
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors w-full md:w-auto justify-center"
              >
                Mulai Absen
                <ChevronRight size={18} />
              </Link>
            </div>
          ))
        ) : (
          <div className="bg-gray-50 p-8 rounded-xl text-center border border-dashed border-gray-300">
            <p className="text-gray-500">Tidak ada jadwal mengajar hari ini.</p>
          </div>
        )}
      </div>
    </div>
  );
}
