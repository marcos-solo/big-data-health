import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import PatientRecords from "./PatientRecords";
import AddPatient from "./AddPatient";
import PatientDetails from "./PatientDetails";
import BigDataDashboard from "./components/BigDataDashboard";
import Sidebar from "./components/Sidebar";
import "./styles.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  return (
    <div className="landing-page">
      <h1>Big Data Medical Analytics at Your Fingertips</h1>
      <p>
        Leverage our advanced Big Data-driven diagnostic system to quickly identify
        potential health conditions based on symptoms. Streamline patient
        management and gain clinical insights in seconds.
      </p>
      <Link to="/add-patient">
        <button className="get-started-btn">Start Diagnosis</button>
      </Link>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />

        <div className="content">
          {/* Toast Notification Container */}
          <ToastContainer />

          {/* Page Content */}
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add-patient" element={<AddPatient />} />
              <Route path="/patient-records" element={<PatientRecords />} />
              <Route path="/patient/:id" element={<PatientDetails />} />
              <Route path="/big-data" element={<BigDataDashboard />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
