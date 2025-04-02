import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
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
      .get(`http://127.0.0.1:8000/patients/${id}/`)
      .then((response) => {
        setPatient(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching patient details:", error);
        setError("Failed to fetch patient details");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>Loading patient details...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h2>{patient.name} ({patient.age} years old)</h2>
      <p><strong>Symptoms:</strong> {patient.symptoms}</p>
      <p><strong>Diagnosis:</strong> {patient.diagnosis || "Not Diagnosed Yet"}</p>
    </div>
  );
};

export default PatientDetails;
