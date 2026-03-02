import { useState, useEffect } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

const PerformanceTest = () => {
  const [count, setCount] = useState(0);

  // Normal function (runs on every render)
  const normalFunction = () => {
    console.log("Normal Function Called");
  };
  normalFunction();

  // Correct method
  useEffect(() => {
    console.log("useEffect Called");

    api.get("/users")
      .then(() => console.log("Single API Call"))
      .catch(err => console.log(err));
  }, []);

  return (
    <Layout>
      <h2>Performance Test</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </Layout>
  );
};

export default PerformanceTest;