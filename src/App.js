import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PatientProvider } from "./context/PatientContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import PatientDetails from "./pages/PatientDetails";
import PerformanceTest from "./pages/PerformanceTest";
import "./styles.css";

function App() {
  return (
    <PatientProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/patient-details/:id" element={<PatientDetails />} />
          <Route path="/performance-test" element={<PerformanceTest />} />
        </Routes>
      </BrowserRouter>
    </PatientProvider>
  );
}

export default App;