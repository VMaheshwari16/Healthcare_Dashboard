import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

const Dashboard = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get("/users")
      .then(res => setPatients(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <Layout>
      <h2>Dashboard</h2>
      <div className="grid">
        {patients.slice(0,6).map(p => (
          <div className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.email}</p>
            <p>{p.phone}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default Dashboard;