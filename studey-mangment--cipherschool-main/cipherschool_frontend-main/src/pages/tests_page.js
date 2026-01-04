import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";
import Swal from "sweetalert2";

function TestsPage() {
  const [tests, setTests] = useState([]);
  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [certUrl, setCertUrl] = useState(null);

  const loadTests = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/features/tests`);
      const data = await res.json();
      setTests(data);
    } catch (e) { console.error(e); }
  };

  const submitAnswer = async () => {
    if (!window.confirm("Are you sure you want to submit?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/api/features/submit-test/${selectedTest.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await res.json();
      setResult(data);

      if (data.passed) {
        generateCertificate(data.percent);
      }
    } catch (e) { console.error(e); }
  };

  const generateCertificate = async (score) => {
    const userStr = localStorage.getItem("user");
    if (!userStr) return;
    const user = JSON.parse(userStr);

    try {
      const res = await fetch(`${API_BASE_URL}/api/features/certificate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user.fullName,
          course: selectedTest.title,
          score: score,
          userId: user._id // Pass userId to save the certificate
        }),
      });
      const data = await res.json();
      if (data.success) {
        setCertUrl(API_BASE_URL + data.url);
        Swal.fire({
          icon: 'success',
          title: 'Congratulations!',
          text: 'You passed the test! Your certificate has been generated.',
          confirmButtonText: 'Download Certificate',
          preConfirm: () => {
            window.open(API_BASE_URL + data.url, "_blank");
          }
        });
      }
    } catch (e) {
      console.error("Certificate generation failed", e);
    }
  };

  useEffect(() => {
    loadTests();
  }, []);

  return (
    <div className="gfg-container mt-4">
      <h2 className="gfg-header mb-4">📝 Assessment Center</h2>

      {!selectedTest ? (
        <div className="list-group">
          {tests.map((t) => (
            <button
              key={t.id}
              className="list-group-item list-group-item-action lead p-4 shadow-sm mb-3 border-0"
              onClick={() => { setSelectedTest(t); setAnswers(new Array(t.questions.length).fill("")); setResult(null); setCertUrl(null); }}
              style={{ borderRadius: '8px' }}
            >
              {t.title}
              <span className="badge bg-success float-end rounded-pill">{t.questions.length} Qs</span>
            </button>
          ))}
          {tests.length === 0 && <p>No tests available currently.</p>}
        </div>
      ) : (
        <div className="card shadow-lg border-0">
          <div className="card-header text-white d-flex justify-content-between align-items-center" style={{ backgroundColor: 'var(--gfg-green)' }}>
            <h3 className="mb-0">{selectedTest.title}</h3>
            <button className="btn btn-outline-light btn-sm" onClick={() => setSelectedTest(null)}>Back to List</button>
          </div>

          {!result ? (
            <div className="card-body">
              {selectedTest.questions.map((q, idx) => (
                <div key={idx} className="mb-4 p-4 border rounded bg-white shadow-sm">
                  <p className="fw-bold mb-3" style={{ fontSize: '1.1rem' }}>
                    <span className="badge bg-secondary me-2">{idx + 1}</span>
                    {q.question}
                  </p>

                  {q.options ? (
                    <div className="options-container">
                      {q.options.map((opt, optIdx) => (
                        <div key={optIdx} className="form-check mb-2 p-2 border rounded option-hover">
                          <input
                            className="form-check-input ms-1"
                            type="radio"
                            name={`question-${idx}`}
                            id={`q${idx}-opt${optIdx}`}
                            value={opt}
                            checked={answers[idx] === opt}
                            onChange={(e) => {
                              const next = [...answers];
                              next[idx] = e.target.value;
                              setAnswers(next);
                            }}
                            style={{ cursor: 'pointer' }}
                          />
                          <label
                            className="form-check-label w-100 ps-2"
                            htmlFor={`q${idx}-opt${optIdx}`}
                            style={{ cursor: 'pointer' }}
                          >
                            {opt}
                          </label>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <input
                      className="form-control"
                      value={answers[idx] || ""}
                      onChange={(e) => {
                        const next = [...answers];
                        next[idx] = e.target.value;
                        setAnswers(next);
                      }}
                      placeholder="Type your answer here..."
                    />
                  )}
                </div>
              ))}
              <button className="btn w-100 gfg-btn-primary btn-lg shadow-sm" onClick={submitAnswer}>
                Submit Test <i className="fa-solid fa-paper-plane ms-2"></i>
              </button>
            </div>
          ) : (
            <div className="card-body text-center p-5">
              {result.passed ? (
                <div className="test-success-container">
                  <div className="mb-4">
                    <span style={{ fontSize: '4rem' }}>🏆</span>
                  </div>
                  <h2 className="text-success fw-bold mb-3">Congratulations!</h2>
                  <p className="lead">You have successfully cleared the <b>{selectedTest.title}</b>.</p>

                  <div className="score-card my-4 p-3 bg-white shadow-sm rounded d-inline-block border">
                    <div className="text-muted text-uppercase small ls-1">Your Score</div>
                    <div className="display-3 fw-bold text-primary">{result.percent}%</div>
                    <div className="text-muted small">{result.correct} / {result.totalQuestions} Correct</div>
                  </div>

                  {certUrl ? (
                    <div className="certificate-section mt-4 animate__animated animate__fadeInUp">
                      <div className="alert alert-success border-success" style={{ background: '#f0fff4' }}>
                        <i className="fa-solid fa-check-circle me-2"></i>
                        Certificate has been generated for <b>{JSON.parse(localStorage.getItem("user")).fullName}</b>
                      </div>
                      <a
                        href={certUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-warning btn-lg px-5 py-3 shadow-lg rounded-pill fw-bold text-dark pulse-if-hover"
                        style={{ border: '2px solid #fff' }}
                      >
                        <i className="fa-solid fa-file-pdf me-2"></i> Download Official Certificate
                      </a>
                      <p className="mt-3 text-muted small">
                        Please save this PDF for your records.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-3 text-muted">Generating Certificate...</div>
                  )}
                </div>
              ) : (
                <div className="test-fail-container">
                  <div className="mb-4">
                    <span style={{ fontSize: '4rem' }}>❌</span>
                  </div>
                  <h2 className="text-danger fw-bold">Test Failed</h2>
                  <p className="lead">You scored <span className="text-danger fw-bold">{result.percent}%</span>. You need 60% to pass.</p>
                  <button className="btn btn-secondary mt-3" onClick={() => setSelectedTest(null)}>Try Again</button>
                </div>
              )}

              {result.passed && (
                <button className="btn btn-outline-secondary mt-5" onClick={() => setSelectedTest(null)}>Back to Tests</button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TestsPage;
