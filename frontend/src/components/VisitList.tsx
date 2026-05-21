import React, { useEffect, useState } from 'react';

interface Visit {
  _id: string;
  patient: {
    _id: string;
    firstName: string;
    lastName: string;
  };
  doctorId: string;
  visitDate: string;
  visitType: 'Consultation' | 'Follow-up' | 'Procedure' | 'Telehealth';
  chiefComplaint?: string;
  diagnosisCodes?: string[];
  procedures?: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const VisitList: React.FC = () => {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVisits = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/visits');
        if (!response.ok) {
          throw new Error('Failed to fetch visits');
        }
        const data = await response.json();
        setVisits(data);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setLoading(false);
      }
    };

    fetchVisits();
  }, []);

  if (loading) return <div>Loading visits...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Visit List</h2>
      {visits.length === 0 ? (
        <p>No visits found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Visit Date</th>
              <th>Visit Type</th>
              <th>Chief Complaint</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visits.map(visit => (
              <tr key={visit._id}>
                <td>{visit.patient.firstName} {visit.patient.lastName}</td>
                <td>{new Date(visit.visitDate).toLocaleDateString()}</td>
                <td>{visit.visitType}</td>
                <td>{visit.chiefComplaint || 'N/A'}</td>
                <td>
                  <button>View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default VisitList;