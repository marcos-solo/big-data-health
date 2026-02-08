import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const PatientDetails = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setError("Invalid patient ID");
      setLoading(false);
      return;
    }

    axios
      .get(`http://127.0.0.1:8000/patients/patients/${id}/`)
      .then((response) => {
        setPatient(response.data);
      })
      .catch((error) => {
        console.error("Error fetching patient details:", error);
        setError("Failed to fetch patient details");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-state">Loading patient profile...</div>;
  if (error) return <div className="error-container card">{error}</div>;

  return (
    <div className="details-page" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="records-header">
        <div>
          <h2>Patient Profile</h2>
          <p className="subtitle">Detailed medical record for {patient.name}.</p>
        </div>
        <Link to="/patient-records" style={{ textDecoration: 'none' }}>
          <button className="btn-cancel">Back to Directory</button>
        </Link>
      </div>

      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem' }}>
          <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.5rem' }}>{patient.name}</h3>
          <div className="flex gap-2">
            <span className="status-badge diagnosed">{patient.age} Years Old</span>
            {patient.is_admitted && (
              <span className="ward-badge">{patient.ward} Ward</span>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gap: '2rem' }}>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Symptoms Reported</h4>
            <p style={{ fontSize: '1.125rem', margin: 0 }}>{patient.symptoms}</p>
          </div>

          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Medical Diagnosis</h4>
            <div style={{
              backgroundColor: patient.diagnosis ? '#f0fdf4' : '#fffbeb',
              padding: '1.5rem',
              borderRadius: 'var(--radius)',
              border: `1px solid ${patient.diagnosis ? '#bbf7d0' : '#fef3c7'}`
            }}>
              <p style={{ fontSize: '1.125rem', margin: 0, color: patient.diagnosis ? '#166534' : '#92400e', fontWeight: 500 }}>
                {patient.diagnosis || "Awaiting final analysis results..."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;
