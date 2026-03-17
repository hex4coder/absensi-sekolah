'use client';

import Link from "next/link";
import { ArrowRight, BookOpen, Users, CheckSquare } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <nav className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-2 font-bold text-2xl text-blue-600">
            <CheckSquare size={28} />
            <span>AbsensiSekolah</span>
          </div>
          <Link 
            href="/dashboard" 
            className="px-6 py-2.5 bg-white text-blue-600 font-semibold rounded-full shadow-sm hover:shadow-md transition-all border border-blue-100"
          >
            Login Guru
          </Link>
        </nav>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl font-extrabold text-gray-900 leading-tight">
              Sistem Absensi Digital <br/>
              <span className="text-blue-600">Mudah & Cepat</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Platform terintegrasi untuk guru mengelola kehadiran siswa, jadwal mengajar, dan rekapitulasi absensi dalam satu aplikasi yang efisien.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                href="/dashboard"
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                Mulai Absen Sekarang
                <ArrowRight size={20} />
              </Link>
              <button className="px-8 py-4 bg-white text-gray-700 font-bold rounded-xl shadow-sm border border-gray-200 hover:bg-gray-50 transition-all">
                Pelajari Lebih Lanjut
              </button>
            </div>

            <div className="pt-8 grid grid-cols-2 gap-6">
              <div className="flex items-center gap-3 text-gray-700">
                <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                  <Users size={20} />
                </div>
                <span className="font-medium">Multi Kelas</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <BookOpen size={20} />
                </div>
                <span className="font-medium">Multi Mapel</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur-2xl opacity-20"></div>
            <div className="relative bg-white p-6 rounded-2xl shadow-2xl border border-gray-100">
              {/* Mock UI Preview */}
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b pb-4">
                  <div>
                    <h3 className="font-bold text-gray-800">Senin, 14 Oktober</h3>
                    <p className="text-sm text-gray-500">Jadwal Hari Ini</p>
                  </div>
                  <div className="w-10 h-10 bg-gray-100 rounded-full"></div>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-blue-900">Matematika</h4>
                      <p className="text-blue-700 text-sm">Kelas 10 IPA 1 • R.101</p>
                    </div>
                    <span className="bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded">07:30</span>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-gray-800">Fisika</h4>
                      <p className="text-gray-500 text-sm">Kelas 11 IPA 2 • Lab Fisika</p>
                    </div>
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">09:00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
