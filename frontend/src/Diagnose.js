import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const Diagnose = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [newDiagnosis, setNewDiagnosis] = useState("");

  // Fetch patient details
  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/patients/patients/${id}/`)
      .then(response => setPatient(response.data))
      .catch(error => console.error("Error fetching patient:", error));
  }, [id]);

  // Update Diagnosis
  const handleDiagnosisSubmit = () => {
    axios.patch(`http://127.0.0.1:8000/patients/patients/${id}/`, { diagnosis: newDiagnosis })
      .then(() => {
        alert("Diagnosis updated successfully!");
        navigate("/records"); // Redirect back to patient records
      })
      .catch(error => console.error("Error updating diagnosis:", error));
  };

  if (!patient) return <h2>Loading patient details...</h2>;

  return (
    <div className="container">
      <h2>Diagnose Patient</h2>
      <p><strong>Name:</strong> {patient.name}</p>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Symptoms:</strong> {patient.symptoms}</p>

      <textarea 
        placeholder="Enter Diagnosis"
        value={newDiagnosis}
        onChange={(e) => setNewDiagnosis(e.target.value)}
      />
      <button onClick={handleDiagnosisSubmit}>✅ Save Diagnosis</button>
    </div>
  );
};

export default Diagnose;
