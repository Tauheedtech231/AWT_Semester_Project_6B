// src/app/appointments/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { getAppointments, updateAppointment, deleteAppointment } from '@/lib/data';
import { Appointment } from '@/types';
import Link from 'next/link';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    setAppointments(getAppointments());
  };

  const getStatusColor = (status: string) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700',
      confirmed: 'bg-blue-100 text-blue-700',
      completed: 'bg-green-100 text-green-700',
      cancelled: 'bg-red-100 text-red-700',
      verified: 'bg-purple-100 text-purple-700',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const handleStatusUpdate = (id: string, status: Appointment['status']) => {
    updateAppointment(id, { status });
    loadAppointments();
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this appointment?')) {
      deleteAppointment(id);
      loadAppointments();
    }
  };

  const filteredAppointments = filter === 'all' 
    ? appointments 
    : appointments.filter(a => a.status === filter);

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">📅 Appointments</h1>
        <Link
          href="/appointments/new"
          className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
        >
          + Book Appointment
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        {['all', 'pending', 'confirmed', 'completed', 'cancelled', 'verified'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg transition ${
              filter === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filteredAppointments.map((appointment) => (
          <div key={appointment.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex flex-wrap items-start justify-between">
              <div>
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-bold text-gray-800">
                    Appointment #{appointment.id.slice(0, 8)}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(appointment.status)}`}>
                    {appointment.status.toUpperCase()}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    appointment.paymentStatus === 'verified' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {appointment.paymentStatus.toUpperCase()}
                  </span>
                </div>

                <div className="mt-2 space-y-1 text-sm text-gray-600">
                  <p>👨‍⚕️ Doctor ID: {appointment.doctorId}</p>
                  <p>🧑‍🤝‍🧑 Patient ID: {appointment.patientId}</p>
                  <p>📅 {new Date(appointment.date).toLocaleDateString()} at {appointment.time}</p>
                  <p>💰 Amount: Rs. {appointment.paymentAmount}</p>
                  {appointment.symptoms && <p>🩺 Symptoms: {appointment.symptoms}</p>}
                  {appointment.notes && <p>📝 Notes: {appointment.notes}</p>}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                {appointment.status === 'pending' && (
                  <button
                    onClick={() => handleStatusUpdate(appointment.id, 'confirmed')}
                    className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                  >
                    Confirm
                  </button>
                )}
                {appointment.status === 'confirmed' && (
                  <button
                    onClick={() => handleStatusUpdate(appointment.id, 'completed')}
                    className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                  >
                    Complete
                  </button>
                )}
                <button
                  onClick={() => handleStatusUpdate(appointment.id, 'cancelled')}
                  className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(appointment.id)}
                  className="px-3 py-1 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-xl">No appointments found</p>
          <p className="mt-2">Book your first appointment now!</p>
        </div>
      )}
    </div>
  );
}