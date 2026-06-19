// src/app/patients/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { getPatients, searchPatients } from '@/lib/data';
import { Patient } from '@/types';
import Link from 'next/link';

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setPatients(getPatients());
  }, []);

  const handleSearch = (query: string) => {
    setSearch(query);
    if (query.trim()) {
      setPatients(searchPatients(query));
    } else {
      setPatients(getPatients());
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">🧑‍🤝‍🧑 Patients</h1>
        <Link
          href="/patients/new"
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          + Add Patient
        </Link>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search patients by name or email..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Patients List */}
      <div className="space-y-4">
        {patients.map((patient) => (
          <div key={patient.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex flex-wrap items-start justify-between">
              <div>
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-bold text-gray-800">{patient.name}</h3>
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                    {patient.gender}
                  </span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                    {patient.age} years
                  </span>
                </div>
                <div className="mt-2 space-y-1 text-sm text-gray-600">
                  <p>📧 {patient.email}</p>
                  <p>📞 {patient.phone}</p>
                  <p>📍 {patient.address}</p>
                  {patient.bloodGroup && <p>🩸 Blood: {patient.bloodGroup}</p>}
                  {patient.allergies && patient.allergies.length > 0 && (
                    <p>⚠️ Allergies: {patient.allergies.join(', ')}</p>
                  )}
                </div>
              </div>

              <div className="flex space-x-2 mt-4 md:mt-0">
                <Link
                  href={`/patients/${patient.id}`}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                >
                  View Details
                </Link>
                <Link
                  href={`/patients/edit/${patient.id}`}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm"
                >
                  Edit
                </Link>
              </div>
            </div>

            {/* Medical History Summary */}
            {patient.medicalHistory && patient.medicalHistory.length > 0 && (
              <div className="mt-4 pt-4 border-t">
                <h4 className="text-sm font-semibold text-gray-700">Recent Medical Records</h4>
                <div className="mt-2 space-y-2">
                  {patient.medicalHistory.slice(0, 2).map((record) => (
                    <div key={record.id} className="text-sm text-gray-600 bg-gray-50 p-2 rounded">
                      <p className="font-medium">{record.diagnosis}</p>
                      <p className="text-xs">{new Date(record.date).toLocaleDateString()}</p>
                      {record.isShared && <span className="text-green-600 text-xs">✅ Shared</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {patients.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-xl">No patients found</p>
          <p className="mt-2">Add your first patient to get started!</p>
        </div>
      )}
    </div>
  );
}