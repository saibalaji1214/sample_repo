import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";

function CertificatePage() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    const userStr = localStorage.getItem("user");
    if (!userStr) return;
    const user = JSON.parse(userStr);

    try {
      const res = await fetch(`${API_BASE_URL}/api/features/my-certificates/${user._id}`);
      if (res.ok) {
        const data = await res.json();
        setCertificates(data);
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <div className="text-center mb-5">
        <h2 className="fw-bold mb-3">🎓 My Certificates</h2>
        <p className="text-muted">View and download your earned credentials.</p>
      </div>

      {loading ? (
        <div className="text-center p-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row g-4">
          {certificates.length === 0 ? (
            <div className="col-12 text-center py-5">
              <div className="mb-3" style={{ fontSize: "3rem" }}>📭</div>
              <h4>No certificates found yet.</h4>
              <p className="text-muted">Complete tests to earn certificates.</p>
              <a href="/tests" className="btn btn-primary mt-3">Go to Tests</a>
            </div>
          ) : (
            certificates.map((cert) => (
              <div key={cert.id} className="col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm border-0 certificate-card">
                  <div className="card-body p-4 text-center">
                    <div className="mb-3 text-warning" style={{ fontSize: "2.5rem" }}>
                      <i className="fa-solid fa-medal"></i>
                    </div>
                    <h5 className="card-title fw-bold mb-2">{cert.course}</h5>
                    <p className="text-muted small mb-3">Issued on {new Date(cert.date).toLocaleDateString()}</p>

                    <div className="d-flex justify-content-between align-items-center bg-light p-2 rounded mb-3">
                      <span className="small text-muted">Score</span>
                      <span className="fw-bold text-success">{cert.score}%</span>
                    </div>

                    <a href={API_BASE_URL + cert.url} target="_blank" rel="noreferrer" className="btn btn-outline-primary w-100">
                      <i className="fa-regular fa-file-pdf me-2"></i> View Certificate
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <style jsx>{`
        .certificate-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .certificate-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
        }
      `}</style>
    </div>
  );
}

export default CertificatePage;
