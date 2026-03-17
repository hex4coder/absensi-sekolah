'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
import { supabase } from '@/utils/supabase';
import { useParams } from 'next/navigation';

interface Student {
  id: number;
  full_name: string;
  student_number: string;
  status: 'present' | 'absent' | 'late' | 'excused' | 'pending';
  notes?: string;
}

const MOCK_STUDENTS: Student[] = [
  { id: 1, full_name: 'Ahmad Santoso', student_number: '12345', status: 'pending' },
  { id: 2, full_name: 'Budi Pratama', student_number: '12346', status: 'pending' },
  { id: 3, full_name: 'Citra Lestari', student_number: '12347', status: 'pending' },
  { id: 4, full_name: 'Dewi Anggraeni', student_number: '12348', status: 'pending' },
  { id: 5, full_name: 'Eko Kurniawan', student_number: '12349', status: 'pending' },
];

export default function ClassAttendancePage() {
  const params = useParams();
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [className, setClassName] = useState('10 IPA 1'); // Mock

  const handleStatusChange = (id: number, status: Student['status']) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const saveAttendance = async () => {
    setSaving(true);
    // TODO: Implement Supabase Insert
    /*
    const payload = students.map(s => ({
      schedule_id: params.id,
      student_id: s.id,
      status: s.status,
      date: new Date().toISOString().split('T')[0],
      notes: s.notes
    }));
    
    const { error } = await supabase.from('attendance').insert(payload);
    */
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    alert('Data absensi berhasil disimpan!');
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => router.back()} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ArrowLeft size={24} className="text-gray-700" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Absensi Kelas {className}</h1>
            <p className="text-gray-500">Silakan tandai kehadiran siswa.</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
            <span className="font-medium text-gray-700">Daftar Siswa ({students.length})</span>
            <div className="text-sm text-gray-500">
              Hadir: {students.filter(s => s.status === 'present').length} | 
              Absen: {students.filter(s => s.status === 'absent').length}
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {students.map((student) => (
              <div key={student.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                    student.status === 'present' ? 'bg-green-500' :
                    student.status === 'absent' ? 'bg-red-500' :
                    student.status === 'late' ? 'bg-yellow-500' :
                    student.status === 'excused' ? 'bg-blue-500' : 'bg-gray-400'
                  }`}>
                    {student.full_name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{student.full_name}</h3>
                    <p className="text-xs text-gray-500">{student.student_number}</p>
                  </div>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                  <button
                    onClick={() => handleStatusChange(student.id, 'present')}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      student.status === 'present' 
                        ? 'bg-green-100 text-green-700 ring-2 ring-green-500' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <CheckCircle size={16} /> Hadir
                  </button>
                  <button
                    onClick={() => handleStatusChange(student.id, 'absent')}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      student.status === 'absent' 
                        ? 'bg-red-100 text-red-700 ring-2 ring-red-500' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <XCircle size={16} /> Alfa
                  </button>
                  <button
                    onClick={() => handleStatusChange(student.id, 'late')}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      student.status === 'late' 
                        ? 'bg-yellow-100 text-yellow-700 ring-2 ring-yellow-500' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <Clock size={16} /> Telat
                  </button>
                  <button
                    onClick={() => handleStatusChange(student.id, 'excused')}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      student.status === 'excused' 
                        ? 'bg-blue-100 text-blue-700 ring-2 ring-blue-500' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <AlertCircle size={16} /> Izin
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={saveAttendance}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save size={20} />
            {saving ? 'Menyimpan...' : 'Simpan Absensi'}
          </button>
        </div>
      </div>
    </div>
  );
}
