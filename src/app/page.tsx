// src/app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { getDashboardStats } from '@/lib/data';
import Link from 'next/link';

interface Stats {
  totalDoctors: number;
  totalPatients: number;
  totalAppointments: number;
  todayAppointments: number;
  pendingAppointments: number;
  pendingPayments: number;
  verifiedPayments: number;
  totalRevenue: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    setStats(getDashboardStats());
  }, []);

  if (!stats) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  const cards = [
    { title: 'Total Doctors', value: stats.totalDoctors, icon: '👨‍⚕️', color: 'bg-blue-500' },
    { title: 'Total Patients', value: stats.totalPatients, icon: '🧑‍🤝‍🧑', color: 'bg-green-500' },
    { title: 'Total Appointments', value: stats.totalAppointments, icon: '📅', color: 'bg-purple-500' },
    { title: "Today's Appointments", value: stats.todayAppointments, icon: '📋', color: 'bg-yellow-500' },
    { title: 'Pending Appointments', value: stats.pendingAppointments, icon: '⏳', color: 'bg-orange-500' },
    { title: 'Pending Payments', value: stats.pendingPayments, icon: '💰', color: 'bg-red-500' },
    { title: 'Verified Payments', value: stats.verifiedPayments, icon: '✅', color: 'bg-teal-500' },
    { title: 'Total Revenue', value: `Rs. ${stats.totalRevenue.toLocaleString()}`, icon: '💵', color: 'bg-indigo-500' },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <Link
          href="/appointments/new"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + New Appointment
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.title}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{card.value}</p>
              </div>
              <div className={`${card.color} text-white p-3 rounded-full text-2xl`}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Appointments */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Recent Appointments</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b pb-2">
              <div>
                <p className="font-medium">Ali Raza</p>
                <p className="text-sm text-gray-500">Dr. Ahmed Khan</p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                Confirmed
              </span>
            </div>
          </div>
          <Link href="/appointments" className="text-blue-600 hover:underline mt-4 block">
            View all →
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link
              href="/doctors/new"
              className="bg-blue-50 text-blue-600 p-4 rounded-lg text-center hover:bg-blue-100 transition"
            >
              <div className="text-2xl mb-2">👨‍⚕️</div>
              <div className="font-medium">Add Doctor</div>
            </Link>
            <Link
              href="/patients/new"
              className="bg-green-50 text-green-600 p-4 rounded-lg text-center hover:bg-green-100 transition"
            >
              <div className="text-2xl mb-2">🧑‍🤝‍🧑</div>
              <div className="font-medium">Add Patient</div>
            </Link>
            <Link
              href="/appointments/new"
              className="bg-purple-50 text-purple-600 p-4 rounded-lg text-center hover:bg-purple-100 transition"
            >
              <div className="text-2xl mb-2">📅</div>
              <div className="font-medium">Book Appointment</div>
            </Link>
            <Link
              href="/payments"
              className="bg-orange-50 text-orange-600 p-4 rounded-lg text-center hover:bg-orange-100 transition"
            >
              <div className="text-2xl mb-2">💰</div>
              <div className="font-medium">Verify Payment</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}