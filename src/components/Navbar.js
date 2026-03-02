import { useContext } from "react";
import { Link } from "react-router-dom";
import { PatientContext } from "../context/PatientContext";

const Navbar = () => {
  const { user } = useContext(PatientContext);

  return (
    <nav className="navbar">
      <h2>Healthcare Dashboard</h2>
      <div>
        {user && <span className="welcome">Welcome Patient: {user.name}</span>}
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/performance-test">Performance</Link>
      </div>
    </nav>
  );
};

export default Navbar;