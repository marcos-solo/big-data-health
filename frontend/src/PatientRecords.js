import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./PatientRecords.css";

const PatientRecords = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modal, setModal] = useState({ show: false, type: "", patient: null });

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = () => {
    setLoading(true);
    axios
      .get("http://127.0.0.1:8000/patients/patients/")
      .then((response) => {
        setPatients(response.data);
        setFilteredPatients(response.data);
      })
      .catch((error) => {
        console.error("Error fetching patients:", error);
        setError("Failed to fetch patient records.");
      })
      .finally(() => setLoading(false));
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);

    if (value === "") {
      setFilteredPatients(patients);
    } else {
      const filtered = patients.filter((patient) =>
        patient.name.toLowerCase().includes(value)
      );
      setFilteredPatients(filtered);
    }
  };

  const diagnosePatient = (patient) => {
    setModal({ show: true, type: "diagnose", patient });
  };

  const confirmDiagnose = () => {
    const { patient } = modal;

    axios
      .post(
        "http://127.0.0.1:8000/patients/diagnose/",
        { patient_id: patient.id, symptoms: patient.symptoms },
        { headers: { "Content-Type": "application/json" } }
      )
      .then((response) => {
        const updatedPatients = patients.map((p) =>
          p.id === patient.id ? { ...p, diagnosis: response.data.diagnosis } : p
        );
        setPatients(updatedPatients);
        setFilteredPatients(updatedPatients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())));
        toast.success(`Diagnosis saved: ${response.data.diagnosis}`);
      })
      .catch((error) => {
        console.error("Error diagnosing patient:", error.response?.data || error.message);
        toast.error("Failed to diagnose the patient.");
      })
      .finally(() => setModal({ show: false, type: "", patient: null }));
  };

  const deletePatient = (patient) => {
    setModal({ show: true, type: "delete", patient });
  };

  const confirmDelete = () => {
    const { patient } = modal;

    axios
      .delete(`http://127.0.0.1:8000/patients/patients/${patient.id}/`)
      .then(() => {
        const updatedPatients = patients.filter((p) => p.id !== patient.id);
        setPatients(updatedPatients);
        setFilteredPatients(updatedPatients.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())));
        toast.success("Patient record deleted.");
      })
      .catch((error) => {
        console.error("Error deleting patient:", error.response?.data || error.message);
        toast.error("Failed to delete the patient.");
      })
      .finally(() => setModal({ show: false, type: "", patient: null }));
  };

  if (error) return <div className="error-container card">{error}</div>;

  return (
    <div className="records-page">
      <div className="records-header">
        <div>
          <h2>Patient Directory</h2>
          <p className="subtitle">Manage and monitor all patient health records.</p>
        </div>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
          />
        </div>
      </div>

      <div className="table-container card">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Retrieving records...</p>
          </div>
        ) : filteredPatients.length === 0 ? (
          <div className="empty-state">
            <p>No matching patient records found.</p>
          </div>
        ) : (
          <table className="patient-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Age</th>
                <th>Admission</th>
                <th>Symptoms</th>
                <th>Diagnosis Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td className="patient-name-cell">{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>
                    {patient.is_admitted ? (
                      <span className="ward-badge">{patient.ward}</span>
                    ) : (
                      <span className="text-muted">Outpatient</span>
                    )}
                  </td>
                  <td className="symptoms-cell">
                    <span>{Array.isArray(patient.symptoms) ? patient.symptoms.join(", ") : patient.symptoms}</span>
                  </td>
                  <td>
                    <span className={`status-badge ${patient.diagnosis ? "diagnosed" : "pending"}`}>
                      {patient.diagnosis || "Awaiting Diagnosis"}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button
                      className="btn-diagnose"
                      onClick={() => diagnosePatient(patient)}
                      disabled={!!patient.diagnosis}
                    >
                      {patient.diagnosis ? "Completed" : "Diagnose"}
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => deletePatient(patient)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modal.show && (
        <div className="modal-overlay">
          <div className="modal card">
            <h3>{modal.type === "delete" ? "Archive Record?" : "Process Diagnosis?"}</h3>
            <p>
              {modal.type === "delete"
                ? `Are you sure you want to remove ${modal.patient.name}'s record? This action is permanent.`
                : `Ready to initiate AI analysis for ${modal.patient.name}?`}
            </p>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setModal({ show: false, type: "", patient: null })}>
                Go Back
              </button>
              <button
                onClick={modal.type === "delete" ? confirmDelete : confirmDiagnose}
                className={`btn-confirm ${modal.type === "delete" ? "danger" : "primary"}`}
              >
                {modal.type === "delete" ? "Delete Record" : "Start Analysis"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientRecords;
