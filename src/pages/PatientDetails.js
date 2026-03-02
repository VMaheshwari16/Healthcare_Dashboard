import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/Layout";

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    api.get(`/users/${id}`)
      .then(res => setPatient(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!patient) return <p>Loading...</p>;

  return (
    <Layout>
      <div className="details-card">
        <h2>{patient.name}</h2>
        <p>Email: {patient.email}</p>
        <p>Phone: {patient.phone}</p>
        <p>Address: {patient.address.street}</p>
        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    </Layout>
  );
};

export default PatientDetails;