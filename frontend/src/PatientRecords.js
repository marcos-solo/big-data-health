import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./PatientRecords.css";

const PatientRecords = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modal, setModal] = useState({ show: false, type: "", patient: null });

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/patients/patients/")
      .then((response) => {
        setPatients(response.data);
        setFilteredPatients(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching patients:", error);
        setError("Failed to fetch patient records.");
        setLoading(false);
      });
  }, []);

  // Search Functionality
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
        setPatients((prevPatients) =>
          prevPatients.map((p) =>
            p.id === patient.id ? { ...p, diagnosis: response.data.diagnosis } : p
          )
        );
        setFilteredPatients((prevFiltered) =>
          prevFiltered.map((p) =>
            p.id === patient.id ? { ...p, diagnosis: response.data.diagnosis } : p
          )
        );
        toast.success(`✅ Diagnosis saved: ${response.data.diagnosis}`);
      })
      .catch((error) => {
        console.error("Error diagnosing patient:", error.response?.data || error.message);
        toast.error("❌ Failed to diagnose the patient.");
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
        setFilteredPatients(updatedPatients);
        toast.success("🗑️ Patient deleted successfully.");
      })
      .catch((error) => {
        console.error("Error deleting patient:", error.response?.data || error.message);
        toast.error("❌ Failed to delete the patient.");
      })
      .finally(() => setModal({ show: false, type: "", patient: null }));
  };

  return (
    <div className="patient-container">
      <h2>Patient Records</h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search patient by name..."
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />

      {loading ? (
        <p>Loading patient records...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : filteredPatients.length === 0 ? (
        <p>No patients found.</p>
      ) : (
        <table className="patient-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Symptoms</th>
              <th>Diagnosis</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{Array.isArray(patient.symptoms) ? patient.symptoms.join(", ") : patient.symptoms}</td>
                <td>{patient.diagnosis || "Not Diagnosed Yet"}</td>
                <td>
                  <button
                    className="diagnose-button"
                    onClick={() => diagnosePatient(patient)}
                    disabled={!!patient.diagnosis}
                  >
                    {patient.diagnosis ? "Diagnosed" : "Diagnose"}
                  </button>
                  <button
                    className="delete-button"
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

      {/* Full-Screen Confirmation Modal */}
      {modal.show && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{modal.type === "delete" ? "Delete Patient?" : "Confirm Diagnosis?"}</h3>
            <p>
              {modal.type === "delete"
                ? `Are you sure you want to delete ${modal.patient.name}? This action cannot be undone.`
                : `Are you sure you want to diagnose ${modal.patient.name}?`}
            </p>
            <div className="modal-buttons">
              <button onClick={() => setModal({ show: false, type: "", patient: null })}>
                Cancel
              </button>
              <button onClick={modal.type === "delete" ? confirmDelete : confirmDiagnose} className="confirm-button">
                Yes, {modal.type === "delete" ? "Delete" : "Diagnose"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientRecords;
