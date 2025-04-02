import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import PatientRecords from "./PatientRecords";
import AddPatient from "./AddPatient";
import PatientDetails from "./PatientDetails";
import "./styles.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  return (
    <div className="landing-page">
      <h1>Welcome to AI Diagnostic Tool</h1>
      <p>
        Our AI-powered system helps medical professionals quickly diagnose patients
        based on their symptoms. Manage patient records efficiently and get accurate AI-driven insights.
      </p>
      <Link to="/add-patient">
        <button className="get-started-btn">Get Started</button>
      </Link>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <div className="app-container">
        {/* Navigation Bar */}
        <nav className="navbar">
          <h1 className="logo">AI Diagnostic Tool</h1>
          <ul className="nav-links">
            <li>
              <Link to="/">🏠 Home</Link>
            </li>
            <li>
              <Link to="/add-patient">➕ Add Patient</Link>
            </li>
            <li>
              <Link to="/patient-records">📋 Patient Records</Link>
            </li>
          </ul>
        </nav>

        {/* Toast Notification Container */}
        <ToastContainer />

        {/* Page Content */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-patient" element={<AddPatient />} />
            <Route path="/patient-records" element={<PatientRecords />} />
            <Route path="/patient/:id" element={<PatientDetails />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App;
