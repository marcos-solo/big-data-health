import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./PatientForm.css";

const AddPatient = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [isAdmitted, setIsAdmitted] = useState(false);
  const [ward, setWard] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:8000/patients/patients/", {
        name,
        age,
        symptoms,
        is_admitted: isAdmitted,
        ward: isAdmitted ? ward : null,
      });
      toast.success("Patient added successfully!");
      setName("");
      setAge("");
      setSymptoms("");
      setIsAdmitted(false);
      setWard("");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to add patient. Please check the backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Register New Patient</h2>
        <p className="form-subtitle">Enter the patient's details and symptoms to stay updated.</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="age">Age</label>
            <input
              id="age"
              type="number"
              placeholder="e.g. 35"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="symptoms">Symptoms</label>
            <input
              id="symptoms"
              type="text"
              placeholder="e.g. fever, cough, headache"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              required
            />
          </div>
          <div className="form-group flex items-center gap-2 mb-4">
            <input
              id="isAdmitted"
              type="checkbox"
              style={{ width: "auto" }}
              checked={isAdmitted}
              onChange={(e) => setIsAdmitted(e.target.checked)}
            />
            <label htmlFor="isAdmitted" style={{ marginBottom: 0 }}>Admit to Ward?</label>
          </div>

          {isAdmitted && (
            <div className="form-group mb-6 animate-fade-in">
              <label htmlFor="ward">Select Ward</label>
              <select
                id="ward"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                required={isAdmitted}
                className="w-full p-2 border rounded-lg"
              >
                <option value="">-- Select Ward --</option>
                <option value="General">General Ward</option>
                <option value="ICU">Intensive Care Unit (ICU)</option>
                <option value="Emergency">Emergency</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Maternity">Maternity</option>
              </select>
            </div>
          )}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Registering..." : "Add Patient Record"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddPatient;
