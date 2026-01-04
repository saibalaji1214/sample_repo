import React, { useEffect, useState } from "react";

import { API_BASE_URL } from "../config";

function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState("");

  const loadCourses = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/features/courses`);
      const data = await res.json();
      setCourses(data);
    } catch (e) { console.error(e); }
  };

  const addCourse = async () => {
    if (!name.trim()) return;
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${API_BASE_URL}/api/features/courses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ name, description: "New Course", material: "#" }),
      });
      if (res.ok) {
        setName("");
        loadCourses();
      } else {
        console.error("Failed to add course");
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user && user.role === 'admin';

  return (
    <div className="gfg-container mt-4">
      <h2 className="gfg-header mb-4">📚 Available Courses</h2>

      {isAdmin && (
        <div className="row mb-4">
          <div className="col-md-9">
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Suggest a new course..." />
          </div>
          <div className="col-md-3">
            <button className="gfg-btn-primary w-100" onClick={addCourse}>Add Course</button>
          </div>
        </div>
      )}

      <div className="row">
        {courses.map((c) => (
          <div className="col-md-4 mb-3" key={c.id}>
            <div className="gfg-card h-100">
              <div className="card-body">
                <h5 className="card-title" style={{ fontWeight: '600', color: 'var(--gfg-dark-green)' }}>{c.name}</h5>
                <p className="card-text text-muted">{c.description || "No description available."}</p>
                {c.material && <a href={c.material} target="_blank" rel="noreferrer" className="btn btn-outline-success btn-sm">View Material</a>}
              </div>
            </div>
          </div>
        ))}
        {courses.length === 0 && <p className="text-muted">No courses found.</p>}
      </div>
    </div>
  );
}

export default CoursesPage;
