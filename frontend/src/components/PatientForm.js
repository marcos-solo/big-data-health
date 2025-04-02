import React, { useState } from "react";
import axios from "axios";


const PatientForm = ({ onPatientAdded }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/patients/patients/", {
        name,
        age,
        symptoms
      });

      alert("✅ Patient added successfully!");
      setName("");
      setAge("");
      setSymptoms("");
      onPatientAdded(); // Refresh patient list
    } catch (error) {
      setError("❌ Failed to add patient. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="patient-form-container">
      <h2>Add New Patient</h2>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleSubmit} className="patient-form">
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Enter patient's name"
        />

        <label>Age:</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
          placeholder="Enter age"
        />

        <label>Symptoms (comma-separated):</label>
        <input
          type="text"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          required
          placeholder="E.g. Fever, Cough, Headache"
        />

        <button type="submit" disabled={loading} className="submit-button">
          {loading ? "Adding..." : "➕ Add Patient"}
        </button>
      </form>
    </div>
  );
};

export default PatientForm;
