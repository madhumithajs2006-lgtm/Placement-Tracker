import { useState, useEffect } from "react";
import "./App.css";

import { db } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

function App() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [applications, setApplications] = useState([]);

  async function fetchApplications() {
    const querySnapshot = await getDocs(
      collection(db, "applications")
    );

    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setApplications(data);
  }

  useEffect(() => {
    fetchApplications();
  }, []);

  async function addApplication() {
    if (!company || !role) {
      alert("Fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "applications"), {
        company,
        role,
        status,
        createdAt: new Date(),
      });

      fetchApplications();

      setCompany("");
      setRole("");
      setStatus("Applied");
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteApplication(id) {
    await deleteDoc(doc(db, "applications", id));
    fetchApplications();
  }

  const applied = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const interview = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const selected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  function getBadgeColor(status) {
    switch (status) {
      case "Applied":
        return "#facc15";

      case "Interview":
        return "#3b82f6";

      case "Selected":
        return "#22c55e";

      case "Rejected":
        return "#ef4444";

      default:
        return "#888";
    }
  }

  return (
    <div className="container">
      <h1 className="title">
        🎯 Placement Tracker
      </h1>

      <div className="form">
        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) =>
            setCompany(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>

        <button onClick={addApplication}>
          Add
        </button>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h2>{applied}</h2>
          <p>Applied</p>
        </div>

        <div className="stat-card">
          <h2>{interview}</h2>
          <p>Interview</p>
        </div>

        <div className="stat-card">
          <h2>{selected}</h2>
          <p>Selected</p>
        </div>

        <div className="stat-card">
          <h2>{rejected}</h2>
          <p>Rejected</p>
        </div>
      </div>

      <div className="cards">
        {applications.map((app) => (
          <div
            key={app.id}
            className="card"
          >
            <h3>{app.company}</h3>

            <p>{app.role}</p>

            <span
              className="badge"
              style={{
                background:
                  getBadgeColor(app.status),
              }}
            >
              {app.status}
            </span>

            <br />
            <br />

            <button
              onClick={() =>
                deleteApplication(app.id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;